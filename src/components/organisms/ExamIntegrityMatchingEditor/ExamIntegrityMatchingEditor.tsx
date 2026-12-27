import React, { useRef, useState } from 'react';
import { ImagePlus, Plus, Trash2, X } from 'lucide-react';
import type { MatchingPart, MatchingQuestion } from '../../../types/examIntegrity';

export interface ExamIntegrityMatchingEditorProps {
  value?: MatchingQuestion | null;
  onChange: (value: MatchingQuestion) => void;
}

const emptyMatching: MatchingQuestion = { leftParts: [], rightParts: [], correctLinks: [] };
const inputClass = 'mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100';

export const validateMatchingQuestion = (matching?: MatchingQuestion | null): string | null => {
  if (!matching?.leftParts.length || !matching.rightParts.length) {
    return 'Add at least one part on each side.';
  }
  const parts = [...matching.leftParts, ...matching.rightParts];
  if (parts.some((part) => !part.text.trim() && !part.imageData)) {
    return 'Each part needs text or an image.';
  }
  const rightIds = new Set(matching.rightParts.map((part) => part.id));
  if (matching.leftParts.some((part) =>
    !matching.correctLinks.some((link) => link.leftId === part.id && rightIds.has(link.rightId)))) {
    return 'Choose a correct target for each left part.';
  }
  return null;
};

