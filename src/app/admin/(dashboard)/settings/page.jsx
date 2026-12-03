import { FiGlobe, FiLock, FiMail, FiShield } from "react-icons/fi";
import { requireAdmin } from "@/lib/session";
import { getSettings } from "@/lib/settings";
import EmailForm from "@/components/admin/settings/EmailForm";
import PasswordForm from "@/components/admin/settings/PasswordForm";
import RevokeSessionsForm from "@/components/admin/settings/RevokeSessionsForm";
import SiteSettingsForm from "@/components/admin/settings/SiteSettingsForm";

export const metadata = {
  title: "Settings — Admin",
};

function Section({ Icon, title, description, children }) {
  return (
    <section className="rounded-3xl border border-line bg-card p-5 sm:p-7">
      <div className="mb-6 flex items-start gap-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
          <Icon size={17} />
        </span>
        <div>
          <h2 className="text-base font-bold text-heading">{title}</h2>
          {description && (
            <p className="mt-0.5 text-xs leading-5 text-paragraph/70">
              {description}
            </p>
          )}
        </div>
      </div>

      {children}
    </section>
  );
}

export default async function SettingsPage() {
  const session = await requireAdmin();
  const settings = await getSettings();

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <div>
        <h1 className="text-3xl font-black tracking-tight text-heading">
          Settings
        </h1>
        <p className="mt-1 text-sm text-paragraph">
          Manage your admin account, security and the public site details.
        </p>
      </div>

      <Section
        Icon={FiMail}
        title="Admin email"
        description="This is the address you use to sign in to the dashboard."
      >
        <EmailForm currentEmail={session.user.email} />
      </Section>

      <Section
        Icon={FiLock}
        title="Password"
        description="Choose a strong password with at least 10 characters."
      >
        <PasswordForm />
      </Section>

      <Section
        Icon={FiShield}
        title="Security"
        description="Control the other browsers and devices that can access the dashboard."
      >
        <RevokeSessionsForm />
      </Section>

      <Section
        Icon={FiGlobe}
        title="Site settings"
        description="Contact details and SEO text used across the public portfolio."
      >
        <SiteSettingsForm settings={settings} />
      </Section>
    </div>
  );
}
