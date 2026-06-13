"use client";

import { FormEvent, useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/button";
import type { ContactModalCopy } from "@/types/landing";

type ContactModalPanelProps = {
  copy: ContactModalCopy;
  onClose: () => void;
};

type FormErrors = {
  companyName?: string;
  phone?: string;
};

type SubmitState = "idle" | "submitting" | "success" | "error";

function validateLead(
  companyName: string,
  phone: string,
  copy: ContactModalCopy,
): FormErrors {
  const errors: FormErrors = {};

  if (!companyName.trim()) {
    errors.companyName = copy.validation.companyNameRequired;
  }

  if (!phone.trim()) {
    errors.phone = copy.validation.phoneRequired;
  } else if (phone.trim().length < 7) {
    errors.phone = copy.validation.phoneTooShort;
  }

  return errors;
}

function localizeServerErrors(
  errors: FormErrors | undefined,
  copy: ContactModalCopy,
): FormErrors {
  if (!errors) {
    return {};
  }

  return {
    companyName: errors.companyName
      ? copy.validation.companyNameRequired
      : undefined,
    phone: errors.phone ? copy.validation.phoneRequired : undefined,
  };
}

export function ContactModalPanel({ copy, onClose }: ContactModalPanelProps) {
  const titleId = useId();
  const companyNameId = useId();
  const phoneId = useId();
  const reduceMotion = useReducedMotion();
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateLead(companyName, phone, copy);
    setErrors(nextErrors);
    setMessage("");

    if (Object.keys(nextErrors).length > 0) {
      setSubmitState("idle");
      return;
    }

    setSubmitState("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          companyName: companyName.trim(),
          phone: phone.trim(),
        }),
      });

      const payload = (await response.json()) as {
        message?: string;
        errors?: FormErrors;
      };

      if (!response.ok) {
        setErrors(localizeServerErrors(payload.errors, copy));
        setMessage(copy.feedback.error);
        setSubmitState("error");
        return;
      }

      setSubmitState("success");
      setMessage(copy.feedback.success);
      setCompanyName("");
      setPhone("");
      setErrors({});
    } catch {
      setSubmitState("error");
      setMessage(copy.feedback.networkError);
    }
  }

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex min-h-dvh items-center justify-center overflow-y-auto px-4 py-6 sm:py-8"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <button
        type="button"
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        aria-label={copy.closeAria}
        onClick={onClose}
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="gradient-border relative z-10 my-auto w-full max-w-lg p-px"
        initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        <div className="max-h-[calc(100dvh-3rem)] overflow-y-auto rounded-[inherit] bg-[#07111f]/95 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="section-kicker">{copy.eyebrow}</p>
              <h2
                id={titleId}
                className="mt-2 text-2xl font-semibold tracking-tight text-white"
              >
                {copy.title}
              </h2>
            </div>
            <button
              type="button"
              className="flex h-9 min-w-16 items-center justify-center rounded-md border border-white/10 px-3 text-sm font-semibold text-slate-300 transition hover:border-cyan-300/50 hover:text-white"
              aria-label={copy.closeAria}
              onClick={onClose}
            >
              {copy.close}
            </button>
          </div>

          <form className="mt-6 grid gap-5" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor={companyNameId}
                className="text-sm font-semibold text-slate-200"
              >
                {copy.companyNameLabel}
              </label>
              <input
                id={companyNameId}
                name="companyName"
                type="text"
                value={companyName}
                onChange={(event) => setCompanyName(event.target.value)}
                required
                className="mt-2 h-12 w-full rounded-md border border-white/10 bg-white/[0.06] px-4 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/70"
                placeholder={copy.companyNamePlaceholder}
                aria-invalid={Boolean(errors.companyName)}
                aria-describedby={
                  errors.companyName ? `${companyNameId}-error` : undefined
                }
              />
              {errors.companyName ? (
                <p
                  id={`${companyNameId}-error`}
                  className="mt-2 text-sm text-amber-200"
                >
                  {errors.companyName}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor={phoneId}
                className="text-sm font-semibold text-slate-200"
              >
                {copy.phoneLabel}
              </label>
              <input
                id={phoneId}
                name="phone"
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                required
                minLength={7}
                className="mt-2 h-12 w-full rounded-md border border-white/10 bg-white/[0.06] px-4 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/70"
                placeholder={copy.phonePlaceholder}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? `${phoneId}-error` : undefined}
              />
              {errors.phone ? (
                <p id={`${phoneId}-error`} className="mt-2 text-sm text-amber-200">
                  {errors.phone}
                </p>
              ) : null}
            </div>

            {message ? (
              <p
                className={
                  submitState === "success"
                    ? "text-sm text-cyan-100"
                    : "text-sm text-amber-200"
                }
                aria-live="polite"
              >
                {message}
              </p>
            ) : null}

            <Button
              type="submit"
              disabled={submitState === "submitting"}
              aria-busy={submitState === "submitting"}
            >
              {submitState === "submitting" ? copy.submitting : copy.submit}
            </Button>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
}
