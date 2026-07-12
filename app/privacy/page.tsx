import Image from "next/image";
import Link from "next/link";

const sections = [
  {
    title: "1. About this Privacy Policy",
    content: (
      <>
        <p>
          This Privacy Policy explains how Urban Styles collects, uses, stores,
          and protects personal information when you use our website, mobile
          applications, and related services.
        </p>
        <p>
          Urban Styles is a discovery, connection, and booking platform for
          customers and independent beauty and grooming professionals.
        </p>
      </>
    ),
  },
  {
    title: "2. Information we may collect",
    content: (
      <>
        <p>Depending on how you use Urban Styles, we may collect:</p>

        <ul>
          <li>
            Account details such as your name, email address, telephone number,
            password, and account type.
          </li>
          <li>
            Profile information, photographs, biography, experience, business
            name, portfolio, service catalogue, prices, availability, and
            service areas.
          </li>
          <li>
            Location information, including an approximate or precise GPS
            location when you grant permission.
          </li>
          <li>
            Booking information, including requested services, dates, times,
            locations, booking status, and messages connected to a booking.
          </li>
          <li>
            Reviews, ratings, feedback, reports, complaints, and other content
            you submit.
          </li>
          <li>
            Technical information such as device type, operating system,
            browser, IP address, app activity, crash reports, and diagnostic
            information.
          </li>
          <li>
            Communications between you, Urban Styles, customers, or
            professionals when communication takes place through the platform.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "3. Location and GPS information",
    content: (
      <>
        <p>
          Urban Styles may use your device location to show nearby beauty and
          grooming professionals, calculate approximate distance, improve
          search results, and support service-area matching.
        </p>

        <p>
          Customers may also search another location manually. Professionals
          may define the neighbourhoods, locations, or travel distances they
          are willing to serve.
        </p>

        <p>
          Location access is optional. You can deny or withdraw location
          permission through your device settings, although some nearby-search
          features may then be unavailable.
        </p>
      </>
    ),
  },
  {
    title: "4. How we use information",
    content: (
      <>
        <p>We may use personal information to:</p>

        <ul>
          <li>Create and manage user accounts.</li>
          <li>Display professional profiles and service catalogues.</li>
          <li>Connect customers with suitable nearby professionals.</li>
          <li>Support enquiries, negotiations, and booking requests.</li>
          <li>Display prices, portfolios, ratings, and reviews.</li>
          <li>Send booking, account, safety, and service notifications.</li>
          <li>Prevent fraud, impersonation, harassment, and platform misuse.</li>
          <li>Investigate reports, disputes, and safety concerns.</li>
          <li>Improve platform performance, reliability, and accessibility.</li>
          <li>Comply with applicable legal and regulatory requirements.</li>
        </ul>
      </>
    ),
  },
  {
    title: "5. Payments between customers and professionals",
    content: (
      <>
        <p>
          Urban Styles does not currently collect, receive, hold, process, or
          distribute payment for beauty or grooming services.
        </p>

        <p>
          Customers pay professionals directly using a payment method agreed
          between the customer and the professional. Urban Styles is not a
          party to that payment transaction.
        </p>

        <p>
          Users should confirm the service, price, location, timing, and payment
          terms before making a payment. Users should not send money when they
          are uncertain about the identity or reliability of the other party.
        </p>
      </>
    ),
  },
  {
    title: "6. Professional profiles and public information",
    content: (
      <>
        <p>
          Information placed on a professional profile may be visible to other
          users. This may include a professional name, profile photograph,
          portfolio, services, prices or price ranges, availability, service
          area, experience, ratings, and reviews.
        </p>

        <p>
          Professionals should not publish sensitive personal information that
          is unnecessary for customers to make a booking decision.
        </p>
      </>
    ),
  },
  {
    title: "7. Reviews and ratings",
    content: (
      <>
        <p>
          Customers may be allowed to submit ratings, reviews, photographs, and
          feedback following an interaction or booking.
        </p>

        <p>
          Reviews must be honest and must not contain threats, harassment,
          discrimination, unlawful content, or another person&apos;s private
          information. Urban Styles may investigate, restrict, or remove content
          that violates platform rules.
        </p>
      </>
    ),
  },
  {
    title: "8. How information may be shared",
    content: (
      <>
        <p>We may share information:</p>

        <ul>
          <li>
            Between customers and professionals when needed to support an
            enquiry, connection, or booking.
          </li>
          <li>
            With technology providers that help us provide hosting, databases,
            maps, location services, authentication, notifications, analytics,
            customer support, or security.
          </li>
          <li>
            When required by law, court order, legal process, or a lawful
            request from a competent authority.
          </li>
          <li>
            When reasonably necessary to protect users, investigate fraud,
            respond to safety concerns, or enforce our rules.
          </li>
          <li>
            During a business restructuring, merger, acquisition, financing, or
            sale, subject to appropriate safeguards.
          </li>
        </ul>

        <p>Urban Styles does not sell users&apos; personal information.</p>
      </>
    ),
  },
  {
    title: "9. Data storage and security",
    content: (
      <>
        <p>
          We use reasonable technical and organisational measures designed to
          protect personal information from unauthorised access, loss, misuse,
          alteration, or disclosure.
        </p>

        <p>
          No online service can guarantee absolute security. Users are
          responsible for protecting their passwords, devices, and account
          access.
        </p>
      </>
    ),
  },
  {
    title: "10. Data retention",
    content: (
      <>
        <p>
          We retain personal information only for as long as reasonably needed
          to provide the platform, maintain records, resolve disputes, prevent
          fraud, enforce agreements, and meet legal obligations.
        </p>

        <p>
          Retention periods may differ depending on the type of information and
          the reason it was collected.
        </p>
      </>
    ),
  },
  {
    title: "11. Your choices and rights",
    content: (
      <>
        <p>Subject to applicable law, you may request to:</p>

        <ul>
          <li>Access personal information associated with your account.</li>
          <li>Correct inaccurate or incomplete information.</li>
          <li>Delete your account and eligible personal information.</li>
          <li>Withdraw consent where processing is based on consent.</li>
          <li>Object to or restrict certain processing activities.</li>
          <li>Receive information about how your data is handled.</li>
          <li>Complain to the appropriate data-protection authority.</li>
        </ul>

        <p>
          Some information may need to be retained where required for legal,
          security, fraud-prevention, or dispute-resolution purposes.
        </p>
      </>
    ),
  },
  {
    title: "12. Account deletion",
    content: (
      <>
        <p>
          Users will be able to request account deletion through the app or by
          contacting Urban Styles.
        </p>

        <p>
          When an account is deleted, we will delete or anonymise eligible
          information unless retention is reasonably necessary for legal,
          safety, fraud-prevention, or dispute-resolution purposes.
        </p>
      </>
    ),
  },
  {
    title: "13. Children",
    content: (
      <>
        <p>
          Urban Styles is not intended for children under the minimum age
          permitted by applicable law. We do not knowingly collect personal
          information from children who are not legally permitted to use the
          platform.
        </p>
      </>
    ),
  },
  {
    title: "14. Third-party services",
    content: (
      <>
        <p>
          Urban Styles may use third-party services for maps, GPS, hosting,
          authentication, communications, analytics, and other platform
          functions.
        </p>

        <p>
          Those services may process information according to their own privacy
          policies and contractual obligations.
        </p>
      </>
    ),
  },
  {
    title: "15. Changes to this policy",
    content: (
      <>
        <p>
          We may update this Privacy Policy when our services, technology, or
          legal obligations change.
        </p>

        <p>
          We will publish the updated version on this page and revise the
          effective date. Where appropriate, we may also notify users through
          the website, app, or email.
        </p>
      </>
    ),
  },
  {
    title: "16. Contact us",
    content: (
      <>
        <p>
          Questions, privacy requests, and account-deletion requests can be
          sent to:
        </p>

        <p>
          <strong>Urban Styles</strong>
          <br />
          Lagos, Nigeria
          <br />
          Email:{" "}
          <a
            href="mailto:hello@urbanstyles.app"
            className="font-bold text-red-600 hover:text-red-700"
          >
            hello@urbanstyles.app
          </a>
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>

          <p className="mt-6 text-lg leading-8 text-neutral-600">
            This policy explains how Urban Styles handles personal information
            across our website, apps, booking tools, and professional
            marketplace.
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
              Privacy questions
            </p>

            <h2 className="mt-4 text-3xl font-black">
              Need help with your information?
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-neutral-400">
              Contact Urban Styles to ask a privacy question, update your
              information, or request account deletion.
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

          <Link href="/" className="font-bold text-neutral-950">
            Easy book. Sharp look. No wahala.
          </Link>
        </div>
      </footer>
    </main>
  );
}