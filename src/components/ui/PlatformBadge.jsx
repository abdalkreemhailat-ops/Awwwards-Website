import { FaFacebookF, FaInstagram, FaGoogle } from "react-icons/fa";
import { cn } from "../../lib/cn";
import { useApp } from "../../context/AppContext";

const PLATFORM_META = {
  facebook: {
    icon: FaFacebookF,
    chip: "bg-[#1877F2]/10 text-[#1877F2]",
    solid: "bg-[#1877F2] text-white",
  },
  instagram: {
    icon: FaInstagram,
    chip: "bg-pink-50 text-pink-600",
    solid: "bg-gradient-to-br from-amber-400 via-pink-500 to-purple-600 text-white",
  },
  google: {
    icon: FaGoogle,
    chip: "bg-emerald-50 text-emerald-600",
    solid: "bg-emerald-600 text-white",
  },
};

export function platformMeta(platform) {
  return PLATFORM_META[platform] || PLATFORM_META.facebook;
}

export default function PlatformBadge({ platform, variant = "chip", className }) {
  const { t } = useApp();
  const meta = platformMeta(platform);
  const Icon = meta.icon;

  if (variant === "icon") {
    return (
      <span
        className={cn(
          "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
          meta.solid,
          className
        )}
        title={t(`platform.${platform}`)}
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold",
        meta.chip,
        className
      )}
    >
      <Icon className="h-3 w-3" aria-hidden="true" />
      {t(`platform.${platform}`)}
    </span>
  );
}
