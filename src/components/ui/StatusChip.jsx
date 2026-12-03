import { cn } from "../../lib/cn";
import { TONE_CLASSES } from "../../lib/calc";
import { useApp } from "../../context/AppContext";

export default function StatusChip({ tone, className }) {
  const { t } = useApp();
  if (!tone) return null;
  const classes = TONE_CLASSES[tone] || TONE_CLASSES.neutral;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset",
        classes.chip,
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", classes.dot)} aria-hidden="true" />
      {t(`status.${tone}`)}
    </span>
  );
}
