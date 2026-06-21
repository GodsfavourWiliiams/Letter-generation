import type { JSONContent } from "@tiptap/react";
import type { MockRecipient } from "@/types/letter-editor";

export function resolveTemplateContent(content: JSONContent, values: MockRecipient): JSONContent {
  if (content.type === "dynamicToken") {
    const tokenValue = String(content.attrs?.value ?? "");

    return {
      type: "text",
      text: values[tokenValue] ?? `{${tokenValue}}`,
    };
  }

  return {
    ...content,
    content: content.content?.map((child) => resolveTemplateContent(child, values)),
  };
}
