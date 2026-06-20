"use client";

import { ChangeEvent, useRef } from "react";
import { ImagePlus, MousePointer2, PenLine, Trash2 } from "lucide-react";
import type { SignatureState } from "@/components/LetterEditor";

type SignaturePanelProps = {
  signature: SignatureState | null;
  onUpload: (file: File) => void;
  onRemove: () => void;
  onInsertInline: () => void;
};

export function SignaturePanel({ signature, onUpload, onRemove, onInsertInline }: SignaturePanelProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      onUpload(file);
    }

    event.target.value = "";
  };

  return (
    <section className="p-6">
      <div className="flex items-start gap-3">
        <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-orange-50 text-flame">
          <PenLine size={21} />
        </div>
        <div>
          <h2 className="text-lg font-bold tracking-tight">Signature Lab</h2>
          <p className="mt-1 text-sm leading-6 text-slate-500">
            Upload a local signature, then drag or resize it on the letter board.
          </p>
        </div>
      </div>

      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-panel">
        <button
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-flame-dark to-flame px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-105"
          onClick={() => inputRef.current?.click()}
        >
          <ImagePlus size={18} />
          Upload signature image
        </button>

        <div className="mt-4 rounded-xl bg-slate-50 p-3">
          <div className="flex items-center gap-2 text-sm font-bold text-ink">
            <MousePointer2 size={16} className="text-flame" />
            Overlay mode
          </div>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Preferred experiment: the image floats over the page with x/y coordinates and does not change editor text.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-500">
            <div className="rounded-lg bg-white p-2">
              X: <strong className="text-ink">{signature ? Math.round(signature.x) : "-"}</strong>
            </div>
            <div className="rounded-lg bg-white p-2">
              Y: <strong className="text-ink">{signature ? Math.round(signature.y) : "-"}</strong>
            </div>
            <div className="rounded-lg bg-white p-2">
              W: <strong className="text-ink">{signature ? Math.round(signature.width) : "-"}</strong>
            </div>
            <div className="rounded-lg bg-white p-2">
              H: <strong className="text-ink">{signature ? Math.round(signature.height) : "-"}</strong>
            </div>
          </div>
        </div>

        <div className="mt-3 grid gap-2">
          <button
            className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-45"
            onClick={onInsertInline}
            disabled={!signature}
          >
            Also insert inline image in editor
          </button>
          <button
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-100 px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-45"
            onClick={onRemove}
            disabled={!signature}
          >
            <Trash2 size={16} />
            Remove signature
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
        <h3 className="font-bold text-ink">Prototype notes</h3>
        <p className="mt-2">
          Backend upload would later replace the local object URL with a stored asset URL. Template tokens would be
          resolved only when generating an employee-specific letter.
        </p>
      </div>
    </section>
  );
}
