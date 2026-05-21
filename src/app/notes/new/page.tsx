import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import NewNoteForm from "@/components/NewNoteForm";

export default async function NewNotePage() {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <NewNoteForm />
    </div>
  );
}
