import React, { useRef } from 'react';
import { X } from 'lucide-react';

export interface ImageViewerProps {
  src: string;
  alt: string;
  className?: string;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({ src, alt, className }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={`View full image: ${alt}`}
        className="block max-w-full cursor-zoom-in rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-600"
        onClick={() => dialogRef.current?.showModal()}
      >
        <img src={src} alt={alt} className={className} />
      </button>
      <dialog
        ref={dialogRef}
        aria-label="Image preview"
        className="w-[min(90vw,64rem)] max-h-[95vh] max-w-[95vw] rounded-xl bg-white p-4 shadow-xl backdrop:bg-black/70"
        onClose={() => triggerRef.current?.focus()}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            dialogRef.current?.close();
          }
        }}
      >
        <div className="flex justify-end pb-2">
          <button
            type="button"
            aria-label="Close image preview"
            className="rounded p-2 text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-600"
            onClick={() => dialogRef.current?.close()}
          >
            <X aria-hidden="true" size={20} />
          </button>
        </div>
        <img src={src} alt={alt} className="h-[80vh] w-full object-contain" />
      </dialog>
    </>
  );
};

ImageViewer.displayName = 'ImageViewer';
