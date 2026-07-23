import { requireAdminPage } from "@/lib/auth";
import { PasswordForm, ProfileForm } from "@/components/admin/ProfileForms";

export const dynamic = "force-dynamic";

export default async function AdminProfilePage() {
  const admin = await requireAdminPage();

  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1>Profile</h1>
          <p className="page-sub">Your admin account details and password</p>
        </div>
      </div>
      <div className="adm-two-col">
        <div className="adm-card adm-card-pad">
          <h2 className="adm-card-title">Account details</h2>
          <ProfileForm name={admin.name} email={admin.email} />
        </div>
        <div className="adm-card adm-card-pad">
          <h2 className="adm-card-title">Change password</h2>
          <PasswordForm />
          <p className="adm-inline-note" style={{ marginTop: 12 }}>
            Changing your password signs out every active session for this account.
          </p>
        </div>
      </div>
    </>
  );
}
