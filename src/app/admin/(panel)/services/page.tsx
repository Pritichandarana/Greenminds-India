import { db } from "@/lib/db";
import ServicesManager from "@/components/admin/ServicesManager";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const services = await db.service.findMany({
    orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
  });

  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1>Services</h1>
          <p className="page-sub">
            Service records used for site content. Slugs map to /services/&lt;slug&gt; pages.
          </p>
        </div>
      </div>
      <ServicesManager
        services={services.map((s) => ({
          id: s.id,
          title: s.title,
          slug: s.slug,
          shortDescription: s.shortDescription ?? "",
          content: s.content ?? "",
          seoTitle: s.seoTitle ?? "",
          seoDescription: s.seoDescription ?? "",
          displayOrder: s.displayOrder,
          isActive: s.isActive,
        }))}
      />
    </>
  );
}
