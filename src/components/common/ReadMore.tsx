import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface ReadMoreProps {
  /** Short preview content shown initially. */
  preview: React.ReactNode;
  /** Full content revealed after clicking "Read More". */
  children: React.ReactNode;
  /** Label for the collapse button. Defaults to "Read Less". */
  collapsedLabel?: string;
  /** Label for the expand button. Defaults to "Read More". */
  expandedLabel?: string;
}

/**
 * ReadMore / Read Less toggle with smooth expand/collapse animation.
 *
 * Initially renders only `preview`. Clicking the button reveals `children`
 * with a fade-in animation and swaps the button label.
 */
export function ReadMore({
  preview,
  children,
  collapsedLabel = 'Read Less',
  expandedLabel = 'Read More',
}: ReadMoreProps): React.JSX.Element {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="space-y-3">
      {preview}

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="mt-2"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => { setExpanded((prev) => !prev); }}
        aria-expanded={expanded}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent/90 hover:underline transition-colors"
      >
        {expanded ? collapsedLabel : expandedLabel}
        {expanded ? (
          <span className="h-3.5 w-3.5 shrink-0">˄</span>
        ) : (
          <span className="h-3.5 w-3.5 shrink-0">˅</span>
        )}
      </button>
    </div>
  );
}
