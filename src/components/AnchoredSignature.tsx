"use client";

import { PointerEvent, RefObject, useEffect, useRef, useState } from "react";
import { LETTER_PAGE_HEIGHT, LETTER_PAGE_WIDTH } from "@/lib/letter/page-geometry";
import { SIGNATURE_ANCHOR_ID } from "@/lib/tiptap/signature-anchor";
import type { SignatureState } from "@/types/letter-editor";

type AnchoredSignatureProps = {
  pageRef: RefObject<HTMLDivElement | null>;
  signature: SignatureState;
  pageScale: number;
  readonly?: boolean;
  onChange: (signature: SignatureState) => void;
};

type AnchorPoint = {
  x: number;
  y: number;
};

type ActiveInteraction =
  | {
      type: "drag";
      startPointer: { x: number; y: number };
      startPlacement: { offsetX: number; offsetY: number; width: number; height: number };
    }
  | {
      type: "resize";
      startPointer: { x: number; y: number };
      startPlacement: { offsetX: number; offsetY: number; width: number; height: number };
    };

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export function AnchoredSignature({ pageRef, signature, pageScale, readonly = false, onChange }: AnchoredSignatureProps) {
  const activeRef = useRef<ActiveInteraction | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const [anchorPoint, setAnchorPoint] = useState<AnchorPoint | null>(null);

  useEffect(() => {
    const page = pageRef.current;

    if (!page) {
      return;
    }

    const updateAnchor = () => {
      const anchor = page.querySelector<HTMLElement>(
        `[data-signature-anchor="${signature.placement.anchorId || SIGNATURE_ANCHOR_ID}"]`,
      );

      if (!anchor) {
        setAnchorPoint(null);
        return;
      }

      const pageRect = page.getBoundingClientRect();
      const anchorRect = anchor.getBoundingClientRect();
      const safeScale = pageScale || 1;

      setAnchorPoint({
        x: (anchorRect.left - pageRect.left) / safeScale,
        y: (anchorRect.top - pageRect.top) / safeScale,
      });
    };

    updateAnchor();

    const resizeObserver = new ResizeObserver(updateAnchor);
    const mutationObserver = new MutationObserver(updateAnchor);

    resizeObserver.observe(page);
    mutationObserver.observe(page, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
    });

    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [pageRef, pageScale, signature.placement.anchorId]);

  if (!anchorPoint) {
    return null;
  }

  const left = anchorPoint.x + signature.placement.offsetX;
  const top = anchorPoint.y + signature.placement.offsetY;

  const finishInteraction = (event?: PointerEvent<HTMLDivElement>) => {
    if (event?.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    activeRef.current = null;
  };

  const updatePlacement = (event: PointerEvent<HTMLDivElement>) => {
    const active = activeRef.current;

    if (!active) {
      return;
    }

    event.preventDefault();

    const safeScale = pageScale || 1;
    const dx = (event.clientX - active.startPointer.x) / safeScale;
    const dy = (event.clientY - active.startPointer.y) / safeScale;

    if (active.type === "drag") {
      const nextOffsetX = active.startPlacement.offsetX + dx;
      const nextOffsetY = active.startPlacement.offsetY + dy;
      const boundedLeft = clamp(anchorPoint.x + nextOffsetX, 0, LETTER_PAGE_WIDTH - active.startPlacement.width);
      const boundedTop = clamp(anchorPoint.y + nextOffsetY, 0, LETTER_PAGE_HEIGHT - active.startPlacement.height);

      onChange({
        ...signature,
        placement: {
          ...signature.placement,
          offsetX: boundedLeft - anchorPoint.x,
          offsetY: boundedTop - anchorPoint.y,
        },
      });
      return;
    }

    const width = clamp(active.startPlacement.width + dx, 120, 380);
    const height = clamp(active.startPlacement.height + dy, 44, 180);

    onChange({
      ...signature,
      placement: {
        ...signature.placement,
        width,
        height,
      },
    });
  };

  const beginDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (readonly || (event.target as HTMLElement).dataset.resizeHandle === "true") {
      return;
    }

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    activeRef.current = {
      type: "drag",
      startPointer: { x: event.clientX, y: event.clientY },
      startPlacement: { ...signature.placement },
    };
  };

  const beginResize = (event: PointerEvent<HTMLDivElement>) => {
    if (readonly) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    boxRef.current?.setPointerCapture(event.pointerId);
    activeRef.current = {
      type: "resize",
      startPointer: { x: event.clientX, y: event.clientY },
      startPlacement: { ...signature.placement },
    };
  };

  return (
    <div
      ref={boxRef}
      data-testid="signature-placement"
      className={[
        "group absolute z-20 rounded-md border border-transparent bg-white/5 p-1",
        readonly ? "" : "cursor-move touch-none select-none transition hover:border-orange-300 hover:bg-orange-50/40",
      ].join(" ")}
      style={{
        left,
        top,
        width: signature.placement.width,
        height: signature.placement.height,
      }}
      onPointerDown={beginDrag}
      onPointerMove={updatePlacement}
      onPointerUp={finishInteraction}
      onPointerCancel={finishInteraction}
      onLostPointerCapture={() => {
        activeRef.current = null;
      }}
      aria-label="Draggable signature"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={signature.asset.src} alt={signature.asset.label} className="pointer-events-none h-full w-full object-contain" />

      {!readonly ? (
        <>
          <div className="pointer-events-none absolute inset-0 hidden rounded-md ring-2 ring-orange-300 group-hover:block" />
          <div
            data-resize-handle="true"
            className="absolute -bottom-2 -right-2 hidden size-4 cursor-nwse-resize rounded-full border-2 border-white bg-flame shadow-md group-hover:block"
            onPointerDown={beginResize}
            aria-label="Resize signature"
          />
        </>
      ) : null}
    </div>
  );
}
