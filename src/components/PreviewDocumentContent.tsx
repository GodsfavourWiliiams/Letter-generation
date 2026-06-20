"use client";

import type { JSONContent } from "@tiptap/react";
import type { MockRecipient } from "@/types/letter-editor";

type PreviewDocumentContentProps = {
  content: JSONContent;
  values: MockRecipient;
};

type RenderNodeProps = {
  node: JSONContent;
  values: MockRecipient;
  index: number;
};

const textAlignClass = (align?: string) => {
  if (align === "center") {
    return "text-center";
  }

  if (align === "right") {
    return "text-right";
  }

  return "text-left";
};

const renderChildren = (node: JSONContent, values: MockRecipient) =>
  node.content?.map((child, index) => <RenderNode key={`${child.type}-${index}`} node={child} values={values} index={index} />);

function RenderText({ node, index }: { node: JSONContent; index: number }) {
  let element = <>{node.text}</>;

  node.marks?.forEach((mark) => {
    if (mark.type === "bold") {
      element = <strong>{element}</strong>;
    }

    if (mark.type === "italic") {
      element = <em>{element}</em>;
    }

    if (mark.type === "underline") {
      element = <span className="underline">{element}</span>;
    }

    if (mark.type === "textStyle" && mark.attrs?.fontSize) {
      element = <span style={{ fontSize: mark.attrs.fontSize }}>{element}</span>;
    }
  });

  return <span key={index}>{element}</span>;
}

function RenderNode({ node, values, index }: RenderNodeProps) {
  if (node.type === "text") {
    return <RenderText node={node} index={index} />;
  }

  if (node.type === "hardBreak") {
    return <br />;
  }

  if (node.type === "dynamicToken") {
    const tokenValue = String(node.attrs?.value ?? "");
    const resolved = values[tokenValue] ?? `{${tokenValue}}`;

    return (
      <span className="rounded-md bg-orange-50 px-1.5 py-0.5 font-semibold text-flame" title={`Resolved from {${tokenValue}}`}>
        {resolved}
      </span>
    );
  }

  if (node.type === "heading") {
    const level = node.attrs?.level === 1 ? 1 : node.attrs?.level === 2 ? 2 : 3;
    const className = [
      "mb-6 mt-2 font-bold tracking-tight text-ink",
      textAlignClass(node.attrs?.textAlign),
      level === 1 ? "text-[34px] leading-tight" : level === 2 ? "text-2xl" : "text-xl",
    ].join(" ");

    if (level === 1) {
      return <h1 className={className}>{renderChildren(node, values)}</h1>;
    }

    if (level === 2) {
      return <h2 className={className}>{renderChildren(node, values)}</h2>;
    }

    return <h3 className={className}>{renderChildren(node, values)}</h3>;
  }

  if (node.type === "paragraph") {
    return <p className={`mb-4 leading-8 ${textAlignClass(node.attrs?.textAlign)}`}>{renderChildren(node, values)}</p>;
  }

  if (node.type === "bulletList") {
    return <ul className="mb-4 list-disc pl-6">{renderChildren(node, values)}</ul>;
  }

  if (node.type === "orderedList") {
    return <ol className="mb-4 list-decimal pl-6">{renderChildren(node, values)}</ol>;
  }

  if (node.type === "listItem") {
    return <li>{renderChildren(node, values)}</li>;
  }

  if (node.type === "image" && node.attrs?.src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={String(node.attrs.src)} alt={String(node.attrs.alt ?? "Inline image")} className="my-3 max-h-24 max-w-52 object-contain" />
    );
  }

  return <>{renderChildren(node, values)}</>;
}

export function PreviewDocumentContent({ content, values }: PreviewDocumentContentProps) {
  return (
    <div className="min-h-[720px] text-[17px] leading-8 text-ink">
      {content.content?.map((node, index) => <RenderNode key={`${node.type}-${index}`} node={node} values={values} index={index} />)}
    </div>
  );
}
