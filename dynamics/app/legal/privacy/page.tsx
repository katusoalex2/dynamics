import { Metadata } from 'next';
import { Shield, Eye, Lock, UserCheck, Database, Mail } from 'lucide-react';
import PrivacyTOC from './PrivacyTOC';

export const metadata: Metadata = {
  title: 'Luna | Privacy Policy',
  description: 'Learn how Luna Dynamics collects, uses, and safeguards your personal information.',
};

const sections = [
  { id: 'overview',                title: 'Overview',                   icon: Shield },
  { id: 'information-collection',  title: 'Information We Collect',      icon: Database },
  { id: 'how-we-use',              title: 'How We Use Your Information', icon: Eye },
  { id: 'data-sharing',            title: 'Data Sharing & Disclosure',   icon: UserCheck },
  { id: 'data-security',           title: 'Data Security',               icon: Lock },
  { id: 'your-rights',             title: 'Your Rights & Choices',       icon: Shield },
  { id: 'cookies',                 title: 'Cookies & Tracking',          icon: Database },
  { id: 'contact',                 title: 'Contact Us',                  icon: Mail },
];

const SectionHeading = ({
  id,
  icon: Icon,
  title,
}: {
  id: string;
  icon: React.ElementType;
  title: string;
}) => (
  <div id={id} className="flex items-center gap-3 mb-6 scroll-mt-28">
    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[var(--color-brand-blue-pale)] flex items-center justify-center">
      <Icon className="w-5 h-5 text-[var(--color-brand-blue)]" />
    </div>
    <h2 className="text-2xl font-bold text-[var(--color-brand-text)]">{title}</h2>
  </div>
);

