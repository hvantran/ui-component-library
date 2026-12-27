import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Link2, RotateCcw, X } from 'lucide-react';
import type { MatchingLink, MatchingPart, MatchingQuestion } from '../../../types/examIntegrity';

export interface ExamIntegrityMatchingPreviewProps {
  matching: MatchingQuestion;
  layout: 'MATCHING_1' | 'MATCHING_2' | 'MATCHING_3' | 'MATCHING_4';
  points: number;
}

export const connectMatchingPart = (links: MatchingLink[], leftId: string, rightId: string): MatchingLink[] =>
  [...links.filter((link) => link.leftId !== leftId), { leftId, rightId }];

export const scoreMatching = (matching: MatchingQuestion, links: MatchingLink[], points: number): number => {
  if (!matching.leftParts.length) return 0;
  const correctCount = matching.correctLinks.filter((correct) =>
    links.some((link) => link.leftId === correct.leftId && link.rightId === correct.rightId)).length;
  return points * correctCount / matching.leftParts.length;
};

interface Line {
  leftId: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export const ExamIntegrityMatchingPreview: React.FC<ExamIntegrityMatchingPreviewProps> = ({
  matching,
  layout,
  points,
}) => {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [links, setLinks] = useState<MatchingLink[]>([]);
  const [checked, setChecked] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const partRefs = useRef(new Map<string, HTMLButtonElement>());
  const selectedPart = matching.leftParts.find((part) => part.id === selectedLeft);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const measure = () => {
      const bounds = container.getBoundingClientRect();
      const nextLines: Line[] = [];
      links.forEach((link) => {
        const left = partRefs.current.get(`left:${link.leftId}`);
        const right = partRefs.current.get(`right:${link.rightId}`);
        if (!left || !right) return;
        const a = left.getBoundingClientRect();
        const b = right.getBoundingClientRect();
        nextLines.push({
          leftId: link.leftId,
          x1: a.left + a.width / 2 - bounds.left,
          y1: a.top + a.height / 2 - bounds.top,
          x2: b.left + b.width / 2 - bounds.left,
          y2: b.top + b.height / 2 - bounds.top,
        });
      });
      setLines(nextLines);
    };
    measure();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    observer?.observe(container);
    partRefs.current.forEach((element) => observer?.observe(element));
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, true);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure, true);
    };
  }, [links, layout, matching]);

  const partName = (parts: MatchingPart[], id: string) => {
    const index = parts.findIndex((part) => part.id === id);
    return parts[index]?.text || `Image ${index + 1}`;
  };
  const partButton = (part: MatchingPart, side: 'left' | 'right', index: number) => {
    const connected = side === 'left'
      ? links.some((link) => link.leftId === part.id)
      : links.some((link) => link.rightId === part.id);
    const active = side === 'left' && selectedLeft === part.id;
    return (
    <button
      key={part.id}
      ref={(element) => {
        if (element) partRefs.current.set(`${side}:${part.id}`, element);
        else partRefs.current.delete(`${side}:${part.id}`);
      }}
      type="button"
      aria-label={`${side === 'left' ? 'Left' : 'Right'} part ${index + 1}: ${part.text || 'image'}`}
      aria-pressed={side === 'left' ? selectedLeft === part.id : undefined}
      className={`relative z-10 flex min-h-14 w-full items-start gap-3 rounded-xl border-2 bg-white p-3 text-left shadow-sm transition hover:border-sky-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:bg-slate-800 ${
        active ? 'border-sky-600 ring-2 ring-sky-200 dark:ring-sky-900' : connected
          ? 'border-emerald-400 dark:border-emerald-700' : 'border-slate-200 dark:border-slate-600'
      }`}
      onClick={() => {
        if (side === 'left') {
          setSelectedLeft((current) => current === part.id ? null : part.id);
        } else if (selectedLeft) {
          setLinks((current) => connectMatchingPart(current, selectedLeft, part.id));
          setSelectedLeft(null);
          setChecked(false);
        }
      }}
    >
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
        active ? 'bg-sky-600 text-white' : connected ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-200'
      }`}>{side === 'left' ? index + 1 : String.fromCharCode(65 + index)}</span>
      <span className="min-w-0 flex-1 space-y-2 break-words text-sm font-medium text-slate-800 dark:text-slate-100">
        {part.text && <span className="block">{part.text}</span>}
        {part.imageData && <img src={part.imageData} alt={`${side} part ${index + 1}`} className="max-h-32 max-w-full rounded-lg object-contain" />}
        {connected && <span className="block text-xs font-medium text-emerald-700 dark:text-emerald-300">Connected</span>}
      </span>
    </button>
    );
  };

  const leftClass = layout === 'MATCHING_2' ? 'grid grid-cols-2 gap-3' : 'flex flex-col gap-3';
  const rightClass = layout === 'MATCHING_2' || layout === 'MATCHING_4'
    ? 'grid grid-cols-2 gap-3'
    : 'flex flex-col gap-3';
  const bandClass = layout === 'MATCHING_3' ? 'grid grid-cols-2 gap-3 sm:grid-cols-3' : '';
  const groupClass = layout === 'MATCHING_3' ? 'flex flex-col gap-10' : 'grid grid-cols-1 gap-10 sm:grid-cols-2';

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-sky-100 bg-sky-50 px-4 py-3 dark:border-sky-900 dark:bg-sky-950/40">
        <div className="flex gap-3">
          <Link2 size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-sky-700 dark:text-sky-300" />
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Make your matches</p>
            <p aria-live="polite" className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {selectedPart
                ? `Now select a match for ${partName(matching.leftParts, selectedPart.id)}.`
                : 'Select a prompt, then choose its matching answer. You can reuse an answer.'}
            </p>
          </div>
        </div>
        <span aria-live="polite" className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-slate-800 dark:text-sky-300">
          {links.length} of {matching.leftParts.length} matched
        </span>
      </div>
      <div ref={containerRef} className={`relative ${groupClass}`} data-matching-layout={layout}>
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full text-sky-500">
          {lines.map((line) => (
            <line key={line.leftId} x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2}
              stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          ))}
        </svg>
        <div className="min-w-0">
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">Prompts</h4>
          <div className={bandClass || leftClass}>
            {matching.leftParts.map((part, index) => partButton(part, 'left', index))}
          </div>
        </div>
        <div className="min-w-0">
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">Answer choices</h4>
          <div className={bandClass || rightClass}>
            {matching.rightParts.map((part, index) => partButton(part, 'right', index))}
          </div>
        </div>
      </div>
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-900/50">
      <p className="mb-2 text-sm font-semibold text-slate-800 dark:text-slate-100">Your connections</p>
      {links.length === 0 && <p className="text-sm text-slate-500 dark:text-slate-400">No connections yet.</p>}
      <ul className="space-y-2 text-sm" aria-label="Current connections">
        {links.map((link) => (
          <li key={link.leftId} className="flex items-center justify-between gap-2 rounded-lg bg-white px-3 py-1 dark:bg-slate-800">
            <span className="min-w-0 break-words">{partName(matching.leftParts, link.leftId)} — {partName(matching.rightParts, link.rightId)}</span>
            <button type="button" aria-label={`Remove connection for ${partName(matching.leftParts, link.leftId)}`}
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-600 dark:hover:bg-red-950"
              onClick={() => {
              setLinks((current) => current.filter((item) => item.leftId !== link.leftId));
              setChecked(false);
            }}>
              <X size={17} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      </div>
      <button type="button" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-sky-700 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600" onClick={() => setChecked(true)}>
        <CheckCircle2 size={17} aria-hidden="true" /> Check matches
      </button>
      {checked && (
        <div role="status" className="space-y-3 rounded-xl border border-sky-200 bg-sky-50 p-4 dark:border-sky-900 dark:bg-sky-950/40">
          <p className="font-semibold text-slate-900 dark:text-slate-100">Score: {scoreMatching(matching, links, points)} / {points}</p>
          <ul className="space-y-2">
            {matching.correctLinks.map((link) => (
              <li key={link.leftId} className="rounded-lg bg-white px-3 py-2 text-sm dark:bg-slate-800">
                <span className="font-semibold">{partName(matching.leftParts, link.leftId)}</span>
                <span className="mx-2 text-slate-400" aria-hidden="true"><ArrowRight size={14} className="inline" /></span>
                {links.some((item) => item.leftId === link.leftId && item.rightId === link.rightId)
                  ? `Correct — ${partName(matching.rightParts, link.rightId)}`
                  : `${links.some((item) => item.leftId === link.leftId) ? 'Incorrect' : 'Not answered'} — correct: ${partName(matching.rightParts, link.rightId)}`}
              </li>
            ))}
          </ul>
          <p className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-300"><RotateCcw size={13} aria-hidden="true" /> Change a connection to try again.</p>
        </div>
      )}
    </section>
  );
};
