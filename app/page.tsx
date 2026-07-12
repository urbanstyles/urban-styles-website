import Image from "next/image";

const services = [
  {
    name: "Hair styling",
    description:
      "Book braids, wigs, installs, treatments and professional styling.",
    icon: "✦",
    number: "01",
  },
  {
    name: "Barbing",
    description:
      "Find skilled barbers for fresh cuts, grooming and clean finishes.",
    icon: "✂",
    number: "02",
  },
  {
    name: "Nails",
    description:
      "Discover manicure, pedicure, nail extensions and creative nail art.",
    icon: "◇",
    number: "03",
  },
  {
    name: "Makeup",
    description:
      "Book makeup artists for weddings, events, shoots and everyday glam.",
    icon: "◉",
    number: "04",
  },
  {
    name: "Braiding",
    description:
      "Choose knotless braids, cornrows, twists and protective hairstyles.",
    icon: "≈",
    number: "05",
  },
  {
    name: "Wig services",
    description:
      "Book wig installation, customization, revamping and maintenance.",
    icon: "◆",
    number: "06",
  },
  {
    name: "Lashes",
    description:
      "Find professionals for lash extensions, clusters and lash lifts.",
    icon: "⌁",
    number: "07",
  },
  {
    name: "Brows",
    description:
      "Book brow shaping, tinting, waxing and professional grooming.",
    icon: "⌒",
    number: "08",
  },
  {
    name: "Skincare",
    description:
      "Discover facials, skin treatments and personalized skincare sessions.",
    icon: "○",
    number: "09",
  },
  {
    name: "Massage",
    description:
      "Book relaxing, therapeutic and deep-tissue massage appointments.",
    icon: "✧",
    number: "10",
  },
  {
    name: "Hair colouring",
    description:
      "Find experts for colour changes, highlights, bleaching and touch-ups.",
    icon: "◐",
    number: "11",
  },
  {
    name: "Bridal beauty",
    description:
      "Book complete bridal hair, makeup and beauty packages for your day.",
    icon: "♢",
    number: "12",
  },
];

const phoneServices = services.slice(0, 4);

const benefits = [
  "Verified professionals",
  "Simple booking",
  "Clear prices before booking",
];

const steps = [
  {
    number: "01",
    title: "Share your location",
    description:
      "Allow Urban Styles to use your GPS location so you can discover beauty professionals operating near you.",
    icon: "⌖",
  },
  {
    number: "02",
    title: "Choose your professional",
    description:
      "Compare services, prices, ratings, portfolios, distance and available appointment times.",
    icon: "✦",
  },
  {
    number: "03",
    title: "Confirm and book directly",
    description:
      "Choose your preferred time, agree the service details, and pay the professional directly using the method you both accept.",
    icon: "✓",
  },
];