export default function PrivacyPolicyPage() {
  const updated = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="bg-[var(--color-brand-bg)] min-h-screen pt-24 pb-20">
      <div className="container-custom">

        {/* ── Page header ── */}
        <div className="text-center mb-14">

          <h1 className="text-h1 text-[var(--color-brand-text)] mb-4">
            Privacy{' '}
            <span className="text-gradient-blue">Policy</span>
          </h1>
          <p className="text-lg text-[var(--color-brand-text-muted)] max-w-2xl mx-auto">
            At Luna Dynamics, we are committed to protecting your privacy and ensuring the
            security of your personal information. This policy explains how we collect, use,
            and safeguard your data.
          </p>
          <p className="mt-4 text-sm text-[var(--color-brand-text-light)]">
            Last updated: {updated}
          </p>
        </div>

        {/* ── Two-column layout ── */}
        <div className="flex gap-10 items-start">

          {/* Sticky sidebar TOC (client island) */}
          <PrivacyTOC sections={sections.map(s => ({ id: s.id, title: s.title }))} />

          {/* ── Main content ── */}
          <main className="flex-1 min-w-0 space-y-14">

            {/* Overview */}
            <section>
              <SectionHeading id="overview" icon={Shield} title="Overview" />
              <p className="text-[var(--color-brand-text-muted)] leading-relaxed mb-6">
                Luna Dynamics (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) operates drone services and maintains this website.
                We respect your privacy and are committed to protecting your personal data.
                This privacy policy informs you about how we look after your personal data when
                you visit our website or use our services.
              </p>
              <div className="bg-[var(--color-brand-blue-pale)] border border-[var(--color-brand-border-light)] rounded-2xl p-6">
                <h3 className="font-semibold text-[var(--color-brand-text)] mb-3">Key Principles</h3>
                <ul className="space-y-2 text-[var(--color-brand-text-muted)]">
                  {[
                    'We only collect data that is necessary for our services.',
                    'We never sell your personal information to third parties.',
                    'You have control over your data and can request its deletion.',
                    'We use industry-standard security measures to protect your information.',
                  ].map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--color-brand-blue)] flex-shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Information We Collect */}
            <section>
              <SectionHeading id="information-collection" icon={Database} title="Information We Collect" />
              <div className="grid gap-5">
                {[
                  {
                    title: 'Personal Information',
                    intro: 'We may collect the following personal information when you interact with our services:',
                    items: [
                      'Email address (for newsletter subscriptions and communications)',
                      'Name and contact information (when you request services)',
                      'Billing information (for paid services)',
                      'Project requirements and specifications',
                    ],
                  },
                  {
                    title: 'Technical Information',
                    intro: 'We automatically collect certain technical information when you use our website:',
                    items: [
                      'IP address and browser information',
                      'Pages visited and time spent on our website',
                      'Referring website and search terms',
                      'Device type and operating system',
                    ],
                  },
                ].map((card) => (
                  <div key={card.title} className="card-base p-6">
                    <h3 className="font-semibold text-[var(--color-brand-text)] mb-2">{card.title}</h3>
                    <p className="text-[var(--color-brand-text-muted)] mb-4 text-sm">{card.intro}</p>
                    <ul className="space-y-2 text-[var(--color-brand-text-muted)] text-sm">
                      {card.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--color-brand-blue)] flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* How We Use Information */}
            <section>
              <SectionHeading id="how-we-use" icon={Eye} title="How We Use Your Information" />
              <p className="text-[var(--color-brand-text-muted)] leading-relaxed mb-5">
                We use your personal information for the following purposes:
              </p>
              <div className="grid gap-3 mb-6">
                {[
                  'Providing and improving our drone delivery services',
                  'Sending newsletters and updates (with your consent)',
                  'Responding to your inquiries and support requests',
                  'Processing payments and managing accounts',
                  'Analyzing website usage to improve user experience',
                  'Complying with legal obligations and regulations',
                ].map((purpose) => (
                  <div
                    key={purpose}
                    className="flex items-center gap-3 px-5 py-3.5 bg-white border border-[var(--color-brand-border)] rounded-xl"
                  >
                    <span className="w-2 h-2 rounded-full bg-[var(--color-brand-blue)] flex-shrink-0" />
                    <span className="text-[var(--color-brand-text-muted)] text-sm">{purpose}</span>
                  </div>
                ))}
              </div>

              {/* Medical note */}
              <div className="bg-[var(--color-brand-blue-pale)] border border-[var(--color-brand-border-light)] rounded-2xl p-6 mb-5">
                <h3 className="font-semibold text-[var(--color-brand-text)] mb-2">Medical-Related Information</h3>
                <p className="text-[var(--color-brand-text-muted)] text-sm">
                  While we do not collect or store sensitive health data, our services may involve the delivery of
                  medical supplies to healthcare providers. Any information related to such services is handled with
                  strict confidentiality and is only used for logistical coordination.
                </p>
              </div>

              {/* Legal basis */}
              <div className="card-base p-6">
                <h3 className="font-semibold text-[var(--color-brand-text)] mb-3">Legal Basis for Processing</h3>
                <p className="text-[var(--color-brand-text-muted)] text-sm mb-4">
                  We process your data based on the following legal grounds:
                </p>
                <ul className="space-y-2 text-[var(--color-brand-text-muted)] text-sm">
                  {[
                    'Your consent (e.g., for newsletters and marketing communications)',
                    'Performance of a contract (e.g., service delivery and customer support)',
                    'Compliance with legal obligations (e.g., regulatory requirements)',
                    'Our legitimate interests (e.g., service improvement and fraud prevention)',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--color-brand-blue)] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Data Sharing */}
            <section>
              <SectionHeading id="data-sharing" icon={UserCheck} title="Data Sharing & Disclosure" />
              <p className="text-[var(--color-brand-text-muted)] leading-relaxed mb-5">
                We do not sell, trade, or rent your personal information to third parties. We may share your
                information only in the following limited circumstances:
              </p>
              <div className="grid gap-4">
                {[
                  {
                    title: 'Service Providers',
                    body: 'We may share data with trusted service providers who help us operate our business, such as payment processors, email service providers, and hosting services.',
                  },
                  {
                    title: 'Legal Requirements',
                    body: 'We may disclose your information if required by law, regulation, or legal process, or to protect our rights, property, or safety.',
                  },
                  {
                    title: 'Business Transfers',
                    body: 'In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of the transaction.',
                  },
                ].map((card) => (
                  <div key={card.title} className="card-base p-6">
                    <h3 className="font-semibold text-[var(--color-brand-text)] mb-2">{card.title}</h3>
                    <p className="text-[var(--color-brand-text-muted)] text-sm">{card.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Data Security */}
            <section>
              <SectionHeading id="data-security" icon={Lock} title="Data Security" />
              <p className="text-[var(--color-brand-text-muted)] leading-relaxed mb-6">
                We implement appropriate technical and organizational measures to protect your personal
                information against unauthorized access, alteration, disclosure, or destruction.
              </p>
              <div className="card-base p-6">
                <h3 className="font-semibold text-[var(--color-brand-text)] mb-5">Security Measures Include</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    'SSL encryption for data transmission',
                    'Secure servers and databases',
                    'Regular security audits',
                    'Access controls and authentication',
                    'Data backup and recovery systems',
                    'Employee training on data protection',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm text-[var(--color-brand-text-muted)]">
                      <span className="w-2 h-2 rounded-full bg-[var(--color-brand-blue)] flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Your Rights */}
            <section>
              <SectionHeading id="your-rights" icon={Shield} title="Your Rights & Choices" />
              <p className="text-[var(--color-brand-text-muted)] leading-relaxed mb-5">
                You have several rights regarding your personal information. You can exercise these rights
                by contacting us at the information provided below.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: 'Access',      body: 'Request a copy of the personal information we hold about you.' },
                  { title: 'Correction',  body: 'Request correction of inaccurate or incomplete information.' },
                  { title: 'Deletion',    body: 'Request deletion of your personal information (subject to legal requirements).' },
                  { title: 'Portability', body: 'Request transfer of your data to another service provider.' },
                  { title: 'Restriction', body: 'Request limitation of how we process your information.' },
                  { title: 'Objection',   body: 'Object to processing of your information for certain purposes.' },
                ].map((right) => (
                  <div key={right.title} className="card-base p-5">
                    <h3 className="font-semibold text-[var(--color-brand-blue)] mb-1.5 text-sm">
                      Right to {right.title}
                    </h3>
                    <p className="text-[var(--color-brand-text-muted)] text-sm">{right.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Cookies */}
            <section>
              <SectionHeading id="cookies" icon={Database} title="Cookies & Tracking" />
              <p className="text-[var(--color-brand-text-muted)] leading-relaxed mb-5">
                We use cookies and similar tracking technologies to enhance your experience on our website
                and to analyze how our website is used.
              </p>
              <div className="card-base p-6 mb-5">
                <h3 className="font-semibold text-[var(--color-brand-text)] mb-4">Types of Cookies We Use</h3>
                <div className="space-y-4">
                  {[
                    { name: 'Essential Cookies',    desc: 'Required for the website to function properly.' },
                    { name: 'Performance Cookies',  desc: 'Help us understand how visitors interact with our website.' },
                    { name: 'Functional Cookies',   desc: 'Remember your preferences and settings.' },
                  ].map((c) => (
                    <div key={c.name}>
                      <p className="font-medium text-[var(--color-brand-text)] text-sm">{c.name}</p>
                      <p className="text-[var(--color-brand-text-light)] text-sm">{c.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-[var(--color-brand-blue-pale)] border border-[var(--color-brand-border-light)] rounded-2xl p-6">
                <h3 className="font-semibold text-[var(--color-brand-text)] mb-2">Managing Cookies</h3>
                <p className="text-[var(--color-brand-text-muted)] text-sm">
                  You can control and delete cookies through your browser settings. However, disabling
                  certain cookies may affect the functionality of our website.
                </p>
              </div>
            </section>

            {/* Contact */}
            <section>
              <SectionHeading id="contact" icon={Mail} title="Contact Us" />
              <p className="text-[var(--color-brand-text-muted)] leading-relaxed mb-5">
                If you have any questions about this privacy policy or our data practices, please contact us
                using the information below. We will respond to your inquiry within 30 days.
              </p>
              <div className="card-base p-6">
                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold text-[var(--color-brand-text)] mb-3">General Inquiries</h3>
                    <div className="space-y-1.5 text-sm text-[var(--color-brand-text-muted)]">
                      <p>Email: <a href="mailto:privacy@luna-drones.com" className="text-[var(--color-brand-blue)] hover:underline">privacy@luna-drones.com</a></p>
                      <p>Phone: +254 (798) 01-4567</p>
                      <p>Response time: Within 30 days</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--color-brand-text)] mb-3">Mailing Address</h3>
                    <div className="space-y-1 text-sm text-[var(--color-brand-text-muted)]">
                      <p>Luna Drone Services</p>
                      <p>Nairobi, Kenya</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Footer note */}
            <div className="pt-8 border-t border-[var(--color-brand-border)] text-center">
              <p className="text-sm text-[var(--color-brand-text-light)]">
                This privacy policy may be updated from time to time. We will notify you of any material
                changes by posting the new policy on this page.
              </p>
            </div>

          </main>
        </div>
      </div>
    </div>
  );
}
