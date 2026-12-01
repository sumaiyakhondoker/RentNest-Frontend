import { CreditCard, LayoutDashboard, ListChecks, Search } from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Advanced property search",
    description:
      "Search listings and narrow results by location, category, amenities, and price range.",
  },
  {
    icon: ListChecks,
    title: "Easy rental requests",
    description:
      "Send a request from a property page and follow its status in your tenant dashboard.",
  },
  {
    icon: CreditCard,
    title: "Online payments",
    description:
      "After approval, review the rental amount and continue to Stripe Checkout.",
  },
  {
    icon: LayoutDashboard,
    title: "Role-based dashboards",
    description:
      "Tenants can track requests and payments, while landlords can manage listings and incoming requests.",
  },
];

const WhyChooseRentNestSection = () => (
  <section aria-labelledby="why-choose-rentnest" className="py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-10 space-y-3 text-center">
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">
          Made for renting
        </span>
        <h2 id="why-choose-rentnest" className="text-3xl font-bold tracking-tight sm:text-4xl">
          Why choose RentNest?
        </h2>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          Useful tools for finding a home and managing a rental property.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, description }) => (
          <div key={title} className="rounded-2xl border border-border bg-card p-6">
            <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-lg font-semibold tracking-tight">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseRentNestSection;
