"use client";

import { useActionState, useEffect, useId, useRef } from "react";
import Link from "next/link";

import {
  type ContactActionState,
  submitContact,
} from "@/app/actions/contact";
import { brand } from "@/components/Home/brand";
import { PostHogDistinctIdField } from "@/components/posthog-distinct-id-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const initialContactState: ContactActionState = {
  status: "idle",
  message: null,
};

const inputClass = cn(
  "h-11 rounded-lg border-zinc-200 bg-white px-3.5 text-[15px] text-zinc-900 shadow-none",
  "placeholder:text-zinc-400",
  "focus-visible:border-[#225864]/40 focus-visible:ring-[3px] focus-visible:ring-[#225864]/10",
);

function FieldError({
  id,
  messages,
}: {
  id: string;
  messages?: string[];
}) {
  if (!messages?.length) return null;

  return (
    <p id={id} role="alert" className="text-sm text-destructive">
      {messages[0]}
    </p>
  );
}

export default function ContactForm() {
  const fieldId = useId();
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const companyRef = useRef<HTMLInputElement>(null);
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialContactState,
  );
  const fieldErrors = state.fieldErrors ?? {};
  const showSummary =
    state.status === "error" &&
    Boolean(state.message) &&
    Object.keys(fieldErrors).length === 0;

  useEffect(() => {
    if (state.status === "success") {
      successHeadingRef.current?.focus();
      return;
    }

    if (state.status === "error") {
      if (fieldErrors.name) {
        nameRef.current?.focus();
      } else if (fieldErrors.email) {
        emailRef.current?.focus();
      } else if (fieldErrors.company) {
        companyRef.current?.focus();
      }
    }
  }, [state.status, fieldErrors.name, fieldErrors.email, fieldErrors.company]);

  if (state.status === "success") {
    return (
      <div className="flex h-full flex-col justify-center px-6 py-10 sm:px-10">
        <h2
          ref={successHeadingRef}
          tabIndex={-1}
          className="text-2xl font-semibold tracking-tight outline-none"
          style={{ color: brand.heading }}
        >
          Message received
        </h2>
        <p
          className="mt-3 max-w-md text-[15px] leading-7"
          style={{ color: brand.body }}
        >
          Thank you. A member of the team will reply within one business day.
          For urgent requests, email{" "}
          <a
            href="mailto:hello@dodoxhq.com"
            className="font-medium underline-offset-4 hover:underline"
            style={{ color: brand.heading }}
          >
            hello@dodoxhq.com
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="flex h-full flex-col px-6 py-8 sm:px-10 sm:py-10"
      noValidate
    >
      <input type="hidden" name="source" value="contact-page" />
      <PostHogDistinctIdField />

      <h2
        className="text-lg font-semibold tracking-tight"
        style={{ color: brand.heading }}
      >
        Send a message
      </h2>
      <p className="mt-1.5 text-sm leading-6" style={{ color: brand.body }}>
        Required fields are marked with an asterisk.
      </p>

      <div className="mt-8 grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor={`${fieldId}-name`} className="text-zinc-700">
              Full name <span aria-hidden>*</span>
            </Label>
            <Input
              ref={nameRef}
              id={`${fieldId}-name`}
              name="name"
              autoComplete="name"
              placeholder="Jane Smith"
              required
              className={inputClass}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={
                fieldErrors.name ? `${fieldId}-name-error` : undefined
              }
            />
            <FieldError
              id={`${fieldId}-name-error`}
              messages={fieldErrors.name}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${fieldId}-email`} className="text-zinc-700">
              Work email <span aria-hidden>*</span>
            </Label>
            <Input
              ref={emailRef}
              id={`${fieldId}-email`}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="jane@company.com"
              required
              className={inputClass}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={
                fieldErrors.email ? `${fieldId}-email-error` : undefined
              }
            />
            <FieldError
              id={`${fieldId}-email-error`}
              messages={fieldErrors.email}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor={`${fieldId}-company`} className="text-zinc-700">
              Company <span aria-hidden>*</span>
            </Label>
            <Input
              ref={companyRef}
              id={`${fieldId}-company`}
              name="company"
              autoComplete="organization"
              placeholder="Company name"
              required
              className={inputClass}
              aria-invalid={Boolean(fieldErrors.company)}
              aria-describedby={
                fieldErrors.company ? `${fieldId}-company-error` : undefined
              }
            />
            <FieldError
              id={`${fieldId}-company-error`}
              messages={fieldErrors.company}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${fieldId}-website`} className="text-zinc-700">
              Website
            </Label>
            <Input
              id={`${fieldId}-website`}
              name="website"
              autoComplete="url"
              placeholder="company.com"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor={`${fieldId}-message`} className="text-zinc-700">
            Message
          </Label>
          <Textarea
            id={`${fieldId}-message`}
            name="message"
            rows={5}
            placeholder="How can we help?"
            className={cn(inputClass, "h-auto min-h-32 py-3")}
          />
        </div>

        {showSummary ? (
          <p role="alert" aria-live="polite" className="text-sm text-destructive">
            {state.message}
          </p>
        ) : null}

        <div className="flex flex-col gap-4 border-t border-zinc-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-sm text-xs leading-5 text-zinc-500">
            We use these details only to respond. See our{" "}
            <Link
              href="/privacy"
              className="font-medium text-zinc-700 underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
          <Button
            type="submit"
            size="lg"
            disabled={pending}
            className="h-11 w-full rounded-lg bg-zinc-900 px-5 text-sm font-semibold text-white hover:bg-zinc-800 sm:w-auto"
          >
            {pending ? "Sending…" : "Send message"}
          </Button>
        </div>
      </div>
    </form>
  );
}
