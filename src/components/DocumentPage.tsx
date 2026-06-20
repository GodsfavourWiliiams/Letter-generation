"use client";

import type { Editor } from "@tiptap/react";
import { EditorContent } from "@tiptap/react";
import { DraggableSignature } from "@/components/DraggableSignature";
import type { SignatureState } from "@/components/LetterEditor";

type DocumentPageProps = {
  editor: Editor | null;
  signature: SignatureState | null;
  onSignatureChange: (signature: SignatureState | null) => void;
};

export function DocumentPage({ editor, signature, onSignatureChange }: DocumentPageProps) {
  return (
    <div className="mx-auto w-fit">
      <div className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
        <span>Letter board</span>
        <span>Overlay signature experiment</span>
      </div>

      <div className="relative min-h-[1056px] w-[816px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-sm border border-slate-200 bg-white shadow-page">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-orange-100 via-white to-sky-100" />

        <div className="px-[118px] py-[110px]">
          <EditorContent editor={editor} />
        </div>

        {signature ? (
          <DraggableSignature signature={signature} onChange={onSignatureChange} />
        ) : (
          <div className="pointer-events-none absolute bottom-[180px] left-[118px] w-[250px] border-t border-dashed border-slate-300 pt-3 text-xs font-medium uppercase tracking-[0.18em] text-slate-300">
            Signature overlay area
          </div>
        )}
      </div>
    </div>
  );
}
