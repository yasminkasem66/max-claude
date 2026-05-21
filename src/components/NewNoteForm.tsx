"use client";

import { useRef } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { createNoteAction } from "@/app/notes/new/actions";
import EditorToolbar from "@/components/EditorToolbar";

const EMPTY_DOC = JSON.stringify({ type: "doc", content: [] });

export default function NewNoteForm() {
  const contentRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    extensions: [StarterKit.configure({ heading: { levels: [1, 2, 3] } })],
    editorProps: {
      attributes: {
        class:
          "focus:outline-none min-h-48 px-4 py-3 text-sm text-neutral-800 leading-relaxed",
      },
    },
    onUpdate({ editor }) {
      if (contentRef.current) {
        contentRef.current.value = JSON.stringify(editor.getJSON());
      }
    },
    immediatelyRender: false,
  });

  return (
    <form action={createNoteAction} className="space-y-4">
      <input
        name="title"
        type="text"
        placeholder="Note title"
        aria-label="Note title"
        className="w-full text-2xl font-semibold bg-transparent border-none outline-none placeholder:text-neutral-300 text-neutral-900"
      />

      <input
        ref={contentRef}
        type="hidden"
        name="contentJson"
        defaultValue={EMPTY_DOC}
      />

      <div className="border border-neutral-200 rounded-lg overflow-hidden">
        <EditorToolbar editor={editor} />
        <EditorContent editor={editor} />
      </div>

      <button
        type="submit"
        className="px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-700 transition-colors"
      >
        Create note
      </button>
    </form>
  );
}

