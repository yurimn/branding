import Image from "next/image";

export type SitePreviewData = {
  href: string;
  title: string;
  description: string;
  image: string;
  imagePosition?: string;
};

export function SitePreview({ site }: { site: SitePreviewData }) {
  return (
    <a
      href={site.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${site.title} 사이트 방문 (새 탭)`}
      className="yds-site-preview border-sea-line/60 bg-surface/45 max-xs:grid-cols-1 grid w-full max-w-[640px] grid-cols-[minmax(0,1fr)_180px] overflow-hidden rounded-sm border no-underline"
    >
      <div className="max-xs:p-[16px] grid min-w-0 content-center gap-[8px] p-[20px]">
        <span className="text-ink text-[1rem] font-semibold">{site.title}</span>
        <span className="text-ink-soft text-[0.875rem] leading-relaxed">
          {site.description}
        </span>
        <span className="text-sea-deep mt-[4px] flex items-center gap-[10px] font-mono text-[0.875rem]">
          {new URL(site.href).hostname}
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="currentColor"
            shapeRendering="crispEdges"
          >
            <path d="M4 2h10v10h-2V6h-2V4H4zM8 6h2v2H8zM6 8h2v2H6zM4 10h2v2H4zM2 12h2v2H2z" />
          </svg>
        </span>
      </div>
      <div className="border-sea-line/40 max-xs:order-first max-xs:aspect-[1200/630] max-xs:min-h-0 max-xs:border-b max-xs:border-l-0 relative min-h-[140px] border-l">
        <Image
          src={site.image}
          alt=""
          fill
          sizes="(max-width: 520px) 85vw, 180px"
          className="object-cover"
          style={{ objectPosition: site.imagePosition ?? "center" }}
        />
      </div>
    </a>
  );
}
