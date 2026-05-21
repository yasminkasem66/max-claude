import Link from "next/link";
import { getSession } from "@/lib/auth";
import LogoutButton from "@/components/LogoutButton";

export default async function Header() {
  const session = await getSession();

  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link
          href="/dashboard"
          className="text-base font-semibold text-neutral-900 tracking-tight hover:opacity-75 transition-opacity"
        >
          NextNotes
        </Link>
        {session && <LogoutButton />}
      </div>
    </header>
  );
}
