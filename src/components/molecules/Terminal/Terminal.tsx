import React, { useEffect, useState } from 'react';
import {
  Terminal as TerminalIcon,
  Copy,
  Check,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { cn } from '../../../utils/cn';

export type TerminalVariant = 'default' | 'success' | 'error' | 'warning';

export interface TerminalProps {
  /** Text output rendered inside the terminal viewport */
  content?: string | null;
  /** Header title shown in the terminal toolbar */
  title?: React.ReactNode;
  /** Visual variant for output text and border accent */
  variant?: TerminalVariant;
  /** Placeholder text when content is empty */
  emptyText?: string;
  /** Show copy-to-clipboard button when content is non-empty */
  showCopy?: boolean;
  /** Allow collapsing/expanding the terminal body */
  collapsible?: boolean;
  /** Initial expanded state when collapsible is enabled */
  defaultExpanded?: boolean;
  /** Max height Tailwind class for the scrollable output area */
  maxHeightClassName?: string;
  /** Optional custom icon in header */
  icon?: React.ReactNode;
  /** Optional extra content on the right side of header */
  headerRight?: React.ReactNode;
  /** Optional className on the outer container */
  className?: string;
}

const variantContainerClasses: Record<TerminalVariant, string> = {
  default: 'border-slate-800 bg-slate-950',
  success: 'border-emerald-900/70 bg-slate-950',
  error: 'border-rose-900/70 bg-slate-950',
  warning: 'border-amber-900/70 bg-slate-950',
};

const variantTextClasses: Record<TerminalVariant, string> = {
  default: 'text-slate-100',
  success: 'text-emerald-300',
  error: 'text-rose-300',
  warning: 'text-amber-200',
};

/**
 * Molecule — Terminal
 *
 * Developer-style dark terminal output viewer with optional copy,
 * collapsible body, and status-tinted text variants.
 */
export const Terminal: React.FC<TerminalProps> = ({
  content,
  title = 'Output',
  variant = 'default',
  emptyText = 'No output.',
  showCopy = true,
  collapsible = false,
  defaultExpanded = true,
  maxHeightClassName = 'max-h-72',
  icon,
  headerRight,
  className,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setExpanded(defaultExpanded);
  }, [defaultExpanded]);

  const hasContent = Boolean(content && content.length > 0);

  const handleCopy = () => {
    if (!content) return;
    if (typeof navigator !== 'undefined' && navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(content);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const titleNode = (
    <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-200">
      {collapsible &&
        (expanded ? (
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        ) : (
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        ))}
      {icon ?? <TerminalIcon className="w-3.5 h-3.5 text-emerald-400" />}
      <span>{title}</span>
    </span>
  );

  return (
    <div
      className={cn(
        'rounded-lg border overflow-hidden shadow-sm font-mono',
        variantContainerClasses[variant],
        className
      )}
    >
      <div className="flex items-center justify-between px-3 py-2 bg-slate-900/95 border-b border-slate-800">
        <div className="flex items-center gap-3 min-w-0">
          <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>
          {collapsible ? (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="flex items-center gap-2 text-left hover:text-white transition-colors"
            >
              {titleNode}
            </button>
          ) : (
            titleNode
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {headerRight}
          {showCopy && hasContent && (
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-100 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {(!collapsible || expanded) && (
        <pre
          className={cn(
            'p-3.5 text-xs font-mono leading-relaxed overflow-x-auto overflow-y-auto whitespace-pre-wrap break-words selection:bg-sky-500/30',
            maxHeightClassName,
            hasContent ? variantTextClasses[variant] : 'text-slate-500 italic'
          )}
        >
          {hasContent ? content : emptyText}
        </pre>
      )}
    </div>
  );
};

Terminal.displayName = 'Terminal';
export default Terminal;
