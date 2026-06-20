"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { JSONContent } from "@tiptap/react";
import Color from "@tiptap/extension-color";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import TextStyle from "@tiptap/extension-text-style";
import Underline from "@tiptap/extension-underline";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Download, Eye, FileText, Pencil, Send } from "lucide-react";
import { DocumentPage } from "@/components/DocumentPage";
import { DynamicTokensPanel } from "@/components/DynamicTokensPanel";
import { EditorToolbar } from "@/components/EditorToolbar";
import { LetterDesignPanel } from "@/components/LetterDesignPanel";
import { SignatureModal } from "@/components/SignatureModal";
import { SignaturePanel } from "@/components/SignaturePanel";
import { getDesignById, initialTemplate, letterDesigns } from "@/data/letter-designs";
import { mockRecipient } from "@/data/mock-recipient";
import { dynamicTokens } from "@/data/tokens";
import { DynamicTokenNode } from "@/lib/tiptap/dynamic-token";
import { FontSize } from "@/lib/tiptap/font-size";
import type { EditorMode, LetterDesignId, SignatureAsset, SignatureState } from "@/types/letter-editor";

export function LetterEditor() {
  const [template, setTemplate] = useState(initialTemplate);
  const [mode, setMode] = useState<EditorMode>("edit");
  const [signature, setSignature] = useState<SignatureState | null>(null);
  const [signatureModalOpen, setSignatureModalOpen] = useState(false);
  const objectUrlsRef = useRef<Set<string>>(new Set());
  const selectedDesign = useMemo(() => getDesignById(template.designId), [template.designId]);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      Underline,
      TextStyle,
      Color,
      FontSize,
      Image.configure({
        inline: true,
        allowBase64: true,
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      DynamicTokenNode,
    ],
    content: template.content,
    onUpdate: ({ editor: activeEditor }) => {
      setTemplate((current) => ({
        ...current,
        content: activeEditor.getJSON(),
      }));
    },
    editorProps: {
      attributes: {
        "aria-label": "Offer letter editor",
      },
    },
  });

  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((objectUrl) => URL.revokeObjectURL(objectUrl));
    };
  }, []);

  useEffect(() => {
    editor?.setEditable(mode === "edit");
  }, [editor, mode]);

  const handleDesignChange = (designId: LetterDesignId) => {
    setTemplate((current) => ({
      ...current,
      designId,
    }));
  };

  const handleSignatureAsset = (asset: SignatureAsset) => {
    if (asset.src.startsWith("blob:")) {
      objectUrlsRef.current.add(asset.src);
    }

    setSignature({
      asset,
      placement: {
        assetId: asset.id,
        x: selectedDesign.id === "modern" ? 520 : 128,
        y: selectedDesign.id === "modern" ? 790 : 760,
        width: 220,
        height: 82,
      },
    });
  };

  const insertInlineSignature = () => {
    if (!editor || !signature) {
      return;
    }

    setMode("edit");
    editor.chain().focus().setImage({ src: signature.asset.src, alt: signature.asset.label }).run();
  };

  const removeSignature = () => {
    setSignature((current) => {
      if (current?.asset.src.startsWith("blob:")) {
        URL.revokeObjectURL(current.asset.src);
        objectUrlsRef.current.delete(current.asset.src);
      }

      return null;
    });
  };

  return (
    <main className="min-h-screen bg-[#f2f4f7] text-ink">
      <div className="mx-auto flex min-h-screen max-w-[1536px] flex-col">
        <header className="border-b border-slate-200 bg-white/95 px-5 py-4 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <button
                className="grid size-9 place-items-center rounded-full border border-orange-200 text-flame transition hover:bg-orange-50"
                aria-label="Back"
              >
                ←
              </button>
              <div className="grid size-11 place-items-center rounded-xl bg-orange-100 text-flame">
                <FileText size={23} />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="truncate text-xl font-semibold tracking-tight sm:text-2xl">
                    Q3_Offer_Letter_Executive_Role.docx
                  </h1>
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Draft
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-500">
                  Tiptap prototype for editable offer templates, dynamic tokens, and movable signatures.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                onClick={() => setMode((current) => (current === "edit" ? "preview" : "edit"))}
              >
                {mode === "edit" ? <Eye size={18} /> : <Pencil size={18} />}
                {mode === "edit" ? "Preview" : "Edit"}
              </button>
              <button className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 sm:flex">
                <Download size={18} />
                Export mock
              </button>
              <button className="rounded-xl bg-gradient-to-r from-flame-dark to-flame px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:brightness-105 sm:px-5">
                <span className="inline-flex items-center gap-2">
                  <Send size={18} />
                  Send to Employee
                </span>
              </button>
            </div>
          </div>

          <div className="mt-4">
            <EditorToolbar editor={mode === "edit" ? editor : null} />
          </div>
        </header>

        <div className="grid flex-1 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px]">
          <section className="overflow-auto bg-paper-bg px-4 py-8 sm:px-8">
            <DocumentPage
              editor={editor}
              content={template.content as JSONContent}
              design={selectedDesign}
              mode={mode}
              recipientValues={mockRecipient}
              signature={signature}
              onSignatureChange={setSignature}
            />
          </section>

          <aside className="border-l border-slate-200 bg-white">
            <div className="sticky top-0 max-h-screen overflow-auto">
              <LetterDesignPanel designs={letterDesigns} selectedDesignId={template.designId} onSelectDesign={handleDesignChange} />
              <DynamicTokensPanel editor={mode === "edit" ? editor : null} tokens={dynamicTokens} />
              <SignaturePanel
                signature={signature}
                onOpenModal={() => setSignatureModalOpen(true)}
                onRemove={removeSignature}
                onInsertInline={insertInlineSignature}
              />
            </div>
          </aside>
        </div>
      </div>
      <SignatureModal open={signatureModalOpen} onClose={() => setSignatureModalOpen(false)} onApply={handleSignatureAsset} />
    </main>
  );
}