const professionalBenefits = [
  {
    title: "Get discovered nearby",
    description:
      "Appear in GPS-based searches when customers near your service area are ready to book.",
    icon: "⌖",
  },
  {
    title: "Control your availability",
    description:
      "Set working days, appointment times, blocked dates and how far you are willing to travel.",
    icon: "◷",
  },
  {
    title: "Showcase your work",
    description:
      "Build a strong profile with services, prices, photos, experience, ratings and reviews.",
    icon: "▣",
  },
  {
    title: "Manage bookings",
    description:
      "Receive, confirm and track customer appointments from one simple professional dashboard.",
    icon: "✓",
  },
  {
    title: "Agree payment directly",
    description:
      "Set clear prices or price ranges, agree the final amount with each customer, and receive payment directly.",
    icon: "₦",
  },
  {
    title: "Grow your reputation",
    description:
      "Collect verified reviews, build customer trust and attract more repeat bookings.",
    icon: "★",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fffafa] text-neutral-950">
      {/* Hero */}
      <section className="relative min-h-screen">
        <div className="absolute -left-40 top-36 h-[28rem] w-[28rem] rounded-full bg-red-200/50 blur-3xl" />
        <div className="absolute -right-40 top-0 h-[38rem] w-[38rem] rounded-full bg-red-300/30 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-64 w-[48rem] -translate-x-1/2 rounded-full bg-red-100/60 blur-3xl" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ef44440a_1px,transparent_1px),linear-gradient(to_bottom,#ef44440a_1px,transparent_1px)] bg-[size:48px_48px]" />

        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/80 to-transparent" />

        {/* Navigation */}
        <nav className="relative z-30 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-6 lg:px-10">
          <a href="#" className="flex items-center gap-3">
            <Image
              src="/urban-styles-logo.jpg"
              alt="Urban Styles logo"
              width={56}
              height={56}
              priority
              className="h-12 w-12 rounded-2xl object-cover shadow-lg ring-1 ring-red-100 sm:h-14 sm:w-14"
            />

            <div>
              <p className="text-base font-black tracking-tight sm:text-lg">
                Urban Styles
              </p>

              <p className="hidden text-xs text-neutral-500 sm:block">
                Beauty, booked better.
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-8 text-sm font-semibold text-neutral-600 md:flex">
            <a className="transition hover:text-red-600" href="#services">
              Services
            </a>

            <a className="transition hover:text-red-600" href="#how-it-works">
              How it works
            </a>

            <a
              className="transition hover:text-red-600"
              href="#professionals"
            >
              Professionals
            </a>
          </div>

          <a
            href="#professionals"
            className="rounded-full border border-neutral-900 bg-white/70 px-4 py-2.5 text-xs font-bold shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-neutral-950 hover:text-white sm:px-5 sm:py-3 sm:text-sm"
          >
            Join the platform
          </a>
        </nav>

        {/* Hero content */}
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-5 pb-20 pt-10 sm:px-6 lg:min-h-[calc(100vh-100px)] lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:pb-24 lg:pt-6">
          {/* Left */}
          <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white/80 px-4 py-2 text-sm font-bold text-red-600 shadow-sm backdrop-blur">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-600" />
              </span>

              Launching soon in Lagos
            </div>

            <h1 className="max-w-3xl text-5xl font-black leading-[0.93] tracking-[-0.055em] sm:text-6xl lg:text-[5.25rem]">
              Beauty services,

              <span className="mt-2 block text-red-600">
                right at your fingertips.
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-neutral-600 sm:text-xl lg:mx-0 lg:max-w-xl">
              Discover trusted barbers, hairstylists, nail technicians and
              makeup artists near you. Compare profiles, review prices, agree
              the details and book with less stress.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <a
                href="#professionals"
                className="rounded-full bg-red-600 px-8 py-4 text-center font-bold text-white shadow-[0_18px_45px_-15px_rgba(220,38,38,0.75)] transition duration-300 hover:-translate-y-1 hover:bg-red-700"
              >
                Get early access
              </a>

              <a
                href="#professionals"
                className="rounded-full border border-neutral-300 bg-white/90 px-8 py-4 text-center font-bold shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-neutral-900"
              >
                Join as a professional
              </a>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-4 text-sm font-semibold text-neutral-600 lg:justify-start">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-red-100 text-sm font-black text-red-600">
                    ✓
                  </span>

                  {benefit}
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
              <div className="flex -space-x-3">
                {["AO", "TM", "JK", "SN"].map((initials) => (
                  <div
                    key={initials}
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-neutral-950 text-xs font-bold text-white shadow-md"
                  >
                    {initials}
                  </div>
                ))}
              </div>

              <div className="text-center sm:text-left">
                <p className="text-sm font-black text-neutral-900">
                  Built for everyday beauty
                </p>

                <p className="text-sm text-neutral-500">
                  For customers and independent professionals.
                </p>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="relative mx-auto flex w-full max-w-xl items-center justify-center py-8 lg:py-0">
            <div className="absolute h-[30rem] w-[30rem] rounded-full bg-red-600/15 blur-3xl sm:h-[36rem] sm:w-[36rem]" />

            <div className="absolute left-0 top-20 z-20 hidden min-w-48 rounded-3xl border border-white/80 bg-white/90 p-5 shadow-2xl backdrop-blur lg:block xl:-left-16">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
                Nearby
              </p>

              <p className="mt-2 text-xl font-black">24 professionals</p>

              <p className="mt-1 text-xs text-neutral-500">
                Ready to book today
              </p>

              <div className="mt-4 flex -space-x-2">
                {["A", "T", "M"].map((letter) => (
                  <div
                    key={letter}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-red-100 text-xs font-black text-red-600"
                  >
                    {letter}
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute bottom-20 right-0 z-20 hidden rounded-3xl bg-neutral-950 p-5 text-white shadow-2xl sm:block xl:-right-8">
              <p className="text-xs text-neutral-400">Average rating</p>

              <p className="mt-1 text-2xl font-black">
                4.9 <span className="text-red-500">★</span>
              </p>

              <p className="mt-1 text-xs text-neutral-500">
                From verified bookings
              </p>
            </div>

            <div className="absolute -bottom-3 left-12 z-20 hidden rounded-2xl border border-red-100 bg-white px-4 py-3 shadow-xl sm:block">
              <p className="text-xs font-bold text-neutral-400">
                Next available
              </p>

              <p className="mt-1 text-sm font-black text-neutral-900">
                Today, 2:30 PM
              </p>
            </div>

            {/* Phone */}
            <div className="relative z-10 w-[290px] rounded-[3.4rem] border-[10px] border-neutral-950 bg-white p-3 shadow-[0_45px_110px_-25px_rgba(0,0,0,0.5)] sm:w-[320px]">
              <div className="absolute left-1/2 top-4 h-6 w-28 -translate-x-1/2 rounded-full bg-neutral-950" />

              <div className="overflow-hidden rounded-[2.5rem] bg-[#fff7f7] px-5 pb-6 pt-14">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-neutral-500">Good morning</p>

                    <p className="mt-1 text-xl font-black leading-tight">
                      Find your beauty plug
                    </p>
                  </div>

                  <Image
                    src="/urban-styles-logo.jpg"
                    alt="Urban Styles"
                    width={42}
                    height={42}
                    className="h-11 w-11 rounded-xl shadow-md"
                  />
                </div>

                <div className="mt-5 rounded-2xl border border-red-100 bg-white px-4 py-3 text-sm text-neutral-400 shadow-sm">
                  Search services or professionals
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between">
                    <p className="font-black">Popular services</p>

                    <p className="text-xs font-bold text-red-600">See all</p>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {phoneServices.map((service) => (
                      <div
                        key={service.name}
                        className="group rounded-2xl border border-red-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                      >
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-100 font-black text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
                          {service.icon}
                        </div>

                        <p className="mt-3 text-sm font-black">
                          {service.name}
                        </p>

                        <p className="mt-1 text-[10px] leading-4 text-neutral-400">
                          {service.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative mt-5 overflow-hidden rounded-3xl bg-red-600 p-5 text-white shadow-lg">
                  <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full border-[18px] border-white/10" />
                  <div className="absolute -bottom-10 right-8 h-24 w-24 rounded-full bg-white/10 blur-xl" />

                  <div className="relative">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-100">
                      Featured
                    </p>

                    <p className="mt-2 max-w-[12rem] text-lg font-black leading-tight">
                      Look sharp without the wahala.
                    </p>

                    <button
                      type="button"
                      className="mt-4 rounded-full bg-white px-4 py-2 text-xs font-black text-red-600 shadow-sm transition hover:-translate-y-0.5"
                    >
                      Explore now
                    </button>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-around rounded-2xl bg-white px-3 py-3 shadow-sm">
                  <span className="text-lg text-red-600">⌂</span>
                  <span className="text-lg text-neutral-300">◇</span>
                  <span className="text-lg text-neutral-300">♡</span>
                  <span className="text-lg text-neutral-300">○</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 border-t border-red-100/80 bg-white/50 px-6 py-5 text-center text-sm font-bold text-neutral-500 backdrop-blur">
          Easy book. Sharp look. No wahala.
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="relative overflow-hidden bg-neutral-950 px-5 py-24 text-white sm:px-6 lg:px-10 lg:py-32"
      >
        <div className="absolute -right-40 top-10 h-[32rem] w-[32rem] rounded-full bg-red-600/20 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-red-600/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-red-500">
                Services
              </p>

              <h2 className="mt-5 max-w-xl text-4xl font-black leading-tight tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                Everything you need to look and feel your best.
              </h2>
            </div>

            <div className="lg:flex lg:justify-end">
              <p className="max-w-xl text-lg leading-8 text-neutral-400">
                Urban Styles brings trusted beauty professionals together in
                one place, making it easier to discover, compare and book the
                right service.
              </p>
            </div>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((service) => (
              <article
                key={service.name}
                className="group relative min-h-[320px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-red-500/50 hover:bg-white/[0.09]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600 text-2xl font-black text-white shadow-[0_15px_40px_-15px_rgba(220,38,38,0.9)]">
                    {service.icon}
                  </div>

                  <span className="text-sm font-black text-white/20">
                    {service.number}
                  </span>
                </div>

                <div className="mt-20">
                  <h3 className="text-2xl font-black">{service.name}</h3>

                  <p className="mt-4 leading-7 text-neutral-400">
                    {service.description}
                  </p>
                </div>

                <div className="absolute bottom-7 right-7 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-lg transition group-hover:border-red-500 group-hover:bg-red-600">
                  ↗
                </div>

                <div className="absolute -bottom-20 -right-20 h-44 w-44 rounded-full bg-red-600/0 blur-3xl transition duration-300 group-hover:bg-red-600/20" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="relative overflow-hidden bg-[#fffafa] px-5 py-24 sm:px-6 lg:px-10 lg:py-32"
      >
        <div className="absolute -left-48 top-16 h-[30rem] w-[30rem] rounded-full bg-red-200/50 blur-3xl" />
        <div className="absolute -right-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-red-100/70 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-red-600">
              How it works
            </p>

            <h2 className="mt-5 text-4xl font-black leading-tight tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              From your location to your next appointment.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
              Urban Styles uses your location to connect you with suitable
              professionals nearby, then makes booking simple from start to
              finish.
            </p>
          </div>

          <div className="relative mt-16 grid gap-6 lg:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-14 hidden border-t-2 border-dashed border-red-200 lg:block" />

            {steps.map((step) => (
              <article
                key={step.number}
                className="relative rounded-[2rem] border border-red-100 bg-white p-8 shadow-[0_25px_70px_-35px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_35px_80px_-35px_rgba(220,38,38,0.35)]"
              >
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-600 text-2xl font-black text-white shadow-lg">
                  {step.icon}
                </div>

                <p className="mt-10 text-sm font-black uppercase tracking-[0.2em] text-red-600">
                  Step {step.number}
                </p>

                <h3 className="mt-3 text-2xl font-black">{step.title}</h3>

                <p className="mt-4 leading-7 text-neutral-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>

          {/* GPS visual */}
          <div className="mt-16 grid overflow-hidden rounded-[2.5rem] bg-red-600 text-white shadow-[0_35px_100px_-35px_rgba(220,38,38,0.75)] lg:grid-cols-[1fr_0.9fr]">
            <div className="p-8 sm:p-12 lg:p-16">
              <p className="text-sm font-black uppercase tracking-[0.25em] text-red-100">
                Smart location discovery
              </p>

              <h3 className="mt-5 max-w-xl text-3xl font-black leading-tight tracking-[-0.03em] sm:text-4xl">
                Find professionals close to you—not across the whole city.
              </h3>

              <p className="mt-6 max-w-xl text-lg leading-8 text-red-100">
                Customers can search based on their current GPS location or
                enter another area. Professionals can choose the neighbourhoods
                and distances they are available to serve.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "GPS location",
                  "Distance filtering",
                  "Service areas",
                  "Map discovery",
                ].map((feature) => (
                  <span
                    key={feature}
                    className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-bold backdrop-blur"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative min-h-[420px] overflow-hidden bg-[#fff3f3]">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ef44441a_1px,transparent_1px),linear-gradient(to_bottom,#ef44441a_1px,transparent_1px)] bg-[size:38px_38px]" />

              <div className="absolute left-[18%] top-[20%] h-28 w-28 rounded-full border-2 border-red-300/60" />
              <div className="absolute left-[9%] top-[11%] h-48 w-48 rounded-full border border-red-300/40" />
              <div className="absolute left-[2%] top-[4%] h-64 w-64 rounded-full border border-red-300/25" />

              <div className="absolute left-[29%] top-[31%] flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-2xl text-white shadow-xl ring-8 ring-red-600/15">
                ⌖
              </div>

              <div className="absolute right-[14%] top-[16%] rounded-2xl bg-white p-4 text-neutral-950 shadow-xl">
                <p className="text-xs font-bold text-neutral-400">Hairstylist</p>
                <p className="mt-1 font-black">1.2 km away</p>
                <p className="mt-1 text-xs text-red-600">Available today</p>
              </div>

              <div className="absolute bottom-[18%] left-[12%] rounded-2xl bg-neutral-950 p-4 text-white shadow-xl">
                <p className="text-xs text-neutral-400">Barber</p>
                <p className="mt-1 font-black">2.1 km away</p>
                <p className="mt-1 text-xs text-red-400">Rated 4.9 ★</p>
              </div>

              <div className="absolute bottom-[12%] right-[10%] rounded-2xl bg-white p-4 text-neutral-950 shadow-xl">
                <p className="text-xs font-bold text-neutral-400">
                  Nail technician
                </p>
                <p className="mt-1 font-black">3.4 km away</p>
                <p className="mt-1 text-xs text-red-600">Next: 3:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professionals */}
      <section
        id="professionals"
        className="relative overflow-hidden bg-white px-5 py-24 sm:px-6 lg:px-10 lg:py-32"
      >
        <div className="absolute -right-40 top-10 h-[30rem] w-[30rem] rounded-full bg-red-200/50 blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-red-100/60 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-[0.95fr_1.05fr]">
            {/* Professional dashboard visual */}
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -left-10 top-20 h-64 w-64 rounded-full bg-red-600/15 blur-3xl" />

              <div className="relative overflow-hidden rounded-[2.5rem] border border-red-100 bg-neutral-950 p-5 shadow-[0_40px_100px_-35px_rgba(0,0,0,0.55)] sm:p-7">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                      Professional dashboard
                    </p>
                    <p className="mt-2 text-2xl font-black text-white">
                      Welcome back, Ada
                    </p>
                  </div>

                  <Image
                    src="/urban-styles-logo.jpg"
                    alt="Urban Styles"
                    width={52}
                    height={52}
                    className="h-12 w-12 rounded-2xl shadow-lg"
                  />
                </div>

                <div className="mt-7 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl bg-white/[0.08] p-4">
                    <p className="text-xs text-neutral-400">Today</p>
                    <p className="mt-2 text-2xl font-black text-white">6</p>
                    <p className="mt-1 text-xs text-red-400">Bookings</p>
                  </div>

                  <div className="rounded-2xl bg-white/[0.08] p-4">
                    <p className="text-xs text-neutral-400">This week</p>
                    <p className="mt-2 text-2xl font-black text-white">₦84k</p>
                    <p className="mt-1 text-xs text-red-400">
                      Completed booking value
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/[0.08] p-4">
                    <p className="text-xs text-neutral-400">Rating</p>
                    <p className="mt-2 text-2xl font-black text-white">4.9</p>
                    <p className="mt-1 text-xs text-red-400">
                      Verified reviews
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-3xl bg-white p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-black text-neutral-950">
                        Upcoming bookings
                      </p>
                      <p className="mt-1 text-xs text-neutral-500">
                        Tuesday, 16 July
                      </p>
                    </div>

                    <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-600">
                      3 today
                    </span>
                  </div>

                  <div className="mt-5 space-y-3">
                    {[
                      {
                        time: "10:00",
                        name: "Amaka",
                        service: "Wig installation",
                      },
                      {
                        time: "13:30",
                        name: "Teni",
                        service: "Hair styling",
                      },
                      {
                        time: "16:00",
                        name: "Mariam",
                        service: "Braiding",
                      },
                    ].map((booking) => (
                      <div
                        key={`${booking.time}-${booking.name}`}
                        className="flex items-center justify-between rounded-2xl border border-neutral-100 bg-neutral-50 p-4"
                      >
                        <div className="flex items-center gap-4">
                          <div className="rounded-xl bg-red-600 px-3 py-2 text-xs font-black text-white">
                            {booking.time}
                          </div>

                          <div>
                            <p className="text-sm font-black text-neutral-950">
                              {booking.name}
                            </p>
                            <p className="mt-1 text-xs text-neutral-500">
                              {booking.service}
                            </p>
                          </div>
                        </div>

                        <span className="text-red-600">›</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-red-600 p-5 text-white">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-100">
                      Service area
                    </p>
                    <p className="mt-3 text-lg font-black">Lekki + 12 km</p>
                    <p className="mt-2 text-sm text-red-100">
                      GPS visibility is active
                    </p>
                  </div>

                  <div className="rounded-3xl bg-white/[0.08] p-5 text-white">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
                      Direct payment
                    </p>
                    <p className="mt-3 text-lg font-black">Paid to you</p>
                    <p className="mt-2 text-sm text-neutral-400">
                      Customer and professional agree the method
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-8 -right-4 hidden rounded-3xl border border-red-100 bg-white p-5 shadow-2xl sm:block">
                <p className="text-xs font-bold text-neutral-400">
                  Profile visibility
                </p>
                <p className="mt-1 text-xl font-black text-neutral-950">
                  Top 10%
                </p>
                <p className="mt-1 text-xs font-bold text-red-600">
                  In your area
                </p>
              </div>
            </div>

            {/* Professional copy */}
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-red-600">
                For professionals
              </p>

              <h2 className="mt-5 max-w-2xl text-4xl font-black leading-tight tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                Grow your beauty business without losing control.
              </h2>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-neutral-600">
                Urban Styles gives independent professionals the tools to be
                discovered, manage enquiries and bookings, agree prices
                directly and build a trusted reputation with customers nearby.
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {professionalBenefits.map((benefit) => (
                  <article
                    key={benefit.title}
                    className="group rounded-[1.75rem] border border-red-100 bg-[#fffafa] p-6 transition duration-300 hover:-translate-y-1 hover:border-red-300 hover:bg-white hover:shadow-[0_25px_60px_-35px_rgba(220,38,38,0.45)]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-100 text-lg font-black text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
                      {benefit.icon}
                    </div>

                    <h3 className="mt-5 text-lg font-black">
                      {benefit.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-neutral-600">
                      {benefit.description}
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#professionals"
                  className="rounded-full bg-red-600 px-8 py-4 text-center font-black text-white shadow-[0_18px_45px_-15px_rgba(220,38,38,0.75)] transition hover:-translate-y-1 hover:bg-red-700"
                >
                  Join as a professional
                </a>

                <a
                  href="#how-it-works"
                  className="rounded-full border border-neutral-300 bg-white px-8 py-4 text-center font-black transition hover:-translate-y-1 hover:border-neutral-950"
                >
                  See how it works
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Legal links */}
      <section className="border-t border-red-100 bg-neutral-950 px-5 py-12 text-white sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-black">Urban Styles</p>
            <p className="mt-2 text-sm text-neutral-400">
              Easy book. Sharp look. No wahala.
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-sm font-bold">
            <a href="/privacy" className="transition hover:text-red-400">
              Privacy Policy
            </a>

            <a href="/terms" className="transition hover:text-red-400">
              Terms of Service
            </a>

            <a
              href="mailto:hello@urbanstyles.app"
              className="transition hover:text-red-400"
            >
              Contact
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}