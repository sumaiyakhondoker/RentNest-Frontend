import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  HeartHandshake,
  Home,
  Search,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us | RentNest",
  description:
    "Get to know RentNest, our mission, and how we make renting easier for tenants and landlords.",
};

const tenantBenefits = [
  {
    icon: Search,
    title: "Explore with ease",
    description:
      "Browse rental homes and narrow your search to places that suit your needs and budget.",
  },
  {
    icon: Home,
    title: "Find the right fit",
    description:
      "See property details in one place so you can make a more informed choice.",
  },
  {
    icon: CheckCircle2,
    title: "Take the next step",
    description:
      "Request to rent a property when you find a place that feels like home.",
  },
];

const landlordBenefits = [
  {
    icon: Building2,
    title: "Showcase your property",
    description:
      "Create a listing that helps prospective tenants understand what your property offers.",
  },
  {
    icon: Search,
    title: "Reach active renters",
    description:
      "Make your property discoverable to people already searching for a rental home.",
  },
  {
    icon: HeartHandshake,
    title: "Manage interest clearly",
    description:
      "Review rental requests and keep the next steps organized in one place.",
  },
];

const reasons = [
  {
    icon: Search,
    title: "A simpler search",
    description:
      "Useful property information and search tools help you spend less time looking and more time deciding.",
  },
  {
    icon: ShieldCheck,
    title: "Clarity at every step",
    description:
      "Clear listings and a straightforward request process make it easier to move forward with confidence.",
  },
  {
    icon: HeartHandshake,
    title: "Built for both sides",
    description:
      "RentNest brings tenants and landlords into one practical space to discover and share rental homes.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-background">
      <section className="relative isolate overflow-hidden bg-primary/10">
        <Image
          src="/rentnest-hero.jpg"
          alt="Modern home surrounded by greenery"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-background/95 via-background/90 to-background/50" />
        <div className="relative mx-auto flex min-h-105 max-w-7xl items-center px-4 py-20 sm:min-h-120 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-6">
            <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              Get to know RentNest
            </span>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              A better way to <span className="text-primary">find your place.</span>
            </h1>
            <p className="max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              RentNest makes it easier for people to discover rental homes and
              for property owners to share the spaces they have to offer.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-rentnest" className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-center lg:gap-20 lg:px-8">
          <div className="space-y-5">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              About RentNest
            </p>
            <h2 id="about-rentnest" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Renting should feel more straightforward.
            </h2>
            <p className="text-base leading-8 text-muted-foreground">
              Finding a home is an important decision. RentNest gives tenants a
              place to explore available properties, compare the details that
              matter, and request a rental when they are ready.
            </p>
            <p className="text-base leading-8 text-muted-foreground">
              For landlords, it is a practical way to present a property and
              connect with people looking for their next home. We bring both
              sides of the rental journey together in one easy-to-use space.
            </p>
          </div>
          <div className="rounded-3xl border border-primary/15 bg-primary/5 p-7 sm:p-10">
            <div className="mb-7 inline-flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Home className="size-7" aria-hidden="true" />
            </div>
            <p className="text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
              Every great rental journey starts with the right connection.
            </p>
            <p className="mt-5 leading-7 text-muted-foreground">
              Whether you are searching for a place to settle in or sharing a
              space with someone new, RentNest helps you take that next step.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="purpose" className="border-y border-border bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">What drives us</p>
            <h2 id="purpose" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Our mission and vision
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-7 sm:p-9">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <HeartHandshake className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">Our mission</h3>
              <p className="mt-3 leading-7 text-muted-foreground">
                To make the rental journey easier to navigate by helping tenants
                discover suitable homes and landlords share their properties
                with confidence.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-7 sm:p-9">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Home className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">Our vision</h3>
              <p className="mt-3 leading-7 text-muted-foreground">
                A rental experience where finding and offering a home feels
                clear, approachable, and connected for everyone involved.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="benefits" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Made for your journey</p>
            <h2 id="benefits" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Useful for tenants and landlords
            </h2>
            <p className="leading-7 text-muted-foreground">
              The right tools make it easier to find a home or find the right
              people for your property.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {[
              { audience: "For tenants", benefits: tenantBenefits },
              { audience: "For landlords", benefits: landlordBenefits },
            ].map(({ audience, benefits }) => (
              <div key={audience} className="rounded-3xl border border-border bg-card p-6 sm:p-9">
                <h3 className="text-2xl font-semibold tracking-tight">{audience}</h3>
                <div className="mt-7 space-y-7">
                  {benefits.map(({ icon: Icon, title, description }) => (
                    <div key={title} className="flex items-start gap-4">
                      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h4 className="font-semibold">{title}</h4>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="why-rentnest" className="border-t border-border bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 space-y-3 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Why RentNest</p>
            <h2 id="why-rentnest" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Why choose RentNest?
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {reasons.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-2xl border border-border bg-card p-7">
                <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="browse-properties" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12 sm:py-16">
            <h2 id="browse-properties" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to find a place to call home?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-7 text-primary-foreground/90">
              Explore available rental properties and discover a space that
              feels right for you.
            </p>
            <Button asChild size="lg" variant="secondary" className="mt-8">
              <Link href="/properties">
                Browse Properties <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
