import Link from "next/link";

interface PaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  basePath: string;
  searchParams: Record<string, string | undefined>;
}

function pageHref(
  basePath: string,
  searchParams: Record<string, string | undefined>,
  page: number
): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams)) {
    if (value && key !== "page") params.set(key, value);
  }
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export default function Pagination({
  page,
  totalPages,
  totalItems,
  basePath,
  searchParams,
}: PaginationProps) {
  if (totalPages <= 1) {
    return (
      <div className="adm-pagination">
        <span>{totalItems} {totalItems === 1 ? "record" : "records"}</span>
      </div>
    );
  }

  const windowStart = Math.max(1, Math.min(page - 2, totalPages - 4));
  const pages = Array.from(
    { length: Math.min(5, totalPages) },
    (_, i) => windowStart + i
  ).filter((p) => p <= totalPages);

  return (
    <nav className="adm-pagination" aria-label="Pagination">
      <span>
        Page {page} of {totalPages} · {totalItems} records
      </span>
      <div className="page-links">
        <Link
          className={`adm-page-link ${page <= 1 ? "disabled" : ""}`}
          href={pageHref(basePath, searchParams, page - 1)}
          aria-disabled={page <= 1}
        >
          Prev
        </Link>
        {pages.map((p) => (
          <Link
            key={p}
            className={`adm-page-link ${p === page ? "active" : ""}`}
            href={pageHref(basePath, searchParams, p)}
            aria-current={p === page ? "page" : undefined}
          >
            {p}
          </Link>
        ))}
        <Link
          className={`adm-page-link ${page >= totalPages ? "disabled" : ""}`}
          href={pageHref(basePath, searchParams, page + 1)}
          aria-disabled={page >= totalPages}
        >
          Next
        </Link>
      </div>
    </nav>
  );
}
