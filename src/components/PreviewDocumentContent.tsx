"use client";

import { useEffect, useMemo } from "react";
import type { JSONContent } from "@tiptap/react";
import { EditorContent, useEditor } from "@tiptap/react";
import { resolveTemplateContent } from "@/lib/letter/resolve-template";
import { letterEditorExtensions } from "@/lib/tiptap/extensions";
import type { MockRecipient } from "@/types/letter-editor";

type PreviewDocumentContentProps = {
  content: JSONContent;
  values: MockRecipient;
};

export function PreviewDocumentContent({ content, values }: PreviewDocumentContentProps) {
  const resolvedContent = useMemo(() => resolveTemplateContent(content, values), [content, values]);
  const previewEditor = useEditor({
    immediatelyRender: false,
    editable: false,
    extensions: letterEditorExtensions,
    content: resolvedContent,
    editorProps: {
      attributes: {
        "aria-label": "Offer letter preview",
      },
    },
  });

  useEffect(() => {
    previewEditor?.commands.setContent(resolvedContent, false);
  }, [previewEditor, resolvedContent]);

  return <EditorContent editor={previewEditor} />;
}