export const ExamIntegrityMatchingEditor: React.FC<ExamIntegrityMatchingEditorProps> = ({
  value,
  onChange,
}) => {
  const [uploadError, setUploadError] = useState('');
  const matching = value ?? emptyMatching;
  const matchedCount = matching.leftParts.filter((part) =>
    matching.correctLinks.some((link) =>
      link.leftId === part.id && matching.rightParts.some((target) => target.id === link.rightId))).length;
  const currentMatching = useRef(matching);
  const pendingUploads = useRef(new Map<string, FileReader>());
  currentMatching.current = matching;

  const addPart = (side: 'leftParts' | 'rightParts') => {
    const ids = new Set([...matching.leftParts, ...matching.rightParts].map((part) => part.id));
    let index = 1;
    while (ids.has(`${side}-${index}`)) index += 1;
    onChange({
      ...matching,
      [side]: [...matching[side], { id: `${side}-${index}`, text: '' }],
    });
  };

  const updatePart = (side: 'leftParts' | 'rightParts', part: MatchingPart) => {
    onChange({
      ...matching,
      [side]: matching[side].map((item) => item.id === part.id ? part : item),
    });
  };

  const removePart = (side: 'leftParts' | 'rightParts', id: string) => {
    pendingUploads.current.delete(`${side}:${id}`);
    onChange({
      ...matching,
      [side]: matching[side].filter((part) => part.id !== id),
      correctLinks: matching.correctLinks.filter((link) =>
        side === 'leftParts' ? link.leftId !== id : link.rightId !== id),
    });
  };

  const upload = (side: 'leftParts' | 'rightParts', part: MatchingPart, file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    const key = `${side}:${part.id}`;
    pendingUploads.current.set(key, reader);
    reader.onload = () => {
      if (pendingUploads.current.get(key) !== reader) return;
      pendingUploads.current.delete(key);
      if (typeof reader.result !== 'string') {
        setUploadError('Could not read the image.');
        return;
      }
      const latest = currentMatching.current;
      const currentPart = latest[side].find((item) => item.id === part.id);
      if (!currentPart) {
        setUploadError('The part was removed before the image finished loading.');
        return;
      }
      const imageData = reader.result;
      setUploadError('');
      const updated = {
        ...latest,
        [side]: latest[side].map((item) =>
          item.id === part.id ? { ...currentPart, imageData } : item),
      };
      currentMatching.current = updated;
      onChange(updated);
    };
    reader.onerror = () => {
      if (pendingUploads.current.get(key) !== reader) return;
      pendingUploads.current.delete(key);
      setUploadError('Could not read the image.');
    };
    reader.readAsDataURL(file);
  };

  const renderParts = (side: 'leftParts' | 'rightParts', label: string) => (
    <div className="min-w-0 space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-900/50 sm:p-4">
      <div>
        <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          {side === 'leftParts' ? '1. Prompts' : '2. Answer choices'}
        </h4>
        <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
          {side === 'leftParts' ? 'Add items that need a match.' : 'Add choices that prompts can match to.'}
        </p>
      </div>
      {matching[side].length === 0 && (
        <p className="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-5 text-center text-sm text-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-400">
          {side === 'leftParts' ? 'No prompts yet. Add one to get started.' : 'No answer choices yet. Add one to continue.'}
        </p>
      )}
      {matching[side].map((part, index) => (
        <div key={part.id} className="space-y-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-100 text-xs text-sky-700 dark:bg-sky-950 dark:text-sky-300">{index + 1}</span>
              {side === 'leftParts' ? 'Prompt' : 'Choice'} {index + 1}
            </span>
            <button type="button" aria-label={`Remove ${label.toLowerCase()} part ${index + 1}`}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-600 dark:hover:bg-red-950"
              onClick={() => removePart(side, part.id)}>
              <Trash2 size={17} aria-hidden="true" />
            </button>
          </div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">
            <span className="sr-only">{label} part {index + 1} text</span>
            Text
            <input
              aria-label={`${label} part ${index + 1} text`}
              className={inputClass}
              placeholder={side === 'leftParts' ? 'Enter a prompt' : 'Enter an answer choice'}
              value={part.text}
              onChange={(event) => updatePart(side, { ...part, text: event.target.value })}
            />
          </label>
          <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-within:outline focus-within:outline-2 focus-within:outline-sky-600 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700">
            <ImagePlus size={16} aria-hidden="true" />
            {part.imageData ? 'Replace image' : 'Add image'}
            <input
              aria-label={`${label} part ${index + 1} image`}
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => upload(side, part, event.target.files?.[0])}
            />
          </label>
          {part.imageData && (
            <div className="flex items-start gap-3 rounded-lg bg-slate-50 p-2 dark:bg-slate-900">
              <img src={part.imageData} alt={`${label} part ${index + 1}`} className="max-h-32 max-w-full rounded object-contain" />
              <button type="button" onClick={() => {
                pendingUploads.current.delete(`${side}:${part.id}`);
                updatePart(side, { ...part, imageData: null });
              }} aria-label={`Remove image from ${label.toLowerCase()} part ${index + 1}`}
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-600 dark:text-slate-300 dark:hover:bg-slate-700">
                <X size={17} aria-hidden="true" />
              </button>
            </div>
          )}
          {side === 'leftParts' && (
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">
              Correct choice
              <select
                aria-label={`Correct choice for prompt ${index + 1}`}
                className={inputClass}
                value={matching.correctLinks.find((link) => link.leftId === part.id)?.rightId ?? ''}
                onChange={(event) => {
                  const correctLinks = matching.correctLinks.filter((link) => link.leftId !== part.id);
                  if (event.target.value) correctLinks.push({ leftId: part.id, rightId: event.target.value });
                  onChange({ ...matching, correctLinks });
                }}
              >
                <option value="">Select a correct choice</option>
                {matching.rightParts.map((target, targetIndex) => (
                  <option key={target.id} value={target.id}>
                    {target.text || `Right part ${targetIndex + 1}`}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      ))}
      <button type="button" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-sky-400 px-3 py-2 text-sm font-semibold text-sky-700 hover:bg-sky-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-600 dark:border-sky-700 dark:text-sky-300 dark:hover:bg-sky-950" onClick={() => addPart(side)}>
        <Plus size={16} aria-hidden="true" /> {side === 'leftParts' ? 'Add prompt' : 'Add choice'}
      </button>
    </div>
  );

  return (
    <section className="mb-4 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">Build your matching question</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Add prompts and choices, then choose a correct answer for each prompt. Choices can be reused.</p>
        </div>
        <span aria-live="polite" className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950 dark:text-sky-300">
          {matchedCount} of {matching.leftParts.length} prompts matched
        </span>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {renderParts('leftParts', 'Left')}
        {renderParts('rightParts', 'Right')}
      </div>
      {uploadError && <p role="alert" className="text-sm text-red-600">{uploadError}</p>}
    </section>
  );
};
