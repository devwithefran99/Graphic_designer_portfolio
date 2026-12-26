"use client";

import { useRouter } from "next/navigation";
import { FiLogOut } from "react-icons/fi";
import { authClient } from "@/lib/auth-client";

export default function SignOutButton({ compact = false }) {
  const router = useRouter();

  async function handleSignOut() {
    await authClient.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      className={`flex items-center rounded-xl text-sm font-semibold text-paragraph transition-colors hover:bg-red-400/10 hover:text-red-500 ${
        compact
          ? "h-11 w-11 justify-center border border-line"
          : "w-full gap-3 px-3.5 py-2.5"
      }`}
    >
      <FiLogOut size={17} />
      <span className={compact ? "sr-only" : ""}>Sign out</span>
    </button>
  );
}
