import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — MATANA",
  description:
    "Learn how MATANA collects, uses, and protects personal data on our Employee Experience Platform.",
};

// ─── Reusable section heading ────────────────────────────────────────────────
function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl font-bold text-slate-900 mt-12 mb-4 pb-2 border-b border-slate-100">
      {children}
    </h2>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-base font-semibold text-slate-800 mt-6 mb-2">
      {children}
    </h3>
  );
}

function Paragraph({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-slate-600 text-sm leading-7 mb-4">{children}</p>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 mb-4 ml-1">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600 leading-6">
          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────
export default function PrivacyPolicyPage() {
  const effectiveDate = "1 June 2025";

  return (
    <div className="min-h-screen bg-white">

      {/* ── Minimal top bar ── */}
      <header className="border-b border-slate-200 bg-white sticky top-0 z-40 md:backdrop-blur-md bg-white/95 md:bg-white/90">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/_MATANA%20Employee%20App%20Icon.png"
              alt="MATANA"
              width={28}
              height={28}
              className="rounded-lg"
            />
            <span className="font-bold text-slate-900 text-base tracking-tight">
              MATANA
            </span>
          </Link>
          <Link
            href="/"
            className="text-sm text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-1.5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back to home
          </Link>
        </div>
      </header>

      {/* ── Content ── */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Title block */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 bg-violet-50 border border-violet-200 rounded-full px-3.5 py-1 mb-5">
            <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
            <span className="text-violet-700 text-xs font-semibold uppercase tracking-wide">Legal</span>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-400">
            Effective date: <span className="font-medium text-slate-600">{effectiveDate}</span>
            &ensp;·&ensp;Last updated: <span className="font-medium text-slate-600">{effectiveDate}</span>
          </p>
        </div>

        {/* Intro */}
        <Paragraph>
          MATANA Ltd. (&ldquo;MATANA&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) provides an Employee Experience
          Platform that enables companies (&ldquo;Clients&rdquo;) to manage employee perks, gifts,
          events, clubs, and benefits. This Privacy Policy explains how we collect, use,
          disclose, and protect personal information in connection with our platform, website,
          and related services (collectively, the &ldquo;Services&rdquo;).
        </Paragraph>
        <Paragraph>
          By accessing or using our Services, you agree to the practices described in this
          policy. If you do not agree, please do not use the Services.
        </Paragraph>

        {/* 1 */}
        <SectionHeading>1. Our Role as Controller and Processor</SectionHeading>
        <Paragraph>
          MATANA operates in two distinct data roles depending on context:
        </Paragraph>
        <BulletList items={[
          "Data Processor — when processing personal data of employees (\"End Users\") on behalf of our Clients. In this role, we act solely on our Clients' documented instructions. The Client is the data controller and retains responsibility for the lawfulness of the underlying data processing.",
          "Data Controller — when we collect and use data for our own purposes, such as managing Client accounts, providing customer support, sending service communications, improving the platform, and complying with legal obligations.",
        ]} />
        <Paragraph>
          If you are an employee whose data is processed through the MATANA platform, your
          employer (the Client) is the primary point of contact for data rights related to
          that processing. You may also contact us directly as set out in Section 12.
        </Paragraph>

        {/* 2 */}
        <SectionHeading>2. Information We Collect</SectionHeading>

        <SubHeading>2.1 Client Account Data</SubHeading>
        <Paragraph>
          When a company registers to use MATANA, we collect information necessary to create
          and manage the account, including:
        </Paragraph>
        <BulletList items={[
          "Company name, billing address, and VAT / tax identification number",
          "Admin user names, email addresses, and job titles",
          "Payment and billing details (processed securely via our payment provider — we do not store full card numbers)",
          "Platform configuration, preferences, and settings",
        ]} />

        <SubHeading>2.2 Employee Data (Processed on Behalf of Clients)</SubHeading>
        <Paragraph>
          Clients provide us with employee data required to operate the platform on their
          behalf. This may include:
        </Paragraph>
        <BulletList items={[
          "Full name, work email address, and employee ID",
          "Department, team, location, and role",
          "Budget allocations and wallet balances",
          "Gift and perk redemption history",
          "Event RSVPs and attendance records",
          "Club memberships and participation activity",
          "Profile photo (if uploaded by the employee)",
        ]} />
        <Paragraph>
          We process this data only to the extent necessary to provide the Services, and
          strictly in accordance with our Data Processing Agreement with each Client.
        </Paragraph>

        <SubHeading>2.3 Usage and Technical Data</SubHeading>
        <Paragraph>
          We automatically collect certain technical data when you interact with our platform
          or website:
        </Paragraph>
        <BulletList items={[
          "IP address, browser type, and operating system",
          "Pages visited, features used, and time spent",
          "Device type and mobile OS version (for the employee app)",
          "Error logs, crash reports, and performance metrics",
          "Referring URLs and session identifiers",
        ]} />

        <SubHeading>2.4 Communications</SubHeading>
        <Paragraph>
          If you contact us by email, form, or other means, we collect the content of your
          message and any contact information you provide, in order to respond and maintain
          records of our interactions.
        </Paragraph>

        {/* 3 */}
        <SectionHeading>3. How We Use Information</SectionHeading>
        <Paragraph>
          We use the information we collect for the following purposes:
        </Paragraph>
        <BulletList items={[
          "Providing and operating the Services — delivering platform features, processing transactions, and enabling all functionality",
          "Fulfilling Client contracts — processing employee data strictly according to our agreement with each Client",
          "Account management — creating accounts, managing subscriptions, and processing billing",
          "Customer support — responding to inquiries, troubleshooting issues, and resolving disputes",
          "Platform improvement — analysing aggregated usage data to improve features, fix bugs, and inform product decisions",
          "Security and fraud prevention — monitoring for suspicious activity, enforcing our terms, and protecting users",
          "Legal compliance — meeting obligations under applicable laws, regulations, and accounting standards",
          "Service communications — sending essential notices about the platform, security updates, or changes to our terms",
        ]} />
        <Paragraph>
          We do <strong>not</strong> sell personal data to third parties. We do not use
          employee data provided by Clients for advertising, profiling, or any purpose
          unrelated to providing the Services to that Client.
        </Paragraph>

        {/* 4 */}
        <SectionHeading>4. How We Share Information</SectionHeading>

        <SubHeading>4.1 Sub-processors</SubHeading>
        <Paragraph>
          We engage trusted third-party service providers (&ldquo;sub-processors&rdquo;) to help us
          deliver the Services. These may include providers of:
        </Paragraph>
        <BulletList items={[
          "Cloud hosting and infrastructure",
          "Payment processing",
          "Product analytics and error monitoring",
          "Email and in-app communications",
          "Customer support tooling",
        ]} />
        <Paragraph>
          All sub-processors are bound by data processing agreements and are required to
          implement appropriate technical and organisational safeguards. An up-to-date list
          of sub-processors is available to Clients upon written request.
        </Paragraph>

        <SubHeading>4.2 Within the Client Organisation</SubHeading>
        <Paragraph>
          Client administrators have access to employee data within their account scope as
          configured by the Client. MATANA does not share one Client&apos;s data with any
          other Client.
        </Paragraph>

        <SubHeading>4.3 Legal and Regulatory Disclosures</SubHeading>
        <Paragraph>
          We may disclose personal data if we believe in good faith that disclosure is
          required to: (a) comply with a legal obligation or valid legal process; (b) protect
          the rights, property, or safety of MATANA, our Clients, users, or the public; or
          (c) detect, prevent, or address fraud or security issues.
        </Paragraph>

        <SubHeading>4.4 Business Transfers</SubHeading>
        <Paragraph>
          In the event of a merger, acquisition, reorganisation, or sale of all or
          substantially all of our assets, personal data may be transferred to the relevant
          successor entity. We will provide affected Clients with reasonable notice and the
          opportunity to review any material changes before they take effect.
        </Paragraph>

        {/* 5 */}
        <SectionHeading>5. Data Retention</SectionHeading>
        <Paragraph>
          We retain personal data only for as long as necessary to fulfil the purposes
          described in this policy and to comply with our legal obligations:
        </Paragraph>
        <BulletList items={[
          "Client account and admin data — retained for the duration of the subscription, and for up to 3 years after contract termination for audit and dispute resolution purposes",
          "Employee data (processed on behalf of Clients) — retained for the duration of the Client's active subscription; Clients may request earlier deletion at any time",
          "Usage and technical logs — retained for up to 12 months",
          "Financial and billing records — retained for 7 years in accordance with applicable accounting and tax regulations",
          "Communications — retained for as long as needed to resolve the matter, subject to applicable law",
        ]} />
        <Paragraph>
          When retention periods expire, data is securely deleted or anonymised in
          accordance with our data lifecycle management procedures.
        </Paragraph>

        {/* 6 */}
        <SectionHeading>6. Data Security</SectionHeading>
        <Paragraph>
          We implement industry-standard technical and organisational measures to protect
          personal data against unauthorised access, disclosure, alteration, or destruction,
          including:
        </Paragraph>
        <BulletList items={[
          "Encryption of data in transit using TLS 1.2 or higher",
          "Encryption of data at rest using AES-256 or equivalent",
          "Role-based access controls limiting data access to authorised personnel",
          "Multi-factor authentication for administrative access",
          "Regular security reviews, vulnerability assessments, and penetration testing",
          "Incident response and breach notification procedures",
        ]} />
        <Paragraph>
          Despite these measures, no transmission over the internet or electronic storage
          system is 100% secure. In the event of a personal data breach that poses a risk to
          affected individuals, we will notify the relevant Clients and, where required by
          law, the appropriate supervisory authority, within the timeframes prescribed by
          applicable data protection legislation.
        </Paragraph>

        {/* 7 */}
        <SectionHeading>7. Your Rights</SectionHeading>

        <SubHeading>7.1 Rights of End Users (Employees)</SubHeading>
        <Paragraph>
          Because MATANA processes employee data as a data processor acting on behalf of
          your employer (the Client), your employer is the appropriate first point of contact
          for exercising rights such as access, correction, deletion, or portability with
          respect to data held in the platform on your behalf.
        </Paragraph>
        <Paragraph>
          Where MATANA acts as a data controller in its own right (for example, for platform
          analytics or direct communications), you may exercise your rights by contacting
          us directly at the address in Section 12.
        </Paragraph>

        <SubHeading>7.2 Rights of Client Admins and Contacts</SubHeading>
        <Paragraph>
          If you are a Client contact or admin user located in the European Economic Area,
          United Kingdom, or Israel, you have rights under applicable data protection law,
          including:
        </Paragraph>
        <BulletList items={[
          "Right of access — request a copy of the personal data we hold about you",
          "Right to rectification — request correction of inaccurate or incomplete data",
          "Right to erasure — request deletion of your data in certain circumstances",
          "Right to restriction — request that we limit processing in certain circumstances",
          "Right to data portability — receive your data in a commonly used, machine-readable format",
          "Right to object — object to processing based on our legitimate interests",
          "Right to withdraw consent — where processing is based on consent, withdraw it at any time without affecting prior processing",
        ]} />
        <Paragraph>
          To exercise any of these rights, please contact us at{" "}
          <a href="mailto:privacy@matana-il.com" className="text-violet-600 hover:underline font-medium">
            privacy@matana-il.com
          </a>
          . We will respond within 30 days. We may ask you to verify your identity before
          fulfilling a request.
        </Paragraph>
        <Paragraph>
          You also have the right to lodge a complaint with the relevant data protection
          supervisory authority in your jurisdiction.
        </Paragraph>

        <SubHeading>7.3 California Residents (CCPA / CPRA)</SubHeading>
        <Paragraph>
          California residents have the right to know what personal information is collected
          about them, to request deletion, to opt out of the &ldquo;sale&rdquo; of personal
          information, and to non-discrimination for exercising their rights. MATANA does
          not sell personal information as defined under California law.
        </Paragraph>

        {/* 8 */}
        <SectionHeading>8. Cookies and Tracking Technologies</SectionHeading>
        <Paragraph>
          Our web platform and marketing website use cookies and similar technologies.
          We use:
        </Paragraph>
        <BulletList items={[
          "Strictly necessary cookies — required for login sessions and core platform functionality; cannot be disabled",
          "Analytics cookies — help us understand how the platform is used, using aggregated and anonymised data",
          "Performance cookies — monitor platform speed and reliability to improve user experience",
        ]} />
        <Paragraph>
          We do not use advertising or behavioural tracking cookies. You can manage cookie
          preferences through your browser settings. Disabling strictly necessary cookies
          will affect platform functionality.
        </Paragraph>

        {/* 9 */}
        <SectionHeading>9. International Data Transfers</SectionHeading>
        <Paragraph>
          MATANA is headquartered in Israel. The State of Israel has been recognised by the
          European Commission as providing an adequate level of protection for personal data
          under the GDPR (Commission Decision of 31 January 2011, updated).
        </Paragraph>
        <Paragraph>
          Where we transfer personal data to sub-processors or other recipients in countries
          without an adequacy decision, we ensure appropriate safeguards are in place, such
          as the EU Standard Contractual Clauses (SCCs), the UK International Data Transfer
          Agreement (IDTA), or equivalent mechanisms recognised under applicable law.
        </Paragraph>

        {/* 10 */}
        <SectionHeading>10. Children&apos;s Privacy</SectionHeading>
        <Paragraph>
          The MATANA platform is designed for use in a business (B2B) context and is not
          directed to individuals under the age of 18. We do not knowingly collect personal
          data from minors. If you become aware that a minor has provided us with personal
          data without appropriate consent, please contact us and we will take steps to
          delete such data promptly.
        </Paragraph>

        {/* 11 */}
        <SectionHeading>11. Changes to This Policy</SectionHeading>
        <Paragraph>
          We may update this Privacy Policy from time to time to reflect changes in our
          practices, technology, legal requirements, or other factors. When we make material
          changes, we will:
        </Paragraph>
        <BulletList items={[
          "Post the updated policy on this page with a revised &ldquo;Last Updated&rdquo; date",
          "Notify active Clients by email or via an in-platform notice at least 30 days before the changes take effect",
        ]} />
        <Paragraph>
          Your continued use of the Services after the effective date of an updated policy
          constitutes your acceptance of the revised terms.
        </Paragraph>

        {/* 12 */}
        <SectionHeading>12. Contact Us</SectionHeading>
        <Paragraph>
          If you have any questions, concerns, or requests regarding this Privacy Policy or
          our data practices, please contact us:
        </Paragraph>

        <div className="mt-4 mb-8 bg-slate-50 rounded-2xl border border-slate-200 p-6 text-sm text-slate-700 space-y-2">
          <p className="font-semibold text-slate-900">MATANA Ltd.</p>
          <p>Privacy &amp; Data Protection</p>
          <p>
            Email:{" "}
            <a href="mailto:privacy@matana-il.com" className="text-violet-600 hover:underline font-medium">
              privacy@matana-il.com
            </a>
          </p>
          <p>
            Support:{" "}
            <a href="mailto:support@matana-il.com" className="text-violet-600 hover:underline font-medium">
              support@matana-il.com
            </a>
          </p>
        </div>

        {/* Back to home */}
        <div className="pt-8 border-t border-slate-100">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-700 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back to MATANA
          </Link>
        </div>
      </main>

      {/* ── Minimal footer ── */}
      <footer className="border-t border-slate-100 bg-slate-50 mt-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <span>&copy; {new Date().getFullYear()} MATANA Ltd. All rights reserved.</span>
          <span>The employee experience platform for modern companies.</span>
        </div>
      </footer>
    </div>
  );
}
