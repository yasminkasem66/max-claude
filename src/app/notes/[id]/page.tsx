import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";

export default async function NoteEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getSession();
  if (!session) redirect("/login");
  const { id } = await params;
  return <p>Note editor – {id}</p>;
}
