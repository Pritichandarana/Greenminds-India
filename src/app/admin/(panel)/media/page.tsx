import { Search } from "lucide-react";
import { db } from "@/lib/db";
import MediaManager from "@/components/admin/MediaManager";
import Pagination from "@/components/admin/Pagination";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 24;

export default async function AdminMediaPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const page = Math.max(1, Number.parseInt(params.page ?? "1", 10) || 1);

  const where = q
    ? { OR: [{ fileName: { contains: q } }, { altText: { contains: q } }] }
    : {};

  const [totalItems, assets] = await Promise.all([
    db.mediaAsset.count({ where }),
    db.mediaAsset.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
  ]);
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));

  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1>Media Library</h1>
          <p className="page-sub">Upload and manage images used across the website</p>
        </div>
      </div>

      <form className="adm-filterbar" method="get" role="search">
        <div className="filter-search">
          <Search size={15} aria-hidden />
          <input
            type="search"
            name="q"
            className="adm-input"
            placeholder="Search by file name or alt text..."
            defaultValue={q}
            aria-label="Search media"
          />
        </div>
        <button type="submit" className="adm-btn adm-btn-outline">Search</button>
      </form>

      <MediaManager
        assets={assets.map((a) => ({
          id: a.id,
          fileName: a.fileName,
          url: a.url,
          altText: a.altText ?? "",
          mimeType: a.mimeType,
          sizeBytes: a.sizeBytes,
          width: a.width,
          height: a.height,
          createdAt: a.createdAt.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
        }))}
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        totalItems={totalItems}
        basePath="/admin/media"
        searchParams={{ q }}
      />
    </>
  );
}
