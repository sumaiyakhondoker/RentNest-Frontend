import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  CircleHelp,
  ClipboardList,
  CreditCard,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | RentNest",
  description:
    "Answers to common questions about getting started, finding properties, listings, rental requests, payments, and accounts on RentNest.",
};

const categories = [
  {
    id: "getting-started",
    title: "Getting Started",
    icon: CircleHelp,
    questions: [
      {
        question: "What can I do on RentNest?",
        answer:
          "You can browse rental properties and view their details. With a tenant account, you can submit and track rental requests. With a landlord account, you can create and manage listings and review incoming requests.",
        href: "/about",
        linkLabel: "About RentNest",
      },
      {
        question: "Do I need an account to browse properties?",
        answer:
          "No. Property listings and their details are available on the public properties pages. You need to sign in to use account features such as submitting rental requests or managing listings.",
        href: "/properties",
        linkLabel: "Browse properties",
      },
      {
        question: "How do I choose between a tenant and landlord account?",
        answer:
          "Choose Tenant during registration if you are looking for a home. Choose Landlord if you want to list a property. The registration form offers both account types.",
        href: "/auth/register",
        linkLabel: "Create an account",
      },
    ],
  },
  {
    id: "finding-and-renting",
    title: "Finding and Renting Properties",
    icon: Home,
    questions: [
      {
        question: "How can I narrow down property results?",
        answer:
          "On the properties page, you can search and filter by location, category, amenities, and price range. You can also sort the results.",
        href: "/properties",
        linkLabel: "Explore properties",
      },
      {
        question: "What can I see before requesting a rental?",
        answer:
          "Open a property listing to review its details, amenities, and available reviews before deciding whether to request it.",
        href: "/properties",
        linkLabel: "View listings",
      },
      {
        question: "How do I request to rent a property?",
        answer:
          "Sign in with a tenant account, open the property you are interested in, and select Request to rent. Complete the rental request form on the property page.",
        href: "/properties",
        linkLabel: "Find a property",
      },
    ],
  },
  {
    id: "landlord-listings",
    title: "Landlord and Property Listings",
    icon: Building2,
    questions: [
      {
        question: "How do I create a property listing?",
        answer:
          "Sign in with a landlord account, go to Your property listings in the landlord dashboard, and use Create listing to add a property.",
        href: "/dashboard/landlord/properties",
        linkLabel: "My properties",
      },
      {
        question: "Can I update or remove one of my listings?",
        answer:
          "Yes. The landlord property management page provides options to edit and delete your listings and manage their availability.",
        href: "/dashboard/landlord/properties",
        linkLabel: "Manage listings",
      },
      {
        question: "Where do I review interest in my property?",
        answer:
          "The Rental requests page in your landlord dashboard shows pending requests. From there, you can review and approve or reject them.",
        href: "/dashboard/landlord/requests",
        linkLabel: "Landlord requests",
      },
    ],
  },
  {
    id: "rental-requests",
    title: "Rental Requests",
    icon: ClipboardList,
    questions: [
      {
        question: "Where can I track my rental requests?",
        answer:
          "Sign in with your tenant account and open All requests in the tenant dashboard. You can see each request's latest status and open its details.",
        href: "/dashboard/tenant/requests",
        linkLabel: "My rental requests",
      },
      {
        question: "Who reviews a rental request?",
        answer:
          "The landlord can review pending requests for their property and choose to approve or reject each one. Check your tenant dashboard for the resulting status.",
        href: "/dashboard/tenant/requests",
        linkLabel: "Check request status",
      },
      {
        question: "Can I send another request for the same property?",
        answer:
          "If you have already requested a property, RentNest shows the existing request status and a link to your requests instead of another request form for that property.",
        href: "/dashboard/tenant/requests",
        linkLabel: "View my requests",
      },
    ],
  },
  {
    id: "payments-and-account",
    title: "Payments and Account Management",
    icon: CreditCard,
    questions: [
      {
        question: "When can I pay for a rental request?",
        answer:
          "Payment is available after a landlord approves your rental request. Open the approved request in your tenant dashboard and select Pay Now to review the amount and continue to Stripe Checkout.",
        href: "/dashboard/tenant/requests",
        linkLabel: "View my requests",
      },
      {
        question: "Where can I find my payment history?",
        answer:
          "Sign in with your tenant account and open Payment history in the tenant dashboard to review your payments.",
        href: "/dashboard/tenant/payments",
        linkLabel: "Payment history",
      },
      {
        question: "Where can I see my account information?",
        answer:
          "Open My Profile from the account menu or visit your role's profile page in the dashboard to view your personal details and account information.",
        href: "/auth/login",
        linkLabel: "Sign in",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="bg-background">
      <section className="border-b border-border bg-primary/5">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            Help with RentNest
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Frequently asked <span className="text-primary">questions</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            Find clear answers about finding a home, listing a property, rental
            requests, payments, and your account.
          </p>
          <div className="mt-8 flex flex-wrap gap-2" aria-label="FAQ categories">
            {categories.map(({ id, title }) => (
              <a
                key={id}
                href={`#${id}`}
                className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-20 sm:px-6 lg:px-8">
        {categories.map(({ id, title, icon: Icon, questions }) => (
          <section key={id} id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24">
            <div className="mb-7 flex items-center gap-4">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h2 id={`${id}-heading`} className="text-2xl font-bold tracking-tight sm:text-3xl">
                {title}
              </h2>
            </div>
            <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
              {questions.map(({ question, answer, href, linkLabel }) => (
                <details key={question} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left font-semibold transition-colors hover:bg-muted/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:px-7 [&::-webkit-details-marker]:hidden">
                    <span>{question}</span>
                    <ChevronDown
                      className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-5 pb-6 sm:px-7">
                    <p className="max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
                      {answer}
                    </p>
                    <Link
                      href={href}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {linkLabel} <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}

        <section aria-labelledby="more-help" className="rounded-3xl bg-primary px-6 py-10 text-center text-primary-foreground sm:px-10 sm:py-12">
          <h2 id="more-help" className="text-2xl font-bold tracking-tight sm:text-3xl">
            Looking for more guidance?
          </h2>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-primary-foreground/90">
            Find the right RentNest page for property searches, requests,
            listings, and account information.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-7">
            <Link href="/contact">
              Explore help topics <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </section>
      </div>
    </div>
  );
}
