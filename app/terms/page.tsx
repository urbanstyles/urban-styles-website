import Image from "next/image";
import Link from "next/link";

const sections = [
  {
    title: "1. Acceptance of these Terms",
    content: (
      <>
        <p>
          These Terms of Service govern your access to and use of the Urban
          Styles website, mobile applications, and related services.
        </p>

        <p>
          By creating an account, accessing the platform, or using any Urban
          Styles feature, you agree to these Terms and our Privacy Policy.
        </p>

        <p>
          If you do not agree with these Terms, you should not use Urban Styles.
        </p>
      </>
    ),
  },
  {
    title: "2. About Urban Styles",
    content: (
      <>
        <p>
          Urban Styles is a discovery, connection, communication, and booking
          platform for customers and independent beauty, grooming, and wellness
          professionals.
        </p>

        <p>
          The platform may allow users to browse professional profiles,
          catalogues, styles, portfolios, prices or price ranges, locations,
          availability, ratings, and reviews.
        </p>

        <p>
          Urban Styles does not itself provide beauty, grooming, or wellness
          services.
        </p>
      </>
    ),
  },
  {
    title: "3. Independent professionals",
    content: (
      <>
        <p>
          Professionals using Urban Styles operate independently. They are not
          employees, agents, representatives, partners, or franchisees of Urban
          Styles.
        </p>

        <p>
          Each professional is responsible for their own qualifications,
          licences where required, equipment, hygiene, service quality,
          availability, pricing, taxes, travel arrangements, and conduct.
        </p>

        <p>
          A professional profile appearing on Urban Styles does not mean that
          Urban Styles guarantees every statement, qualification, service, or
          result associated with that professional.
        </p>
      </>
    ),
  },
  {
    title: "4. Account eligibility and registration",
    content: (
      <>
        <p>
          You must provide accurate and current information when creating an
          account.
        </p>

        <p>
          You are responsible for maintaining the confidentiality of your
          password and for activity that occurs through your account.
        </p>

        <p>
          You must notify Urban Styles promptly if you believe your account has
          been accessed without permission.
        </p>

        <p>
          You must meet the minimum legal age required to enter into these
          Terms and use the platform.
        </p>
      </>
    ),
  },
  {
    title: "5. Location and GPS features",
    content: (
      <>
        <p>
          Urban Styles may use location information to help customers find
          suitable professionals nearby and to help professionals define the
          areas they serve.
        </p>

        <p>
          Distances, travel times, map positions, and nearby-search results are
          estimates and may not always be exact.
        </p>

        <p>
          Users should confirm the final appointment location directly before
          travelling or providing a service.
        </p>
      </>
    ),
  },
  {
    title: "6. Services, catalogues, styles, and prices",
    content: (
      <>
        <p>
          Professionals are responsible for keeping their profiles,
          photographs, service descriptions, catalogues, prices, price ranges,
          and availability accurate.
        </p>

        <p>
          A listed price may be fixed, estimated, or subject to discussion,
          depending on the service. Professionals must clearly indicate when a
          final price depends on consultation, style complexity, materials,
          travel distance, service duration, or other relevant factors.
        </p>

        <p>
          Customers and professionals should confirm the final service,
          location, date, time, price, and any additional charges before the
          appointment begins.
        </p>
      </>
    ),
  },
  {
    title: "7. Bookings and negotiations",
    content: (
      <>
        <p>
          Urban Styles may provide tools for enquiries, negotiation,
          availability checks, and booking requests.
        </p>

        <p>
          A booking is not final until the customer and professional have
          agreed to the relevant service details and the professional has
          accepted or confirmed the request.
        </p>

        <p>
          Users must communicate honestly and must not deliberately provide
          false information about availability, location, service requirements,
          or pricing.
        </p>
      </>
    ),
  },
  {
    title: "8. Direct payments",
    content: (
      <>
        <p>
          Urban Styles does not currently collect, receive, hold, process, or
          distribute payment for beauty, grooming, or wellness services.
        </p>

        <p>
          Customers pay professionals directly using a payment method agreed
          between the customer and the professional.
        </p>

        <p>
          Urban Styles is not a party to the direct payment transaction and
          does not guarantee a refund, chargeback, payment reversal, or recovery
          of money paid directly to a professional.
        </p>

        <p>
          Users should verify service details and the identity of the other
          party before sending money.
        </p>
      </>
    ),
  },
  {
    title: "9. Cancellations, lateness, and refunds",
    content: (
      <>
        <p>
          Professionals should clearly disclose any cancellation, lateness,
          rescheduling, travel, or deposit terms before a customer confirms a
          booking.
        </p>

        <p>
          Customers should provide reasonable notice when they need to cancel
          or reschedule an appointment.
        </p>

        <p>
          Because payments are made directly, refund arrangements are normally
          handled between the customer and professional, subject to applicable
          consumer-protection law.
        </p>

        <p>
          Nothing in these Terms removes any consumer right that cannot legally
          be excluded.
        </p>
      </>
    ),
  },
  {
    title: "10. Reviews and ratings",
    content: (
      <>
        <p>
          Reviews and ratings should reflect genuine experiences and must be
          honest, relevant, and respectful.
        </p>

        <p>
          Users must not submit fake reviews, manipulate ratings, threaten
          another user with a negative review, or offer rewards in exchange for
          misleading feedback.
        </p>

        <p>
          Urban Styles may investigate, restrict, edit, hide, or remove reviews
          that appear fraudulent, abusive, irrelevant, unlawful, or contrary to
          platform rules.
        </p>
      </>
    ),
  },
  {
    title: "11. Safety and conduct",
    content: (
      <>
        <p>Users must treat each other respectfully and safely.</p>

        <p>Users must not:</p>

        <ul>
          <li>Harass, threaten, abuse, stalk, or discriminate against others.</li>
          <li>Impersonate another person or misrepresent qualifications.</li>
          <li>Share unlawful, deceptive, or harmful content.</li>
          <li>Use the platform for fraud, theft, or money laundering.</li>
          <li>
            Request or provide services that are unlawful or prohibited by
            Urban Styles.
          </li>
          <li>
            Attempt to gain unauthorised access to accounts, systems, or data.
          </li>
          <li>
            Collect or publish another person&apos;s private information without
            permission.
          </li>
        </ul>

        <p>
          Users should report serious safety concerns to Urban Styles and, where
          appropriate, to the relevant emergency or law-enforcement authority.
        </p>
      </>
    ),
  },
  {
    title: "12. Professional responsibilities",
    content: (
      <>
        <p>Professionals must:</p>

        <ul>
          <li>Provide accurate profile and service information.</li>
          <li>
            Maintain appropriate hygiene, safety, and professional standards.
          </li>
          <li>
            Use suitable products, tools, and equipment for the service.
          </li>
          <li>
            Explain material risks, allergies, limitations, or aftercare where
            relevant.
          </li>
          <li>
            Keep customer information confidential except where disclosure is
            legally required.
          </li>
          <li>
            Obtain any licences, approvals, insurance, or qualifications that
            may be legally required for their services.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "13. Customer responsibilities",
    content: (
      <>
        <p>Customers must:</p>

        <ul>
          <li>Provide accurate service and location information.</li>
          <li>
            Disclose relevant allergies, sensitivities, medical concerns, or
            previous reactions where appropriate.
          </li>
          <li>Attend appointments on time or provide reasonable notice.</li>
          <li>
            Confirm prices and additional charges before the service begins.
          </li>
          <li>
            Treat professionals, their staff, premises, and equipment
            respectfully.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "14. Content and intellectual property",
    content: (
      <>
        <p>
          Users retain ownership of photographs, text, portfolios, reviews, and
          other original content they submit.
        </p>

        <p>
          By submitting content, you grant Urban Styles a non-exclusive,
          worldwide, royalty-free licence to host, display, reproduce, resize,
          format, and distribute that content for operating and promoting the
          platform.
        </p>

        <p>
          You must have the necessary rights and permissions to upload any
          content you submit.
        </p>

        <p>
          The Urban Styles name, logo, design, software, and platform materials
          belong to Urban Styles or its licensors and may not be copied or used
          without permission.
        </p>
      </>
    ),
  },
  {
    title: "15. Reports, disputes, and platform action",
    content: (
      <>
        <p>
          Urban Styles may provide tools for users to report misconduct,
          misleading profiles, unsafe behaviour, fraudulent reviews, or other
          platform concerns.
        </p>

        <p>
          We may request information from users, review platform records, limit
          visibility, remove content, restrict features, suspend accounts, or
          terminate access when reasonably necessary.
        </p>

        <p>
          Urban Styles may assist communication between users, but it is not
          required to decide every private disagreement between a customer and
          professional.
        </p>
      </>
    ),
  },
  {
    title: "16. Account suspension and termination",
    content: (
      <>
        <p>
          You may stop using Urban Styles at any time and may request account
          deletion.
        </p>

        <p>
          Urban Styles may suspend or terminate an account when we reasonably
          believe that a user has violated these Terms, created a safety risk,
          engaged in fraud, misused the platform, or exposed Urban Styles or
          another user to legal harm.
        </p>

        <p>
          Where appropriate and legally permitted, we may provide notice or an
          opportunity to respond.
        </p>
      </>
    ),
  },
  {
    title: "17. Platform availability",
    content: (
      <>
        <p>
          We aim to keep Urban Styles available and reliable, but the platform
          may occasionally be unavailable because of maintenance, technical
          problems, internet interruptions, security events, or circumstances
          outside our control.
        </p>

        <p>
          We may change, improve, remove, or introduce platform features over
          time.
        </p>
      </>
    ),
  },
  {
    title: "18. Disclaimers",
    content: (
      <>
        <p>
          To the extent permitted by law, Urban Styles does not guarantee the
          availability, conduct, qualifications, accuracy, safety, service
          quality, or results of any independent professional.
        </p>

        <p>
          Users are responsible for deciding whether a professional, customer,
          service, location, price, and payment arrangement are suitable for
          them.
        </p>

        <p>
          Nothing in these Terms excludes any responsibility or legal right
          that cannot lawfully be excluded.
        </p>
      </>
    ),
  },
  {
    title: "19. Limitation of liability",
    content: (
      <>
        <p>
          To the extent permitted by applicable law, Urban Styles will not be
          responsible for indirect, incidental, special, or consequential loss
          arising from dealings between customers and independent
          professionals.
        </p>

        <p>
          This limitation does not apply where liability cannot legally be
          excluded or limited.
        </p>
      </>
    ),
  },
  {
    title: "20. Privacy",
    content: (
      <>
        <p>
          Our collection and use of personal information is explained in the
          Urban Styles Privacy Policy.
        </p>

        <p>
          <Link
            href="/privacy"
            className="font-black text-red-600 hover:text-red-700"
          >
            Read the Privacy Policy
          </Link>
        </p>
      </>
    ),
  },
  {
    title: "21. Changes to these Terms",
    content: (
      <>
        <p>
          We may update these Terms when our services, business model,
          technology, or legal obligations change.
        </p>

        <p>
          We will publish the updated Terms and revise the effective date.
          Where appropriate, we may also notify registered users.
        </p>

        <p>
          Continued use of Urban Styles after updated Terms take effect means
          you accept the revised Terms.
        </p>
      </>
    ),
  },
  {
    title: "22. Governing law",
    content: (
      <>
        <p>
          These Terms are governed by the laws of the Federal Republic of
          Nigeria, subject to any mandatory consumer right or other applicable
          law.
        </p>

        <p>
          Users should first try to resolve disputes through reasonable
          communication. Where a dispute cannot be resolved, it may be referred
          to an appropriate court, regulator, or dispute-resolution body.
        </p>
      </>
    ),
  },
  {
    title: "23. Contact",
    content: (
      <>
        <p>Questions about these Terms can be sent to:</p>

        <p>
          <strong>Urban Styles</strong>
          <br />
          Lagos, Nigeria
          <br />
          Email:{" "}
          <a
            href="mailto:hello@urbanstyles.app"
            className="font-black text-red-600 hover:text-red-700"
          >
            hello@urbanstyles.app
          </a>
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#fffafa] text-neutral-950">
      <header className="border-b border-red-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/urban-styles-logo.jpg"
              alt="Urban Styles logo"
              width={48}
              height={48}
              className="h-12 w-12 rounded-2xl shadow-md"
            />

            <div>
              <p className="font-black">Urban Styles</p>
              <p className="text-xs text-neutral-500">
                Beauty, booked better.
              </p>
            </div>
          </Link>

          <Link
            href="/"
            className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-bold transition hover:border-neutral-950"
          >
            Back home
          </Link>
        </div>
      </header>

      <section className="relative overflow-hidden px-5 py-20 sm:px-6 lg:py-28">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-red-200/50 blur-3xl" />
        <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-red-100/70 blur-3xl" />

        <div className="relative mx-auto max-w-4xl">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-red-600">
            Legal
          </p>

          <h1 className="mt-5 text-5xl font-black tracking-[-0.05em] sm:text-6xl">
            Terms of Service
          </h1>

          <p className="mt-6 text-lg leading-8 text-neutral-600">
            These Terms explain the rules for using Urban Styles as a customer
            or independent beauty and grooming professional.
          </p>

          <div className="mt-8 inline-flex rounded-full border border-red-200 bg-white px-4 py-2 text-sm font-bold text-neutral-600 shadow-sm">
            Effective date: 12 July 2026
          </div>

          <div className="mt-14 space-y-6">
            {sections.map((section) => (
              <article
                key={section.title}
                className="rounded-[2rem] border border-red-100 bg-white p-7 shadow-[0_20px_60px_-40px_rgba(0,0,0,0.3)] sm:p-9"
              >
                <h2 className="text-2xl font-black">{section.title}</h2>

                <div className="mt-5 space-y-4 leading-8 text-neutral-600 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
                  {section.content}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-[2rem] bg-neutral-950 p-8 text-white sm:p-10">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-red-400">
              Questions
            </p>

            <h2 className="mt-4 text-3xl font-black">
              Need help understanding these Terms?
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-neutral-400">
              Contact Urban Styles with questions about accounts, bookings,
              professional profiles, reviews, safety, or platform rules.
            </p>

            <a
              href="mailto:hello@urbanstyles.app"
              className="mt-7 inline-flex rounded-full bg-red-600 px-7 py-3.5 font-black transition hover:bg-red-700"
            >
              Contact Urban Styles
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-red-100 bg-white px-5 py-8 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Urban Styles.</p>

          <div className="flex gap-5">
            <Link href="/privacy" className="font-bold text-neutral-950">
              Privacy Policy
            </Link>

            <Link href="/" className="font-bold text-neutral-950">
              Back home
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}