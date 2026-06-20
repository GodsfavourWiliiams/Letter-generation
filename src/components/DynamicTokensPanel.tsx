"use client";

import type { Editor } from "@tiptap/react";
import { Braces, Plus } from "lucide-react";
import type { DynamicToken } from "@/data/tokens";

type DynamicTokensPanelProps = {
  editor: Editor | null;
  tokens: DynamicToken[];
};

export function DynamicTokensPanel({ editor, tokens }: DynamicTokensPanelProps) {
  const categories = Array.from(new Set(tokens.map((token) => token.category)));

  return (
    <section className="border-b border-slate-200 p-6">
      <div className="flex items-start gap-3">
        <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-orange-50 text-flame">
          <Braces size={21} />
        </div>
        <div>
          <h2 className="text-lg font-bold tracking-tight">Dynamic Tokens</h2>
          <p className="mt-1 text-sm leading-6 text-slate-500">
            Insert template placeholders at the current cursor position. These are custom inline Tiptap nodes.
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        {categories.map((category) => (
          <div key={category}>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{category}</h3>
            <div className="space-y-2">
              {tokens
                .filter((token) => token.category === category)
                .map((token) => (
                  <button
                    key={token.value}
                    className="group flex w-full items-center gap-3 rounded-xl border border-transparent bg-slate-50 px-3 py-3 text-left transition hover:border-orange-200 hover:bg-orange-50"
                    onClick={() =>
                      editor?.commands.insertToken({
                        value: token.value,
                        kind: token.kind ?? "default",
                      })
                    }
                    disabled={!editor}
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white font-mono text-sm font-bold text-flame shadow-sm">
                      <Plus size={16} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-sm font-bold text-[#6b3c2e]">{`{${token.value}}`}</span>
                      <span className="block truncate text-xs text-slate-500">{token.description}</span>
                    </span>
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
