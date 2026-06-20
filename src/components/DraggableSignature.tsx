"use client";

import { PointerEvent, useRef } from "react";
import type { SignatureState } from "@/types/letter-editor";

type DraggableSignatureProps = {
  signature: SignatureState;
  readonly?: boolean;
  onChange: (signature: SignatureState) => void;
};

type ActiveInteraction =
  | {
      type: "drag";
      startPointer: { x: number; y: number };
      startBox: { x: number; y: number; width: number; height: number };
    }
  | {
      type: "resize";
      startPointer: { x: number; y: number };
      startBox: { x: number; y: number; width: number; height: number };
    };

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export function DraggableSignature({ signature, readonly = false, onChange }: DraggableSignatureProps) {
  const activeRef = useRef<ActiveInteraction | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);

  const finishInteraction = (event?: PointerEvent<HTMLDivElement>) => {
    if (event?.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    activeRef.current = null;
  };

  const updatePlacement = (event: PointerEvent<HTMLDivElement>) => {
    const active = activeRef.current;
    const element = boxRef.current;
    const parent = element?.parentElement;

    if (!active || !element || !parent) {
      return;
    }

    event.preventDefault();

    const dx = event.clientX - active.startPointer.x;
    const dy = event.clientY - active.startPointer.y;
    const parentWidth = parent.clientWidth;
    const parentHeight = parent.clientHeight;

    if (active.type === "drag") {
      const x = clamp(active.startBox.x + dx, 0, parentWidth - active.startBox.width);
      const y = clamp(active.startBox.y + dy, 0, parentHeight - active.startBox.height);

      onChange({
        ...signature,
        placement: {
          ...signature.placement,
          x,
          y,
        },
      });
      return;
    }

    const width = clamp(active.startBox.width + dx, 120, Math.min(380, parentWidth - active.startBox.x));
    const height = clamp(active.startBox.height + dy, 44, Math.min(180, parentHeight - active.startBox.y));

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
      startBox: { ...signature.placement },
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
      startBox: { ...signature.placement },
    };
  };

  return (
    <div
      ref={boxRef}
      className={[
        "group absolute z-20 rounded-md border border-transparent bg-white/5 p-1",
        readonly ? "" : "cursor-move touch-none select-none transition hover:border-orange-300 hover:bg-orange-50/40",
      ].join(" ")}
      style={{
        left: signature.placement.x,
        top: signature.placement.y,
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
      {/* A plain img avoids Next image drag behavior and keeps pointer events on the wrapper only. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={signature.asset.src} alt={signature.asset.label} className="h-full w-full object-contain pointer-events-none" />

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
