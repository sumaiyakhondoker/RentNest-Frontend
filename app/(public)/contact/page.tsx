import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CircleHelp,
  ClipboardList,
  CreditCard,
  Home,
  Info,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact Us | RentNest",
  description:
    "Find the right RentNest page for general inquiries, rental requests, property listings, and account help.",
};

const helpTopics = [
  {
    icon: Search,
    title: "Finding a property",
    description:
      "Browse available rentals and use search and filters to find a place that fits.",
    href: "/properties",
    linkLabel: "Browse properties",
  },
  {
    icon: ClipboardList,
    title: "Rental request status",
    description:
      "Sign in to see the latest status of requests you have submitted.",
    href: "/dashboard/tenant/requests",
    linkLabel: "View my requests",
  },
  {
    icon: CreditCard,
    title: "Payment history",
    description:
      "Review payments associated with your tenant account.",
    href: "/dashboard/tenant/payments",
    linkLabel: "View payment history",
  },
  {
    icon: Building2,
    title: "Property listings",
    description:
      "Sign in as a landlord to view and manage your property listings.",
    href: "/dashboard/landlord/properties",
    linkLabel: "Manage properties",
  },
];

export default function ContactPage() {
  return (
    <div className="bg-background">
      <section className="relative isolate overflow-hidden bg-primary/10">
        <Image
          src="/rentnest-hero.jpg"
          alt="Modern residential home"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-background/95 via-background/90 to-background/50" />
        <div className="relative mx-auto flex min-h-100 max-w-7xl items-center px-4 py-20 sm:min-h-115 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-6">
            <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              RentNest help and guidance
            </span>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Contact <span className="text-primary">Us</span>
            </h1>
            <p className="max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              Looking for the right next step? Find the RentNest pages for
              property searches, rental requests, payments, and listings.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="general-inquiries" className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-center lg:gap-16 lg:px-8">
          <div className="space-y-5">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              General inquiries
            </p>
            <h2 id="general-inquiries" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Start with the information you need.
            </h2>
            <p className="leading-8 text-muted-foreground">
              Whether you are exploring RentNest or looking for help with an
              existing rental activity, the links on this page point to the
              relevant parts of the site.
            </p>
            <Button asChild variant="outline" size="lg">
              <Link href="/about">
                Learn about RentNest <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="rounded-3xl border border-primary/15 bg-primary/5 p-7 sm:p-9">
            <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Info className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-xl font-semibold tracking-tight">
              Contact details
            </h3>
            <p className="mt-3 leading-7 text-muted-foreground">
              A general inquiry email address or phone number is not published
              in this project. For questions about a property or your account,
              use the relevant RentNest pages below.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="support-guidance" className="border-y border-border bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Where to go
            </p>
            <h2 id="support-guidance" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Guidance for tenants and landlords
            </h2>
            <p className="leading-7 text-muted-foreground">
              Choose the path that matches what you are trying to do. Dashboard
              pages require the appropriate account.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-7 sm:p-9">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Home className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">For tenants</h3>
              <p className="mt-3 leading-7 text-muted-foreground">
                Explore property details before requesting to rent. After you
                submit a request, sign in to check its status and review your
                payment history from your tenant dashboard.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-primary">
                <Link className="inline-flex items-center gap-1 hover:underline" href="/properties">
                  Browse properties <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link className="inline-flex items-center gap-1 hover:underline" href="/dashboard/tenant/requests">
                  My rental requests <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-7 sm:p-9">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Building2 className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">For landlords</h3>
              <p className="mt-3 leading-7 text-muted-foreground">
                Sign in to create or manage property listings. You can also
                review incoming rental requests in your landlord dashboard.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-primary">
                <Link className="inline-flex items-center gap-1 hover:underline" href="/dashboard/landlord/properties">
                  My properties <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link className="inline-flex items-center gap-1 hover:underline" href="/dashboard/landlord/requests">
                  Rental requests <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="help-topics" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Quick answers
            </p>
            <h2 id="help-topics" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Frequently requested help topics
            </h2>
            <p className="leading-7 text-muted-foreground">
              Go directly to the page that can help with your next step.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {helpTopics.map(({ icon: Icon, title, description, href, linkLabel }) => (
              <div key={title} className="flex flex-col rounded-2xl border border-border bg-card p-6">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{description}</p>
                <Link href={href} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                  {linkLabel} <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/40 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <div className="flex items-center gap-2 text-primary">
              <CircleHelp className="size-5" aria-hidden="true" />
              <h2 className="text-xl font-semibold text-foreground">New to RentNest?</h2>
            </div>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Learn how RentNest works or start exploring available homes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <Link href="/about">About RentNest</Link>
            </Button>
            <Button asChild>
              <Link href="/properties">Browse properties</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
