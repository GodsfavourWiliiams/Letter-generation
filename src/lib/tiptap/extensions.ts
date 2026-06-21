import Color from "@tiptap/extension-color";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import TextStyle from "@tiptap/extension-text-style";
import Underline from "@tiptap/extension-underline";
import StarterKit from "@tiptap/starter-kit";
import { DynamicTokenNode } from "@/lib/tiptap/dynamic-token";
import { FontFamily } from "@/lib/tiptap/font-family";
import { FontSize } from "@/lib/tiptap/font-size";
import { LineHeight } from "@/lib/tiptap/line-height";
import { LinkMark } from "@/lib/tiptap/link-mark";
import { SignatureAnchorNode } from "@/lib/tiptap/signature-anchor";

export const letterEditorExtensions = [
  StarterKit.configure({
    heading: { levels: [1, 2, 3] },
  }),
  Underline,
  TextStyle,
  Color,
  FontSize,
  FontFamily,
  LineHeight,
  LinkMark,
  Image.configure({
    inline: true,
    allowBase64: true,
  }),
  TextAlign.configure({
    types: ["heading", "paragraph"],
    alignments: ["left", "center", "right", "justify"],
  }),
  DynamicTokenNode,
  SignatureAnchorNode,
];
