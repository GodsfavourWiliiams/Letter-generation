"use client";

import { useEffect, useRef, useState } from "react";
import type { Editor } from "@tiptap/react";
import type { JSONContent } from "@tiptap/react";
import { EditorContent } from "@tiptap/react";
import { AnchoredSignature } from "@/components/AnchoredSignature";
import { PreviewDocumentContent } from "@/components/PreviewDocumentContent";
import { LETTER_PAGE_HEIGHT, LETTER_PAGE_WIDTH } from "@/lib/letter/page-geometry";
import type { EditorMode, LetterDesign, MockRecipient, SignatureState } from "@/types/letter-editor";

type DocumentPageProps = {
  editor: Editor | null;
  content: JSONContent;
  design: LetterDesign;
  mode: EditorMode;
  recipientValues: MockRecipient;
  signature: SignatureState | null;
  onSignatureChange: (signature: SignatureState | null) => void;
  showMeta?: boolean;
};

export function DocumentPage({
  editor,
  content,
  design,
  mode,
  recipientValues,
  signature,
  onSignatureChange,
  showMeta = true,
}: DocumentPageProps) {
  const measureRef = useRef<HTMLDivElement | null>(null);
  const pageCanvasRef = useRef<HTMLDivElement | null>(null);
  const [pageScale, setPageScale] = useState(1);

  useEffect(() => {
    const element = measureRef.current;

    if (!element) {
      return;
    }

    const updateScale = () => {
      setPageScale(Math.min(1, element.clientWidth / LETTER_PAGE_WIDTH));
    };

    updateScale();

    const observer = new ResizeObserver(updateScale);
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={measureRef} className="mx-auto w-full max-w-[816px]">
      {showMeta ? (
        <div className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          <span>{mode === "preview" ? "Recipient preview" : "Letter editor"}</span>
          <span>{design.name}</span>
        </div>
      ) : null}

      <div
        className="relative mx-auto"
        style={{
          width: LETTER_PAGE_WIDTH * pageScale,
          height: LETTER_PAGE_HEIGHT * pageScale,
        }}
      >
        <div
          ref={pageCanvasRef}
          data-testid="letter-page-canvas"
          className={[
            "absolute left-0 top-0 overflow-hidden rounded-sm border border-slate-200 shadow-page",
            design.pageClassName,
          ].join(" ")}
          style={{
            width: LETTER_PAGE_WIDTH,
            height: LETTER_PAGE_HEIGHT,
            transform: `scale(${pageScale})`,
            transformOrigin: "top left",
          }}
        >
          {design.chrome.header === "brand" ? <BrandedHeader /> : null}
          {design.chrome.statusBadge ? <StatusBadge label={mode === "preview" ? "Preview" : design.chrome.statusBadge} /> : null}
          {design.chrome.sideAccent ? <SideAccent /> : <div className="pointer-events-none absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-orange-100 via-white to-sky-100" />}

          <div style={design.contentStyle}>
            {mode === "preview" ? <PreviewDocumentContent content={content} values={recipientValues} /> : <EditorContent editor={editor} />}
          </div>

          {signature ? (
            <AnchoredSignature
              pageRef={pageCanvasRef}
              signature={signature}
              pageScale={pageScale}
              readonly={mode === "preview"}
              onChange={onSignatureChange}
            />
          ) : null}

          {design.chrome.footer === "regulatory" ? <RegulatoryFooter /> : null}
          {design.chrome.footer === "minimal" ? <MinimalFooter /> : null}
        </div>
      </div>
    </div>
  );
}

function BrandedHeader() {
  return (
    <div className="pointer-events-none absolute left-[72px] right-[72px] top-[48px] flex items-start justify-between">
      <div>
        <div className="flex items-center gap-2">
          <div className="grid size-14 rotate-45 place-items-center rounded-xl bg-gradient-to-br from-flame to-orange-300">
            <div className="size-6 rounded-sm bg-white" />
          </div>
          <div className="-ml-1 text-3xl font-black italic text-flame">Page</div>
        </div>
        <div className="mt-4 text-sm font-bold text-ink">Page Financials Limited</div>
      </div>

      <div className="space-y-1 text-right text-[11px] font-semibold leading-5 text-slate-500">
        <div>9 Alhaji Bashorun Street Ikoyi, Lagos</div>
        <div>+234 818 490 6291</div>
        <div>info@pageaml.com</div>
        <div>www.pageaml.com</div>
      </div>
    </div>
  );
}

function SideAccent() {
  return (
    <div className="pointer-events-none absolute -right-24 top-44 h-[430px] w-[270px] rounded-l-[90px] border-4 border-r-0 border-pink-200/80" />
  );
}

function StatusBadge({ label }: { label: string }) {
  return (
    <div className="pointer-events-none absolute right-[72px] top-[38px] rounded-full border border-green-200 bg-green-50 px-8 py-2 text-xs font-black uppercase tracking-[0.28em] text-green-500">
      {label}
    </div>
  );
}

function RegulatoryFooter() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0">
      <div className="mx-auto max-w-[680px] border-t border-slate-100 px-8 py-6 text-center text-[10px] font-semibold leading-5 text-slate-500">
        Page Asset Management Limited is Registered and Regulated by the Securities and Exchange Commission, Nigeria
        <br />
        Board of Directors: Segun Akintemi, Toyin Akinde, Deremi Ogunsipe, Kolade Ojo-Osagie, Abiola Adekoya
      </div>
      <div className="flex h-10 items-center justify-center bg-orange-400 text-xs font-bold text-white">
        Page Asset Management Limited
        <span className="ml-32">RC 318576</span>
      </div>
    </div>
  );
}

function MinimalFooter() {
  return <div className="pointer-events-none absolute bottom-20 left-[104px] right-[104px] border-t border-slate-100" />;
}
