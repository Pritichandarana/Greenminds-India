import type { Metadata } from "next";
import { db } from "@/lib/db";
import { getAllSettings } from "@/lib/settings";
import CertificationsClient from "./CertificationsClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Certifications & Compliance | Green Minds India",
  description:
    "ISO, EcoVadis, BRSR, GPCB and ESG certifications supported by Green Minds India — gap analysis, documentation, implementation and verification support.",
};

export default async function CertificationsPage() {
  const [certificates, settings] = await Promise.all([
    db.certificate.findMany({
      where: { isActive: true },
      orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
    }),
    getAllSettings(),
  ]);

  return (
    <CertificationsClient
      sectionHeading={settings.certificateSectionHeading ?? "Verified Certifications We Support"}
      certifications={certificates.map((cert) => ({
        title: cert.title,
        image: cert.image || "/images/cert-esg.png",
        desc: cert.description ?? "",
        benefits: cert.benefits ?? "",
        industries: cert.industries ?? "",
        link: cert.certificateUrl || "/contact",
      }))}
    />
  );
}
