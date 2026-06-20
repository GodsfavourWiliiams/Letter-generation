"use client";

import { ImagePlus, Layers3, PenLine, Trash2 } from "lucide-react";
import type { SignatureState } from "@/types/letter-editor";

type SignaturePanelProps = {
  signature: SignatureState | null;
  onOpenModal: () => void;
  onRemove: () => void;
  onInsertInline: () => void;
};

export function SignaturePanel({ signature, onOpenModal, onRemove, onInsertInline }: SignaturePanelProps) {
  return (
    <section className="p-6">
      <div className="flex items-start gap-3">
        <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-orange-50 text-flame">
          <PenLine size={21} />
        </div>
        <div>
          <h2 className="text-lg font-bold tracking-tight">Signature Fields</h2>
          <p className="mt-1 text-sm leading-6 text-slate-500">
            Add a signature requirement, then position it on the letter page.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-panel">
        <button
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-flame-dark to-flame px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-105"
          onClick={onOpenModal}
        >
          <ImagePlus size={18} />
          {signature ? "Replace signature" : "Add signature"}
        </button>

        {signature ? (
          <div className="mt-4 rounded-xl bg-slate-50 p-3">
            <div className="flex items-start gap-3">
              <div className="grid size-10 place-items-center rounded-lg bg-white text-flame shadow-sm">
                <Layers3 size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-bold text-ink">{signature.asset.label}</div>
                <div className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                  {signature.asset.source} signature
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-500">
                  Drag the signature on the page. Resize it from the corner handles. The signature is positioned above
                  the document so moving it does not damage the letter text.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-500">
            No signature has been placed yet. Use the modal to type, draw, or upload one.
          </div>
        )}

        <div className="mt-3 grid gap-2">
          <button
            className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-45"
            onClick={onInsertInline}
            disabled={!signature}
          >
            Insert inside editor text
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
        <h3 className="font-bold text-ink">How this is structured</h3>
        <p className="mt-2">
          The page uses a signature asset plus a separate placement object. Later, the asset would be uploaded once and
          each document would store only placement coordinates.
        </p>
      </div>
    </section>
  );
}
