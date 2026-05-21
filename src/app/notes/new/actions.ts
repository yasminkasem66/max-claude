"use server";

import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { createNote } from "@/lib/notes";

const EMPTY_DOC = JSON.stringify({ type: "doc", content: [] });

export async function createNoteAction(formData: FormData) {
  const session = await getSession();
  if (!session) redirect("/login");

  const title = (formData.get("title") as string | null)?.trim() || "Untitled note";
  const contentJson = (formData.get("contentJson") as string | null) || EMPTY_DOC;

  createNote(session.user.id, { title, contentJson });
  redirect("/dashboard");
}
