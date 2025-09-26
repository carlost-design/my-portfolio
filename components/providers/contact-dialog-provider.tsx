"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
import type { ChangeEvent, FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { hero } from "@/lib/data/profile";

interface ContactDialogContextValue {
  isOpen: boolean;
  openDialog: () => void;
  closeDialog: () => void;
}

const ContactDialogContext = createContext<ContactDialogContextValue | null>(
  null
);

export function ContactDialogProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const openDialog = useCallback(() => setIsOpen(true), []);
  const closeDialog = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({
      isOpen,
      openDialog,
      closeDialog
    }),
    [isOpen, openDialog, closeDialog]
  );

  return (
    <ContactDialogContext.Provider value={value}>
      {children}
      <ContactDialog />
    </ContactDialogContext.Provider>
  );
}

export function useContactDialog() {
  const context = useContext(ContactDialogContext);
  if (!context) {
    throw new Error(
      "useContactDialog must be used within a ContactDialogProvider"
    );
  }
  return context;
}

const createInitialFormState = () => ({
  name: "",
  email: "",
  subject: "",
  message: ""
});

function ContactDialog() {
  const context = useContext(ContactDialogContext);
  const [formState, setFormState] = useState(createInitialFormState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState<string | null>(null);
  const closeTimer = useRef<number | null>(null);

  if (!context) {
    return null;
  }

  const { isOpen, closeDialog } = context;

  const resetForm = useCallback(() => {
    setFormState(createInitialFormState());
    setStatus("idle");
    setFeedback(null);
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => {
      closeDialog();
      resetForm();
    }, 1800);
  }, [clearCloseTimer, closeDialog, resetForm]);

  const handleBackdropClick = useCallback(() => {
    clearCloseTimer();
    closeDialog();
    resetForm();
  }, [clearCloseTimer, closeDialog, resetForm]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDialog();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeDialog]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const htmlElement = document.documentElement;
    const previousOverflow = htmlElement.style.overflow;
    htmlElement.style.overflow = "hidden";

    return () => {
      htmlElement.style.overflow = previousOverflow;
      resetForm();
      clearCloseTimer();
    };
  }, [isOpen, resetForm, clearCloseTimer]);

  const handleChange = (
    field: "name" | "email" | "subject" | "message"
  ) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormState((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setStatus("loading");
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formState)
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(payload?.error ?? "Failed to send message.");
      }

      setStatus("success");
      setFeedback("Your message is on its way! I'll reply soon.");

      if (closeTimer.current) {
        clearTimeout(closeTimer.current);
      }
      scheduleClose();
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  useEffect(() => clearCloseTimer, [clearCloseTimer]);
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center px-4 py-10 sm:px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleBackdropClick}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-dialog-title"
            className="relative z-[61] w-full max-w-xl rounded-[1.75rem] border border-border/70 bg-card/95 p-8 shadow-2xl shadow-black/40"
            initial={{ opacity: 0, scale: 0.92, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 210, damping: 28 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Let's build something great
                </p>
                <h3
                  id="contact-dialog-title"
                  className="mt-2 font-display text-2xl text-foreground"
                >
                  Send a message
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  I'll receive this directly at {hero.email}. Share a bit about
                  your product vision, timelines, and how I can help.
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Close contact form"
                onClick={handleBackdropClick}
                className="h-9 w-9 rounded-full text-lg"
              >
                <span aria-hidden className="-mt-0.5 block leading-none">&times;</span>
              </Button>
            </div>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  Name
                  <Input
                    required
                    value={formState.name}
                    onChange={handleChange("name")}
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </label>
                <label className="space-y-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  Email
                  <Input
                    required
                    type="email"
                    value={formState.email}
                    onChange={handleChange("email")}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </label>
              </div>
              <label className="space-y-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Subject
                <Input
                  required
                  value={formState.subject}
                  onChange={handleChange("subject")}
                  placeholder="What would you like to work on?"
                />
              </label>
              <label className="space-y-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Project details
                <Textarea
                  required
                  rows={5}
                  value={formState.message}
                  onChange={handleChange("message")}
                  placeholder="Share goals, timelines, and any links I should review."
                />
              </label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted-foreground">
                  I usually reply within 24 hours on weekdays.
                </p>
                <Button
                  type="submit"
                  size="lg"
                  disabled={status === "loading"}
                  className="sm:min-w-[180px]"
                >
                  {status === "loading" ? "Sending..." : "Send message"}
                </Button>
              </div>
              <AnimatePresence>
                {feedback ? (
                  <motion.p
                    key={status}
                    className={
                      status === "error"
                        ? "text-sm text-red-500"
                        : "text-sm text-primary"
                    }
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                  >
                    {feedback}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
