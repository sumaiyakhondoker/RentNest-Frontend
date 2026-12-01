import { ClipboardList, CreditCard, Search } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Find a property",
    description:
      "Explore rental listings and use search and filters to find a home that fits your needs.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Submit a rental request",
    description:
      "Sign in as a tenant, review the property details, and send a request to rent.",
  },
  {
    number: "03",
    icon: CreditCard,
    title: "Pay after approval",
    description:
      "Once the landlord approves your request, review the amount and continue to online checkout.",
  },
];

const HowItWorksSection = () => (
  <section aria-labelledby="how-it-works" className="border-t border-border bg-muted/40 py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-10 space-y-3 text-center">
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">
          Simple steps
        </span>
        <h2 id="how-it-works" className="text-3xl font-bold tracking-tight sm:text-4xl">
          How RentNest works
        </h2>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          From your first search to an approved rental, know what comes next.
        </p>
      </div>

      <ol className="grid gap-5 md:grid-cols-3">
        {steps.map(({ number, icon: Icon, title, description }) => (
          <li key={number} className="rounded-2xl border border-border bg-card p-7 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <span className="text-3xl font-bold tracking-tight text-primary/25" aria-hidden="true">
                {number}
              </span>
            </div>
            <h3 className="mt-7 text-xl font-semibold tracking-tight">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default HowItWorksSection;
