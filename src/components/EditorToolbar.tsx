"use client";

import type { Editor } from "@tiptap/react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  List,
  ListOrdered,
  Redo2,
  Underline,
  Undo2,
} from "lucide-react";

type EditorToolbarProps = {
  editor: Editor | null;
};

const fontSizes = ["11px", "13px", "16px", "18px", "22px"];

export function EditorToolbar({ editor }: EditorToolbarProps) {
  const disabled = !editor;

  const buttonClass = (active = false) =>
    [
      "grid size-9 place-items-center rounded-lg text-slate-600 transition",
      active ? "bg-white text-ink shadow-sm ring-1 ring-slate-200" : "hover:bg-white hover:text-ink",
      disabled ? "pointer-events-none opacity-40" : "",
    ].join(" ");

  return (
    <div className="flex w-full max-w-4xl flex-wrap items-center gap-1 rounded-2xl bg-slate-100 p-1.5 shadow-inner">
      <button
        className={buttonClass()}
        disabled={disabled}
        onClick={() => editor?.chain().focus().undo().run()}
        aria-label="Undo"
      >
        <Undo2 size={19} />
      </button>
      <button
        className={buttonClass()}
        disabled={disabled}
        onClick={() => editor?.chain().focus().redo().run()}
        aria-label="Redo"
      >
        <Redo2 size={19} />
      </button>

      <div className="mx-1 h-7 w-px bg-slate-200" />

      <select
        className="h-9 rounded-lg border-0 bg-white px-3 text-sm font-semibold text-ink shadow-sm outline-none ring-1 ring-slate-200"
        disabled={disabled}
        defaultValue="16px"
        onChange={(event) => editor?.chain().focus().setFontSize(event.target.value).run()}
        aria-label="Font size"
      >
        {fontSizes.map((size) => (
          <option key={size} value={size}>
            {size.replace("px", "pt")}
          </option>
        ))}
      </select>

      <div className="mx-1 h-7 w-px bg-slate-200" />

      <button
        className={buttonClass(Boolean(editor?.isActive("bold")))}
        disabled={disabled}
        onClick={() => editor?.chain().focus().toggleBold().run()}
        aria-label="Bold"
      >
        <Bold size={18} />
      </button>
      <button
        className={buttonClass(Boolean(editor?.isActive("italic")))}
        disabled={disabled}
        onClick={() => editor?.chain().focus().toggleItalic().run()}
        aria-label="Italic"
      >
        <Italic size={18} />
      </button>
      <button
        className={buttonClass(Boolean(editor?.isActive("underline")))}
        disabled={disabled}
        onClick={() => editor?.chain().focus().toggleUnderline().run()}
        aria-label="Underline"
      >
        <Underline size={18} />
      </button>

      <div className="mx-1 h-7 w-px bg-slate-200" />

      <button
        className={buttonClass(Boolean(editor?.isActive({ textAlign: "left" })))}
        disabled={disabled}
        onClick={() => editor?.chain().focus().setTextAlign("left").run()}
        aria-label="Align left"
      >
        <AlignLeft size={19} />
      </button>
      <button
        className={buttonClass(Boolean(editor?.isActive({ textAlign: "center" })))}
        disabled={disabled}
        onClick={() => editor?.chain().focus().setTextAlign("center").run()}
        aria-label="Align center"
      >
        <AlignCenter size={19} />
      </button>
      <button
        className={buttonClass(Boolean(editor?.isActive({ textAlign: "right" })))}
        disabled={disabled}
        onClick={() => editor?.chain().focus().setTextAlign("right").run()}
        aria-label="Align right"
      >
        <AlignRight size={19} />
      </button>

      <div className="mx-1 h-7 w-px bg-slate-200" />

      <button
        className={buttonClass(Boolean(editor?.isActive("bulletList")))}
        disabled={disabled}
        onClick={() => editor?.chain().focus().toggleBulletList().run()}
        aria-label="Bullet list"
      >
        <List size={19} />
      </button>
      <button
        className={buttonClass(Boolean(editor?.isActive("orderedList")))}
        disabled={disabled}
        onClick={() => editor?.chain().focus().toggleOrderedList().run()}
        aria-label="Numbered list"
      >
        <ListOrdered size={19} />
      </button>
    </div>
  );
}
