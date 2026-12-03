"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { FiEye, FiEyeOff, FiLock } from "react-icons/fi";
import { changePassword } from "@/app/admin/(dashboard)/settings/actions";
import {
  FormMessage,
  SubmitButton,
  hintClass,
  inputClass,
  labelClass,
} from "./ui";

export default function PasswordForm() {
  const formRef = useRef(null);
  const [state, action, pending] = useActionState(changePassword, {});
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (state?.success) formRef.current?.reset();
  }, [state]);

  return (
    <form
      ref={formRef}
      action={action}
      onReset={() => setShow(false)}
      className="space-y-5"
    >
      <div>
        <label htmlFor="settings-current-password" className={labelClass}>
          Current password
        </label>
        <input
          id="settings-current-password"
          name="currentPassword"
          type={show ? "text" : "password"}
          required
          maxLength={128}
          autoComplete="current-password"
          placeholder="Your existing password"
          className={inputClass}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="settings-new-password" className={labelClass}>
            New password
          </label>
          <div className="relative">
            <input
              id="settings-new-password"
              name="newPassword"
              type={show ? "text" : "password"}
              required
              minLength={10}
              maxLength={128}
              autoComplete="new-password"
              placeholder="At least 10 characters"
              className={`${inputClass} pr-12`}
            />
            <button
              type="button"
              onClick={() => setShow((value) => !value)}
              aria-label={show ? "Hide passwords" : "Show passwords"}
              className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-paragraph transition-colors hover:bg-muted hover:text-heading"
            >
              {show ? <FiEyeOff size={15} /> : <FiEye size={15} />}
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="settings-confirm-password" className={labelClass}>
            Confirm new password
          </label>
          <input
            id="settings-confirm-password"
            name="confirmPassword"
            type={show ? "text" : "password"}
            required
            minLength={10}
            maxLength={128}
            autoComplete="new-password"
            placeholder="Repeat the new password"
            className={inputClass}
          />
        </div>
      </div>

      <p className={hintClass}>
        Use at least 10 characters. A mix of letters, numbers and symbols is
        strongest.
      </p>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-page px-4 py-3">
        <input
          type="checkbox"
          name="revokeOtherSessions"
          defaultChecked
          className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--primary)]"
        />
        <span>
          <span className="flex items-center gap-1.5 text-sm font-semibold text-heading">
            <FiLock size={13} className="text-primary" />
            Sign out other sessions
          </span>
          <span className={hintClass}>
            Keeps this browser signed in and logs out every other device.
          </span>
        </span>
      </label>

      <FormMessage error={state?.error} success={state?.success} />

      <SubmitButton
        pending={pending}
        idle="Change password"
        busy="Changing password…"
      />
    </form>
  );
}
