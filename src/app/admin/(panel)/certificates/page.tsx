import { db } from "@/lib/db";
import CertificatesManager from "@/components/admin/CertificatesManager";

export const dynamic = "force-dynamic";

export default async function AdminCertificatesPage() {
  const certificates = await db.certificate.findMany({
    orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
  });

  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1>Certificates &amp; Achievements</h1>
          <p className="page-sub">
            Items shown on the public certifications page. Only active records appear publicly.
          </p>
        </div>
      </div>
      <CertificatesManager
        certificates={certificates.map((c) => ({
          id: c.id,
          title: c.title,
          issuer: c.issuer ?? "",
          description: c.description ?? "",
          benefits: c.benefits ?? "",
          industries: c.industries ?? "",
          image: c.image ?? "",
          certificateUrl: c.certificateUrl ?? "",
          issueDate: c.issueDate ? c.issueDate.toISOString().slice(0, 10) : "",
          displayOrder: c.displayOrder,
          isActive: c.isActive,
        }))}
      />
    </>
  );
}
