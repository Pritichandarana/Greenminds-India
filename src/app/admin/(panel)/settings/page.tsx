import { getAllSettings } from "@/lib/settings";
import SettingsForm from "@/components/admin/SettingsForm";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getAllSettings();

  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1>Site Settings</h1>
          <p className="page-sub">Global website information, SEO defaults and social links</p>
        </div>
      </div>
      <SettingsForm
        initial={{
          siteName: settings.siteName ?? "",
          contactEmail: settings.contactEmail ?? "",
          contactPhone: settings.contactPhone ?? "",
          address: settings.address ?? "",
          socialInstagram: settings.socialInstagram ?? "",
          socialFacebook: settings.socialFacebook ?? "",
          socialLinkedin: settings.socialLinkedin ?? "",
          socialWhatsapp: settings.socialWhatsapp ?? "",
          seoDefaultTitle: settings.seoDefaultTitle ?? "",
          seoDefaultDescription: settings.seoDefaultDescription ?? "",
          seoDefaultOgImage: settings.seoDefaultOgImage ?? "",
          headerCtaLabel: settings.headerCtaLabel ?? "",
          headerCtaUrl: settings.headerCtaUrl ?? "",
          footerCopyright: settings.footerCopyright ?? "",
        }}
      />
    </>
  );
}
