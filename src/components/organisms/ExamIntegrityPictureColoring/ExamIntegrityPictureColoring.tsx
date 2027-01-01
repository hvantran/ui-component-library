import React, { useRef, useState } from 'react';
import type { DrawingPoint, DrawingStroke, PictureDrawing } from '../../../types/examIntegrity';

const COLORS = [
  { name: 'Red', value: '#ef4444', swatch: 'bg-red-500' },
  { name: 'Blue', value: '#2563eb', swatch: 'bg-blue-600' },
  { name: 'Green', value: '#16a34a', swatch: 'bg-green-600' },
  { name: 'Yellow', value: '#eab308', swatch: 'bg-yellow-500' },
  { name: 'Black', value: '#000000', swatch: 'bg-black' },
];
const MAX_STROKES = 200;
const MAX_POINTS = 4000;

export interface ExamIntegrityPictureColoringProps {
  imageData: string;
  drawing: PictureDrawing;
  onChange?: (drawing: PictureDrawing) => void;
  disabled?: boolean;
  readOnly?: boolean;
}

export const ExamIntegrityPictureColoring: React.FC<ExamIntegrityPictureColoringProps> = ({
  imageData, drawing, onChange, disabled = false, readOnly = false,
}) => {
  const [color, setColor] = useState(COLORS[0].value);
  const [draft, setDraft] = useState<DrawingStroke | null>(null);
  const [limitReached, setLimitReached] = useState(false);
  const active = useRef<{ pointerId: number; stroke: DrawingStroke } | null>(null);
  const canEdit = !disabled && !readOnly && Boolean(onChange);
  const savedPoints = drawing.strokes.reduce((total, stroke) => total + stroke.points.length, 0);

  const pointFor = (event: React.PointerEvent<SVGSVGElement>): DrawingPoint | null => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    return {
      x: Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)),
    };
  };

  const start = (event: React.PointerEvent<SVGSVGElement>) => {
    if (!canEdit || active.current || (event.pointerType === 'mouse' && event.button !== 0)) return;
    if (drawing.strokes.length >= MAX_STROKES || savedPoints >= MAX_POINTS) {
      setLimitReached(true);
      return;
    }
    const point = pointFor(event);
    if (!point) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    const stroke = { color, width: 0.01, points: [point] };
    active.current = { pointerId: event.pointerId, stroke };
    setDraft(stroke);
    setLimitReached(false);
  };

  const move = (event: React.PointerEvent<SVGSVGElement>) => {
    if (!active.current || active.current.pointerId !== event.pointerId) return;
    const point = pointFor(event);
    if (!point) return;
    const { stroke } = active.current;
    const last = stroke.points[stroke.points.length - 1];
    if (last.x === point.x && last.y === point.y) return;
    if (savedPoints + stroke.points.length >= MAX_POINTS) {
      setLimitReached(true);
      return;
    }
    const next = { ...stroke, points: [...stroke.points, point] };
    active.current.stroke = next;
    setDraft(next);
  };

  const finish = (event: React.PointerEvent<SVGSVGElement>) => {
    if (!active.current || active.current.pointerId !== event.pointerId) return;
    const { stroke } = active.current;
    active.current = null;
    setDraft(null);
    onChange?.({ strokes: [...drawing.strokes, stroke] });
  };

  const strokes = draft ? [...drawing.strokes, draft] : drawing.strokes;
  return (
    <div className="mb-6 space-y-3">
      {!readOnly && (
        <div className="flex flex-wrap items-center gap-2" role="toolbar" aria-label="Picture coloring tools">
          {COLORS.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-label={item.name}
              aria-pressed={color === item.value}
              disabled={!canEdit}
              onClick={() => setColor(item.value)}
              className="rounded border border-slate-400 px-2 py-1 text-sm disabled:opacity-50"
            >
              <span aria-hidden="true" className={`mr-1 inline-block h-3 w-3 rounded-full ${item.swatch}`} />
              {item.name}
            </button>
          ))}
          <button type="button" disabled={!canEdit || !drawing.strokes.length}
            onClick={() => { onChange?.({ strokes: drawing.strokes.slice(0, -1) }); setLimitReached(false); }}
            className="rounded border border-slate-400 px-2 py-1 text-sm disabled:opacity-50">
            Undo
          </button>
          <button type="button" disabled={!canEdit || !drawing.strokes.length}
            onClick={() => { onChange?.({ strokes: [] }); setLimitReached(false); }}
            className="rounded border border-slate-400 px-2 py-1 text-sm disabled:opacity-50">
            Clear
          </button>
        </div>
      )}
      {limitReached && <p role="alert" className="text-sm text-red-700">Drawing limit reached. Undo or clear to continue.</p>}
      <div className="flex justify-center rounded-xl border border-slate-200 bg-slate-50 p-2">
        <div className="relative inline-block max-w-full">
          <img src={imageData} alt="Question" draggable={false} className="block max-h-72 max-w-full rounded" />
          <svg
            aria-label={readOnly ? 'Submitted picture coloring' : 'Draw on question image'}
            className={`absolute inset-0 h-full w-full ${canEdit ? 'touch-none cursor-crosshair' : 'pointer-events-none'}`}
            viewBox="0 0 1 1"
            preserveAspectRatio="none"
            onPointerDown={start}
            onPointerMove={move}
            onPointerUp={finish}
            onPointerCancel={finish}
          >
            {strokes.map((stroke, index) => stroke.points.length === 1 ? (
              <circle key={index} cx={stroke.points[0].x} cy={stroke.points[0].y}
                r={stroke.width / 2} fill={stroke.color} />
            ) : (
              <polyline key={index} points={stroke.points.map((point) => `${point.x},${point.y}`).join(' ')}
                fill="none" stroke={stroke.color} strokeWidth={stroke.width}
                strokeLinecap="round" strokeLinejoin="round" />
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
};
