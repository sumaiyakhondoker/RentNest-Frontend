import Link from "next/link";
import { ArrowRight, Building2, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const CallToActionSection = () => (
  <section aria-labelledby="get-started-rentnest" className="border-t border-border bg-muted/40 py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-10 space-y-3 text-center">
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">
          Get started
        </span>
        <h2 id="get-started-rentnest" className="text-3xl font-bold tracking-tight sm:text-4xl">
          Your next step starts here
        </h2>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          Find a place to call home or share your property with people looking for one.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col rounded-3xl bg-primary p-7 text-primary-foreground sm:p-10">
          <Home className="size-9" aria-hidden="true" />
          <h3 className="mt-7 text-2xl font-semibold tracking-tight">Looking for a home?</h3>
          <p className="mt-3 max-w-md flex-1 leading-7 text-primary-foreground/90">
            Browse rental properties, compare the details, and find a space that fits your life.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-7 w-fit">
            <Link href="/properties">
              Explore properties <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="flex flex-col rounded-3xl border border-border bg-card p-7 sm:p-10">
          <Building2 className="size-9 text-primary" aria-hidden="true" />
          <h3 className="mt-7 text-2xl font-semibold tracking-tight">Have a property to list?</h3>
          <p className="mt-3 max-w-md flex-1 leading-7 text-muted-foreground">
            Create a landlord account to add your listing and manage rental requests.
          </p>
          <Button asChild size="lg" className="mt-7 w-fit">
            <Link href="/auth/register">
              Create landlord account <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  </section>
);

export default CallToActionSection;
