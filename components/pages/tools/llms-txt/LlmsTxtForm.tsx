"use client";

import { useEffect, useRef } from "react";
import Form from "next/form";
import { useFormStatus } from "react-dom";
import posthog from "posthog-js";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { parseDomainParam } from "@/lib/domain-input";

export function LlmsTxtForm({ defaultDomain }: { defaultDomain: string }) {
  const inputRef = useRef<HTMLInputElement>(null);

  // A native autofocus lands on the streamed loading.tsx copy and is lost when the page swaps in.
  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, [defaultDomain]);

  return (
    <Form
      action=""
      scroll={false}
      className="w-full max-w-xl"
      onSubmit={(event) => {
        const raw = new FormData(event.currentTarget).get("domain");
        const domain = parseDomainParam(
          typeof raw === "string" ? raw : undefined,
        );
        if (!domain) return;
        posthog.capture("llms_txt_generate_submitted", { domain });
      }}
    >
      <Label htmlFor="domain" className="text-sm text-zinc-600">
        Website
      </Label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <Input
          key={defaultDomain}
          id="domain"
          type="text"
          name="domain"
          placeholder="example.com"
          ref={inputRef}
          defaultValue={defaultDomain}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          required
          className="h-12 flex-1 border-zinc-200 bg-white px-4 text-base shadow-none"
        />
        <GenerateButton />
      </div>
      <p className="mt-3 text-sm text-zinc-500">
        Free for any domain. No sign-up required.
      </p>
    </Form>
  );
}

function GenerateButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      size="lg"
      disabled={pending}
      className="h-12 shrink-0 bg-[#2462ff] px-6 text-white hover:bg-[#2462ff]/90"
    >
      {pending ? "Starting…" : "Generate llms.txt"}
    </Button>
  );
}
