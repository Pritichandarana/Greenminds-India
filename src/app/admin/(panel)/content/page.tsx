import { getAllSettings, parseTrustStats } from "@/lib/settings";
import ContentBlocksForm from "@/components/admin/ContentBlocksForm";

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
  const settings = await getAllSettings();
  const trustStats = parseTrustStats(settings.trustStats);

  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1>Page Content</h1>
          <p className="page-sub">
            Controlled homepage and section content blocks. Layout and design stay fixed.
          </p>
        </div>
      </div>
      <ContentBlocksForm
        initial={{
          heroHeading: settings.heroHeading ?? "",
          heroSubheading: settings.heroSubheading ?? "",
          heroCtaLabel: settings.heroCtaLabel ?? "",
          heroCtaUrl: settings.heroCtaUrl ?? "",
          certificateSectionHeading: settings.certificateSectionHeading ?? "",
          trustStats: trustStats.length > 0 ? trustStats : [{ label: "", value: "" }],
        }}
      />
    </>
  );
}
