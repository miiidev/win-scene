import React from 'react';
import type { PointerState } from '../engine/types';

export interface PointerProps {
  state: PointerState;
  /** Visual scale multiplier (default 1.25 for readability on video) */
  scale?: number;
  visible?: boolean;
}

/**
 * Crisp Windows 11-style vector cursor (white fill with dark hairline border).
 * Supports arrow, pointer hand, and text I-beam shapes, plus subtle click compression.
 */
export const Pointer: React.FC<PointerProps> = ({
  state,
  scale = 1.25,
  visible = true,
}) => {
  if (!visible) return null;

  const s = scale * (1 - state.press * 0.13);

  return (
    <div
      style={{
        position: 'absolute',
        left: state.x,
        top: state.y,
        transform: `scale(${s})`,
        transformOrigin: '0 0',
        pointerEvents: 'none',
        zIndex: 9999,
        filter: 'drop-shadow(0 2px 4px rgba(5, 12, 30, 0.38))',
      }}
    >
      {state.kind === 'text' ? (
        <svg
          width="14"
          height="24"
          viewBox="0 0 14 24"
          style={{ position: 'absolute', left: -7, top: -12 }}
        >
          <path
            d="M3 2 H6 C6.55 2 7 2.45 7 3 V21 C7 21.55 6.55 22 6 22 H3 M11 2 H8 C7.45 2 7 2.45 7 3 M11 22 H8 C7.45 22 7 21.55 7 21"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M3 2 H6 C6.55 2 7 2.45 7 3 V21 C7 21.55 6.55 22 6 22 H3 M11 2 H8 C7.45 2 7 2.45 7 3 M11 22 H8 C7.45 22 7 21.55 7 21"
            fill="none"
            stroke="#111827"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      ) : state.kind === 'pointer' ? (
        <svg
          width="24"
          height="26"
          viewBox="0 0 24 26"
          style={{ position: 'absolute', left: -7, top: -2 }}
        >
          <path
            d="M8.5 2.5 C8.5 1.5 10.5 1.5 10.5 2.5 V10.5 H11.5 C12.5 10.5 13 11.2 13 12 V10.8 C13 10 15 10 15 10.8 V12.3 H15.8 C16.8 12.3 17.5 13 17.5 13.8 V12.8 C17.5 12 19.5 12 19.5 13 V17.5 C19.5 21 17 23.5 13.5 23.5 H11 C8.5 23.5 6.5 22 5.3 19.8 L3.1 15.6 C2.5 14.5 3.6 13.2 4.8 13.8 L7.5 15.2 V11.5 L8.5 11.5 V2.5 Z"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        /* Windows 11-style rounded-tail white arrow with crisp dark outline */
        <svg
          width="24"
          height="28"
          viewBox="0 0 24 28"
          style={{ position: 'absolute', left: -2, top: -2 }}
        >
          <path
            d="M2.5 2.2 L2.5 21.2 C2.5 22.1 3.5 22.6 4.2 22.0 L8.3 18.2 L11.3 24.7 C11.6 25.4 12.4 25.7 13.1 25.4 L14.8 24.6 C15.5 24.3 15.8 23.5 15.5 22.8 L12.5 16.4 L18.2 16.4 C19.2 16.4 19.7 15.2 19.0 14.5 L4.2 1.5 C3.5 0.9 2.5 1.3 2.5 2.2 Z"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
};
