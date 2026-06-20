"use client";

import { LayoutTemplate } from "lucide-react";
import type { LetterDesign, LetterDesignId } from "@/types/letter-editor";

type LetterDesignPanelProps = {
  designs: LetterDesign[];
  selectedDesignId: LetterDesignId;
  onSelectDesign: (designId: LetterDesignId) => void;
};

export function LetterDesignPanel({ designs, selectedDesignId, onSelectDesign }: LetterDesignPanelProps) {
  return (
    <section className="border-b border-slate-200 p-6">
      <div className="flex items-start gap-3">
        <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-orange-50 text-flame">
          <LayoutTemplate size={21} />
        </div>
        <div>
          <h2 className="text-lg font-bold tracking-tight">Letter Designs</h2>
          <p className="mt-1 text-sm leading-6 text-slate-500">
            Change the page presentation while keeping the same editable template content.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        {designs.map((design) => {
          const active = design.id === selectedDesignId;

          return (
            <button
              key={design.id}
              className={[
                "flex gap-3 rounded-2xl border p-3 text-left transition",
                active ? "border-flame bg-orange-50 ring-2 ring-orange-100" : "border-slate-200 bg-white hover:border-orange-200",
              ].join(" ")}
              onClick={() => onSelectDesign(design.id)}
            >
              <span className={`block h-24 w-20 shrink-0 rounded-lg bg-gradient-to-b ${design.previewThumbnailClassName} shadow-inner`}>
                <span className="mx-auto mt-4 block h-2 w-10 rounded-full bg-slate-200" />
                <span className="mx-auto mt-2 block h-1.5 w-8 rounded-full bg-slate-200" />
                <span className="mx-auto mt-7 block h-1.5 w-12 rounded-full bg-slate-200" />
                <span className="mx-auto mt-1.5 block h-1.5 w-11 rounded-full bg-slate-200" />
                {design.chrome.footer !== "none" ? <span className="mt-5 block h-2 bg-orange-300" /> : null}
              </span>
              <span className="min-w-0 py-1">
                <span className="block font-bold text-ink">{design.name}</span>
                <span className="mt-1 block text-sm leading-5 text-slate-500">{design.description}</span>
                {active ? <span className="mt-3 inline-flex rounded-full bg-white px-2.5 py-1 text-xs font-bold text-flame">Selected</span> : null}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
