"use client";

import { useRouter } from "next/navigation";
import { FiLogOut } from "react-icons/fi";
import { authClient } from "@/lib/auth-client";

export default function SignOutButton() {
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
      className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-paragraph transition-colors hover:bg-red-400/10 hover:text-red-500"
    >
      <FiLogOut size={17} />
      Sign out
    </button>
  );
}
