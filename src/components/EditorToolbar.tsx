"use client";

import { useEditor } from "@tiptap/react";

type Props = { editor: ReturnType<typeof useEditor> };

export default function EditorToolbar({ editor }: Props) {
  if (!editor) return null;

  return (
    <div
      role="toolbar"
      aria-label="Text formatting"
      className="flex flex-wrap items-center gap-0.5 px-2 py-1.5 border-b border-neutral-100 bg-neutral-50"
    >
      {/* Inline marks */}
      <Btn
        onClick={() => editor.chain().focus().toggleBold().run()}
        active={editor.isActive("bold")}
        aria-label="Bold"
        title="Bold"
      >
        <BoldIcon />
      </Btn>
      <Btn
        onClick={() => editor.chain().focus().toggleItalic().run()}
        active={editor.isActive("italic")}
        aria-label="Italic"
        title="Italic"
      >
        <ItalicIcon />
      </Btn>

      <Sep />

      {/* Block type */}
      <Btn
        onClick={() => editor.chain().focus().setParagraph().run()}
        active={editor.isActive("paragraph")}
        aria-label="Paragraph"
        title="Paragraph"
      >
        <ParagraphIcon />
      </Btn>
      <Btn
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        active={editor.isActive("heading", { level: 1 })}
        aria-label="Heading 1"
        title="Heading 1"
      >
        <HeadingLabel>H1</HeadingLabel>
      </Btn>
      <Btn
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        active={editor.isActive("heading", { level: 2 })}
        aria-label="Heading 2"
        title="Heading 2"
      >
        <HeadingLabel>H2</HeadingLabel>
      </Btn>
      <Btn
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        active={editor.isActive("heading", { level: 3 })}
        aria-label="Heading 3"
        title="Heading 3"
      >
        <HeadingLabel>H3</HeadingLabel>
      </Btn>

      <Sep />

      {/* List */}
      <Btn
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        active={editor.isActive("bulletList")}
        aria-label="Bullet list"
        title="Bullet list"
      >
        <ListIcon />
      </Btn>

      <Sep />

      {/* Code */}
      <Btn
        onClick={() => editor.chain().focus().toggleCode().run()}
        active={editor.isActive("code")}
        aria-label="Inline code"
        title="Inline code"
      >
        <CodeIcon />
      </Btn>
      <Btn
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        active={editor.isActive("codeBlock")}
        aria-label="Code block"
        title="Code block"
      >
        <CodeBlockIcon />
      </Btn>

      <Sep />

      {/* Insert */}
      <Btn
        onClick={() => editor.chain().focus().setHorizontalRule().run()}
        active={false}
        aria-label="Horizontal rule"
        title="Horizontal rule"
      >
        <HrIcon />
      </Btn>
    </div>
  );
}

// ── Sub-components ─────────────────────────────────────────────

function Btn({
  onClick,
  active,
  children,
  ...rest
}: {
  onClick: () => void;
  active: boolean;
  "aria-label": string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-center justify-center w-7 h-7 rounded transition-colors ${
        active
          ? "bg-neutral-900 text-white"
          : "text-neutral-500 hover:bg-neutral-200 hover:text-neutral-900"
      }`}
      {...rest}
    >
      {children}
    </button>
  );
}

function Sep() {
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      className="w-px h-5 bg-neutral-200 mx-1 self-center"
    />
  );
}

function HeadingLabel({ children }: { children: string }) {
  return (
    <span className="text-[11px] font-bold font-mono leading-none">{children}</span>
  );
}

// ── Icons ──────────────────────────────────────────────────────

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

function BoldIcon() {
  return (
    <Icon>
      <path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
      <path d="M6 12h9a4.5 4.5 0 0 1 0 9H6z" />
    </Icon>
  );
}

function ItalicIcon() {
  return (
    <Icon>
      <line x1="19" y1="4" x2="10" y2="4" />
      <line x1="14" y1="20" x2="5" y2="20" />
      <line x1="15" y1="4" x2="9" y2="20" />
    </Icon>
  );
}

function ParagraphIcon() {
  return (
    <Icon>
      <path d="M13 4v16" />
      <path d="M17 4v16" />
      <path d="M19 4H9.5a4.5 4.5 0 0 0 0 9H13" />
    </Icon>
  );
}

function ListIcon() {
  return (
    <Icon>
      <line x1="9" y1="6" x2="20" y2="6" />
      <line x1="9" y1="12" x2="20" y2="12" />
      <line x1="9" y1="18" x2="20" y2="18" />
      <circle cx="4" cy="6" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="4" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="4" cy="18" r="1.5" fill="currentColor" stroke="none" />
    </Icon>
  );
}

function CodeIcon() {
  return (
    <Icon>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </Icon>
  );
}

function CodeBlockIcon() {
  return (
    <Icon>
      <rect x="2" y="3" width="20" height="18" rx="2" />
      <path d="M9 9l-2 3 2 3" />
      <path d="M15 9l2 3-2 3" />
    </Icon>
  );
}

function HrIcon() {
  return (
    <Icon>
      <line x1="5" y1="12" x2="19" y2="12" />
      <line x1="5" y1="8" x2="8" y2="8" />
      <line x1="16" y1="8" x2="19" y2="8" />
      <line x1="5" y1="16" x2="8" y2="16" />
      <line x1="16" y1="16" x2="19" y2="16" />
    </Icon>
  );
}
