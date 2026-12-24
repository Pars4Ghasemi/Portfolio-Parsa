"use client";

import { useState } from "react";
import { buttonClass } from "./button";
import { Icon } from "./icons";

interface Props {
  email: string;
  labels: { copy: string; copied: string; failed: string };
}

export function CopyEmail({ email, labels }: Props) {
  const [state, setState] = useState<"copy" | "copied" | "failed">("copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("copy"), 2500);
  }

  return (
    <button type="button" onClick={copy} className={`${buttonClass} cursor-pointer`}>
      <Icon name={state === "copied" ? "check" : "copy"} />
      <span aria-live="polite">{labels[state]}</span>
    </button>
  );
}
