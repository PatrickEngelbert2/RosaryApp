import { ignatiusRsv2ceUrl, rsv2ceCopyrightNotice } from "@/content/mystery-readings";

type Rsv2ceCopyrightNoticeProps = {
  className?: string;
  compact?: boolean;
};

export function Rsv2ceCopyrightNotice({
  className = "",
  compact = false,
}: Rsv2ceCopyrightNoticeProps) {
  const [beforeLink, afterLink] = rsv2ceCopyrightNotice.split("Ignatius Edition");

  return (
    <aside
      className={[
        compact
          ? "rounded-md border border-blue-900/10 bg-white px-3 py-2 text-[0.62rem] leading-4 text-slate-700"
          : "rounded-lg border border-blue-900/10 bg-cream-50 p-4 text-sm leading-6 text-slate-700",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={rsv2ceCopyrightNotice}
    >
      {beforeLink}
      <a
        className="interactive-link font-semibold text-blue-900 underline"
        href={ignatiusRsv2ceUrl}
        target="_blank"
        rel="noreferrer"
      >
        Ignatius Edition
      </a>
      {afterLink}
    </aside>
  );
}
