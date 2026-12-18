import {
  AcademicCapIcon,
  BoltIcon,
  ClipboardDocumentCheckIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline"

export const BOOKING_URL = "https://calendar.app.google/R1jBh1jUaLD1e8Qo6"

export const problems = [
  {
    title: "Every spring you train a new team from scratch",
    description:
      "Seasonal staff arrive, someone senior loses a fortnight walking them through the same things, and standards still slip by July.",
  },
  {
    title: "Your inbox runs the business",
    description:
      "Booking questions, availability checks, dietary notes and \"what should I bring?\" emails eat hours that should go on guests.",
  },
  {
    title: "Your tools don't talk to each other",
    description:
      "Bookings in one system, rotas in a spreadsheet, checklists on paper. Every handover is a chance for something to be missed.",
  },
]

export const services = [
  {
    name: "Ops & Onboarding Audit",
    price: "£495",
    priceNote: "fixed, credited against any build",
    description:
      "A half-day (on site around Inverness, or remote) mapping how bookings, enquiries and staff training actually run today. You get a prioritised plan of what to automate first, with costs.",
    icon: ClipboardDocumentCheckIcon,
    featured: true,
  },
  {
    name: "Staff Onboarding Portal",
    price: "from £4,000",
    priceNote: "typically 3–5 weeks",
    description:
      "Role-based training modules, short quizzes, checklists and manager sign-off, built around your procedures. New starters get up to speed on their phone; you see who has done what.",
    icon: AcademicCapIcon,
    featured: false,
  },
  {
    name: "Ops Automation Sprint",
    price: "from £3,000",
    priceNote: "per two-week sprint",
    description:
      "AI-assisted enquiry triage and draft replies, booking ↔ CRM ↔ rota integrations, review-request flows and simple internal dashboards. Each sprint targets one painful workflow.",
    icon: BoltIcon,
    featured: false,
  },
  {
    name: "Season Care Plan",
    price: "from £250/mo",
    priceNote: "cancel any time",
    description:
      "Hosting, monitoring, fixes and small improvements, plus a pre-season refresh of training content so your portal is ready before new staff arrive.",
    icon: WrenchScrewdriverIcon,
    featured: false,
  },
]

export const process = [
  {
    step: "1",
    title: "Audit",
    description: "We map your workflows and agree the one or two changes that will save the most time.",
  },
  {
    step: "2",
    title: "Build",
    description: "Short, fixed-price sprints with a working preview every week. No big-bang launches.",
  },
  {
    step: "3",
    title: "Train & hand over",
    description: "Your team gets a walkthrough and written guides. Training people is the part I know best.",
  },
  {
    step: "4",
    title: "Support",
    description: "Optional care plan so everything keeps working, season after season.",
  },
]

export const faqs = [
  {
    question: "Who do you work with?",
    answer:
      "Tourism and hospitality businesses in the Highlands and across Scotland: tour and activity operators, hotels and B&B groups, holiday-let managers, visitor attractions and restaurants. Typically teams of 5–100 people with a seasonal intake of staff.",
  },
  {
    question: "Why start with an audit?",
    answer:
      "Because the expensive mistake is automating the wrong thing. The audit is fixed at £495, you keep the plan whether or not we work together, and the fee is credited against any build that follows.",
  },
  {
    question: "Do I need to replace my booking system?",
    answer:
      "Usually not. Most of the work is connecting the tools you already use and filling the gaps between them, rather than ripping them out.",
  },
  {
    question: "How does the AI enquiry handling work?",
    answer:
      "Incoming emails and form messages are sorted by type and a draft reply is prepared from your own policies, prices and FAQs. A person on your team reviews and sends it. Nothing goes to a guest without your approval unless you decide otherwise.",
  },
  {
    question: "When should we start?",
    answer:
      "Ideally in the quieter months, so the onboarding portal and automations are tested before your new staff arrive in spring.",
  },
  {
    question: "Do you still build websites?",
    answer:
      "Yes, but as part of a wider project rather than on their own. A website rebuild starts from £1,500 alongside an onboarding or automation project.",
  },
]
