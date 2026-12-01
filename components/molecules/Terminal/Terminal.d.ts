import { default as React } from '../../../../node_modules/react';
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
/**
 * Molecule — Terminal
 *
 * Developer-style dark terminal output viewer with optional copy,
 * collapsible body, and status-tinted text variants.
 */
export declare const Terminal: React.FC<TerminalProps>;
export default Terminal;
