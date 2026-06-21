"use client";

import { ChangeEvent, useRef, useState } from "react";
import type { Editor } from "@tiptap/react";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Paintbrush,
  Plus,
  Redo2,
  Underline,
  Undo2,
} from "lucide-react";

type EditorToolbarProps = {
  editor: Editor | null;
};

const fontFamilies = [
  { label: "Inter", value: "Inter, ui-sans-serif, system-ui, sans-serif" },
  { label: "Arial", value: "Arial, Helvetica, sans-serif" },
  { label: "Georgia", value: "Georgia, serif" },
  { label: "Times", value: '"Times New Roman", Times, serif' },
  { label: "Courier", value: '"Courier New", monospace' },
];

const lineHeights = ["1.15", "1.3", "1.5", "1.75", "2"];
const fontStep = 1;
const minFontSize = 8;
const maxFontSize = 72;

export function EditorToolbar({ editor }: EditorToolbarProps) {
  const [fontSize, setFontSize] = useState(16);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const disabled = !editor;

  const buttonClass = (active = false) =>
    [
      "grid size-9 place-items-center rounded-md text-slate-600 transition",
      active ? "bg-blue-100 text-blue-700" : "hover:bg-white hover:text-ink",
      disabled ? "pointer-events-none opacity-40" : "",
    ].join(" ");

  const separator = <div className="mx-1 h-7 w-px bg-slate-300" />;

  const applyFontSize = (nextSize: number) => {
    const clamped = Math.min(Math.max(nextSize, minFontSize), maxFontSize);
    setFontSize(clamped);
    editor?.chain().focus().setFontSize(`${clamped}px`).run();
  };

  const handleStyleChange = (value: string) => {
    if (!editor) {
      return;
    }

    if (value === "paragraph") {
      editor.chain().focus().setParagraph().run();
      return;
    }

    const level = Number(value.replace("heading-", "")) as 1 | 2 | 3;
    editor.chain().focus().toggleHeading({ level }).run();
  };

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file || !editor) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        editor.chain().focus().setImage({ src: reader.result, alt: file.name }).run();
      }
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const insertImageFromUrl = () => {
    if (!editor) {
      return;
    }

    const src = window.prompt("Paste image URL");

    if (src) {
      editor.chain().focus().setImage({ src, alt: "Inserted image" }).run();
    }
  };

  const setLink = () => {
    if (!editor) {
      return;
    }

    const href = window.prompt("Paste link URL");

    if (!href) {
      return;
    }

    editor.chain().focus().setLink({ href }).run();
  };

  return (
    <div className="overflow-x-auto rounded-xl bg-slate-100 p-1.5 shadow-inner">
      <div className="flex min-w-max items-center gap-1">
        <button className={buttonClass()} disabled={disabled} onClick={() => editor?.chain().focus().undo().run()} aria-label="Undo">
          <Undo2 size={19} />
        </button>
        <button className={buttonClass()} disabled={disabled} onClick={() => editor?.chain().focus().redo().run()} aria-label="Redo">
          <Redo2 size={19} />
        </button>

        {separator}

        <span className="rounded-md px-2 text-sm font-semibold text-slate-600">Page 1 / 1</span>

        {separator}

        <select
          className="h-9 w-36 rounded-md border-0 bg-transparent px-2 text-sm font-semibold text-slate-700 outline-none hover:bg-white"
          disabled={disabled}
          defaultValue="heading-1"
          onChange={(event) => handleStyleChange(event.target.value)}
          aria-label="Text style"
        >
          <option value="paragraph">Normal text</option>
          <option value="heading-1">Title</option>
          <option value="heading-2">Heading</option>
          <option value="heading-3">Subheading</option>
        </select>

        <select
          className="h-9 w-36 rounded-md border-0 bg-transparent px-2 text-sm font-semibold text-slate-700 outline-none hover:bg-white"
          disabled={disabled}
          defaultValue={fontFamilies[0].value}
          onChange={(event) => editor?.chain().focus().setFontFamily(event.target.value).run()}
          aria-label="Font family"
        >
          {fontFamilies.map((font) => (
            <option key={font.label} value={font.value}>
              {font.label}
            </option>
          ))}
        </select>

        {separator}

        <button className={buttonClass()} disabled={disabled} onClick={() => applyFontSize(fontSize - fontStep)} aria-label="Decrease font size">
          <Minus size={16} />
        </button>
        <input
          className="h-9 w-12 rounded-md border border-slate-300 bg-white text-center text-sm font-bold text-slate-700 outline-none"
          value={fontSize}
          disabled={disabled}
          onChange={(event) => applyFontSize(Number(event.target.value) || fontSize)}
          aria-label="Font size"
        />
        <button className={buttonClass()} disabled={disabled} onClick={() => applyFontSize(fontSize + fontStep)} aria-label="Increase font size">
          <Plus size={16} />
        </button>

        {separator}

        <button className={buttonClass(Boolean(editor?.isActive("bold")))} disabled={disabled} onClick={() => editor?.chain().focus().toggleBold().run()} aria-label="Bold">
          <Bold size={18} />
        </button>
        <button className={buttonClass(Boolean(editor?.isActive("italic")))} disabled={disabled} onClick={() => editor?.chain().focus().toggleItalic().run()} aria-label="Italic">
          <Italic size={18} />
        </button>
        <button className={buttonClass(Boolean(editor?.isActive("underline")))} disabled={disabled} onClick={() => editor?.chain().focus().toggleUnderline().run()} aria-label="Underline">
          <Underline size={18} />
        </button>

        <label className={[buttonClass(), "relative"].join(" ")} aria-label="Text color">
          <Paintbrush size={18} />
          <input
            type="color"
            className="absolute inset-0 cursor-pointer opacity-0"
            disabled={disabled}
            defaultValue="#102033"
            onChange={(event) => editor?.chain().focus().setColor(event.target.value).run()}
          />
        </label>

        {separator}

        <button className={buttonClass(Boolean(editor?.isActive("link")))} disabled={disabled} onClick={setLink} aria-label="Insert link">
          <Link2 size={18} />
        </button>
        <button className={buttonClass()} disabled={disabled} onClick={() => fileInputRef.current?.click()} aria-label="Insert image">
          <ImagePlus size={18} />
        </button>
        <button className="rounded-md px-2 text-xs font-bold text-slate-600 hover:bg-white disabled:opacity-40" disabled={disabled} onClick={insertImageFromUrl}>
          Image URL
        </button>
        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />

        {separator}

        <select
          className="h-9 w-28 rounded-md border-0 bg-transparent px-2 text-sm font-semibold text-slate-700 outline-none hover:bg-white"
          disabled={disabled}
          defaultValue="1.5"
          onChange={(event) => editor?.chain().focus().setLineHeight(event.target.value).run()}
          aria-label="Line height"
        >
          {lineHeights.map((height) => (
            <option key={height} value={height}>
              Line {height}
            </option>
          ))}
        </select>

        <button className={buttonClass(Boolean(editor?.isActive({ textAlign: "left" })))} disabled={disabled} onClick={() => editor?.chain().focus().setTextAlign("left").run()} aria-label="Align left">
          <AlignLeft size={19} />
        </button>
        <button className={buttonClass(Boolean(editor?.isActive({ textAlign: "center" })))} disabled={disabled} onClick={() => editor?.chain().focus().setTextAlign("center").run()} aria-label="Align center">
          <AlignCenter size={19} />
        </button>
        <button className={buttonClass(Boolean(editor?.isActive({ textAlign: "right" })))} disabled={disabled} onClick={() => editor?.chain().focus().setTextAlign("right").run()} aria-label="Align right">
          <AlignRight size={19} />
        </button>
        <button className={buttonClass(Boolean(editor?.isActive({ textAlign: "justify" })))} disabled={disabled} onClick={() => editor?.chain().focus().setTextAlign("justify").run()} aria-label="Justify">
          <AlignJustify size={19} />
        </button>

        {separator}

        <button className={buttonClass(Boolean(editor?.isActive("bulletList")))} disabled={disabled} onClick={() => editor?.chain().focus().toggleBulletList().run()} aria-label="Bullet list">
          <List size={19} />
        </button>
        <button className={buttonClass(Boolean(editor?.isActive("orderedList")))} disabled={disabled} onClick={() => editor?.chain().focus().toggleOrderedList().run()} aria-label="Numbered list">
          <ListOrdered size={19} />
        </button>
      </div>
    </div>
  );
}
