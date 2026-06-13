"use client";

import type { ComponentType } from "react";
import { useState } from "react";
import {
  buttonClassName,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/button";
import type { ContactModalCopy } from "@/types/landing";

type ContactModalButtonProps = {
  className?: string;
  children?: string;
  modalCopy: ContactModalCopy;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function ContactModalButton({
  className,
  children,
  modalCopy,
  variant = "primary",
  size = "md",
}: ContactModalButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [ContactModalPanel, setContactModalPanel] =
    useState<
      ComponentType<{ copy: ContactModalCopy; onClose: () => void }> | null
    >(null);

  async function openModal() {
    setIsOpen(true);

    if (ContactModalPanel || isLoading) {
      return;
    }

    try {
      setIsLoading(true);
      const contactModal = await import("@/components/contact-modal-panel");
      setContactModalPanel(() => contactModal.ContactModalPanel);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        className={buttonClassName({ className, variant, size })}
        aria-haspopup="dialog"
        onClick={openModal}
      >
        {children ?? modalCopy.eyebrow}
      </button>

      {isOpen ? (
        ContactModalPanel ? (
          <ContactModalPanel
            copy={modalCopy}
            onClose={() => setIsOpen(false)}
          />
        ) : (
          <div
            className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-md"
            aria-hidden="true"
          />
        )
      ) : null}
    </>
  );
}
