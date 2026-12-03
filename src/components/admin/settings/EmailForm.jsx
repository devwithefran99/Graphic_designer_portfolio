"use client";

import { useActionState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { FiMail } from "react-icons/fi";
import { changeEmail } from "@/app/admin/(dashboard)/settings/actions";
import {
  FormMessage,
  SubmitButton,
  hintClass,
  inputClass,
  labelClass,
} from "./ui";

export default function EmailForm({ currentEmail }) {
  const router = useRouter();
  const formRef = useRef(null);
  const [state, action, pending] = useActionState(changeEmail, {});

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
      router.refresh();
    }
  }, [state, router]);

  return (
    <form ref={formRef} action={action} className="space-y-5">
      <div className="flex items-center gap-3 rounded-2xl border border-line bg-page px-4 py-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
          <FiMail size={16} />
        </span>
        <span className="min-w-0">
          <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-paragraph/60">
            Signed in as
          </span>
          <span className="block truncate text-sm font-semibold text-heading">
            {currentEmail}
          </span>
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="settings-new-email" className={labelClass}>
            New email
          </label>
          <input
            id="settings-new-email"
            name="email"
            type="email"
            required
            maxLength={160}
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="settings-email-password" className={labelClass}>
            Current password
          </label>
          <input
            id="settings-email-password"
            name="password"
            type="password"
            required
            maxLength={128}
            autoComplete="current-password"
            placeholder="Confirm with your password"
            className={inputClass}
          />
          <p className={hintClass}>
            We ask for the password so nobody can change the login email from a
            forgotten browser.
          </p>
        </div>
      </div>

      <FormMessage error={state?.error} success={state?.success} />

      <SubmitButton
        pending={pending}
        idle="Update email"
        busy="Updating email…"
      />
    </form>
  );
}
