"use client";

import { useActionState } from "react";
import { signOutOtherSessions } from "@/app/admin/(dashboard)/settings/actions";
import { FormMessage, SubmitButton } from "./ui";

export default function RevokeSessionsForm() {
  const [state, action, pending] = useActionState(signOutOtherSessions, {});

  return (
    <form action={action} className="space-y-4">
      <p className="text-sm leading-6 text-paragraph">
        If you signed in on a shared or old device, sign those sessions out
        without touching this browser.
      </p>

      <FormMessage error={state?.error} success={state?.success} />

      <SubmitButton
        pending={pending}
        idle="Sign out other sessions"
        busy="Signing out…"
      />
    </form>
  );
}
