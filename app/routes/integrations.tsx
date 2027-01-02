import { useState, useCallback, useMemo } from "react";
import { Search, Filter, Grid, List, Download, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { categories } from "@/types/integration";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import IntegrationLogo from "@/components/IntegrationLogo";
import { pageMeta } from "@/lib/seo";
import { integrationsIndex, type ChannelRow, type PartnerRow } from "@/lib/integrations.server";
import { OTA_CHANNEL_COUNT, PARTNER_COUNT } from "@/data/counts";
import type { Route } from "./+types/integrations";

// The index is built server-side so the browser only receives names, categories
// and logo paths — not every partner's full prose. Keeps the client bundle small
// and keeps the detail-only fields off the wire.
export async function loader() {
  return integrationsIndex();
}

export const meta: Route.MetaFunction = ({ loaderData, location }) =>
  pageMeta(
    {
      title: "OTA Channels & PMS Partners | Channel Manager API",
      description: `${loaderData?.channels.length ?? OTA_CHANNEL_COUNT} booking channels available through the Channex API, and ${loaderData?.partners.length ?? PARTNER_COUNT} PMS and technology partners connected to it.`,
    },
    location,
  );

const HIDDEN_CATEGORIES = new Set(["Regional", "Budget", "Luxury", "Corporate", "API"]);

const getCategoryColor = (category: string) => {
  if (category === "OTA") return "bg-accent text-accent-foreground border-transparent";
  if (category === "PMS") return "bg-ink text-white border-transparent";
  return "bg-muted text-muted-foreground border-transparent";
};

const visibleCategories = (cats: string[]) => cats.filter((c) => !HIDDEN_CATEGORIES.has(c));

// Lowercase and strip diacritics, so typing "arpon" finds "Arpón Enterprise".
// Four partners have accented names (Arpón Enterprise, Norrkällan, Gut Hügle,
// O Sócio Hoteleiro) and a plain `toLowerCase().includes()` made every one of
// them unreachable unless the visitor happened to type the accent.
const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

// Source: docs.channex.io/about-channex-and-faq ("Can Channex add a missing
// channel from our area?").
const MissingChannel = ({ className = "" }: { className?: string }) => (
  <aside
    className={`flex flex-col gap-6 bg-primary p-6 text-left text-white sm:p-8 md:flex-row md:items-center md:justify-between md:gap-10 ${className}`}
  >
    <div className="max-w-2xl">
      <h2 className="text-2xl font-semibold sm:text-3xl">Missing a channel?</h2>
      <p className="mt-3 leading-relaxed text-white/90">
        We are willing to add regional OTAs. To do that, we need the OTA to agree to a connection
        with Channex and to provide its API documentation.
      </p>
    </div>
    <Link to="/contact" prefetch="intent" className="btn-signal flex-none self-start md:self-auto">
      Tell us which channel <ArrowRight size={18} />
    </Link>
  </aside>
);

const CategoryBadges = ({ categories, className = "" }: { categories: string[]; className?: string }) => {
  const shown = visibleCategories(categories);
  return (
    <div className={`flex flex-wrap gap-1 ${className}`}>
      {shown.slice(0, 3).map((category) => (
        <Badge key={category} variant="outline" className={`text-xs ${getCategoryColor(category)}`}>
          {category}
        </Badge>
      ))}
      {shown.length > 3 && (
        <Badge variant="outline" className="text-xs">
          +{shown.length - 3}
        </Badge>
      )}
    </div>
  );
};

// List view: one ruled panel per section. Every channel column but the
// description has a fixed width, so logos, names, descriptions and actions
// line up from row to row whatever the content.
const ChannelListRow = ({ channel }: { channel: ChannelRow }) => (
  <li className="group grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-3 p-4 transition-colors hover:bg-muted/40 sm:grid-cols-[7rem_minmax(0,1fr)] sm:px-5 md:grid-cols-[7rem_minmax(0,1fr)_8rem] md:gap-x-5 lg:grid-cols-[8rem_16rem_minmax(0,1fr)_8rem] lg:gap-x-6 lg:py-5 xl:grid-cols-[8rem_18rem_minmax(0,1fr)_8rem]">
    <IntegrationLogo
      framed
      name={channel.name}
      logo={channel.logo}
      className="h-14 w-full sm:h-16 md:row-span-2 lg:row-span-1"
      textClassName="text-base"
    />
    <div className="min-w-0 md:self-end lg:self-center">
      <h3 className="text-lg font-semibold leading-snug text-foreground [overflow-wrap:anywhere] transition-colors group-hover:text-primary">
        {channel.name}
      </h3>
      <CategoryBadges categories={channel.categories} className="mt-2" />
    </div>
    <p className="col-span-2 line-clamp-4 text-sm leading-relaxed text-muted-foreground md:col-span-1 md:col-start-2 md:self-start lg:col-start-auto xl:line-clamp-3 lg:self-center">
      {channel.description}
    </p>
    <Button
      variant="outline"
      size="sm"
      asChild
      className="col-span-2 justify-self-end bg-card group-hover:border-primary group-hover:text-primary md:col-span-1 md:col-start-3 md:row-span-2 md:row-start-1 md:w-full lg:col-start-auto lg:row-span-1 lg:row-start-auto"
    >
      <Link prefetch="intent" to={`/integrations/${channel.slug}`}>
        Learn More <ArrowRight aria-hidden="true" />
      </Link>
    </Button>
  </li>
);

// Partners have no description or page. There are hundreds of them, so wide
// screens show two rows side by side. Each row draws its own right and bottom
// rule, and the panel clips the ones on its outer edge.
const PartnerList = ({ partners }: { partners: PartnerRow[] }) => (
  <div className="overflow-hidden rounded-lg border border-border bg-card">
    <ul className="-mb-px -mr-px grid lg:grid-cols-2">
      {partners.map((partner) => (
        <li
          key={partner.id}
          className="flex items-center gap-4 border-b border-r border-border px-4 py-2.5 sm:gap-5 sm:px-5 lg:[&:last-child:nth-child(odd)]:border-r-transparent"
        >
          <IntegrationLogo
            framed
            name={partner.name}
            logo={partner.logo}
            className="h-12 w-20 sm:w-24"
            textClassName="text-xs"
          />
          <div className="grid min-w-0 flex-1 items-center gap-x-5 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 xl:gap-x-4">
            <div className="min-w-0 text-base font-medium leading-snug text-foreground [overflow-wrap:anywhere]">
              {partner.name}
            </div>
            {visibleCategories(partner.categories).length > 0 && (
              <CategoryBadges categories={partner.categories} className="min-w-0" />
            )}
          </div>
        </li>
      ))}
    </ul>
  </div>
);

const Integrations = ({ loaderData }: Route.ComponentProps) => {
  const { channels, partners, categoryCounts, total } = loaderData;
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const matches = useCallback(
    (item: { name: string; aliases?: string[]; categories: string[] }) => {
      const query = fold(searchTerm.trim());
      const matchesSearch = [item.name, ...(item.aliases ?? [])].some((name) =>
        fold(name).includes(query),
      );
      const matchesCategories =
        selectedCategories.length === 0 || selectedCategories.some((c) => item.categories.includes(c));
      return matchesSearch && matchesCategories;
    },
    [searchTerm, selectedCategories],
  );

  const shownChannels = useMemo(() => channels.filter(matches), [channels, matches]);
  const shownPartners = useMemo(() => partners.filter(matches), [partners, matches]);
  const shownTotal = shownChannels.length + shownPartners.length;

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSearchTerm("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-28 pb-12 bg-secondary/50 border-b border-border">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="space-y-6 max-w-4xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground">
              <span className="text-primary">{channels.length} booking channels</span> through one API
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Connect your PMS to OTAs, bedbanks and other booking channels, from Booking.com and
              Airbnb to regional and specialist sites. Below them are the {partners.length} PMS and
              technology partners connected to Channex.
            </p>
            <div className="mt-6 flex">
              {/* Generated at build time by the emit-ota-xlsx Vite plugin and
                  served as an edge-cached static asset. */}
              <Button size="lg" asChild>
                <a href="/channex-ota-integrations.xlsx" download>
                  <Download size={16} className="mr-2" /> Download OTAs (XLS)
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                size={20}
              />
              <Input
                placeholder="Search integrations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
              >
                <Grid size={16} />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
                aria-label="List view"
              >
                <List size={16} />
              </Button>
            </div>
          </div>

          {/* Category Filters */}
          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter size={18} className="text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Filter by category:</span>
              </div>
              {(selectedCategories.length > 0 || searchTerm) && (
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear all
                </Button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategories.includes(category) ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleCategory(category)}
                  className="text-xs"
                >
                  {category}
                  <span className="ml-1 rounded-full bg-foreground/10 px-1.5 py-0.5 text-xs">
                    {categoryCounts[category] ?? 0}
                  </span>
                </Button>
              ))}
            </div>
          </div>

          <div className="mt-4 text-sm text-muted-foreground">
            Showing {shownTotal} of {total} integrations
          </div>
        </div>
      </section>

      {shownTotal === 0 ? (
        <section className="py-12">
          <div className="container mx-auto px-4 lg:px-6 text-center">
            <p className="text-muted-foreground">No integrations found matching your criteria.</p>
            <Button variant="outline" onClick={clearFilters} className="mt-4">
              Clear filters
            </Button>
            <MissingChannel className="mx-auto mt-10 max-w-4xl" />
          </div>
        </section>
      ) : (
        <>
          {/* Booking channels — these have their own pages. */}
          {shownChannels.length > 0 && (
            <section className="py-12">
              <div className="container mx-auto px-4 lg:px-6">
                <div className="mb-8">
                  <h2 className="text-2xl font-semibold text-foreground">
                    OTA &amp; booking channels
                  </h2>
                  <p className="mt-1 text-muted-foreground">
                    Distribution channels your properties can sell through — {shownChannels.length}{" "}
                    shown.
                  </p>
                </div>

                {viewMode === "list" ? (
                  <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
                    {shownChannels.map((channel) => (
                      <ChannelListRow key={channel.id} channel={channel} />
                    ))}
                  </ul>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-6">
                    {shownChannels.map((channel) => (
                      <Card
                        key={channel.id}
                        className="group hover:border-primary transition-colors flex flex-col"
                      >
                        <CardHeader>
                          <div className="flex items-start gap-3">
                            <IntegrationLogo
                              name={channel.name}
                              logo={channel.logo}
                              className="w-28 h-20"
                              textClassName="text-xl"
                            />
                            <div className="flex-1 min-w-0">
                              <CardTitle className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                                {channel.name}
                              </CardTitle>
                              <CategoryBadges categories={channel.categories} className="mt-2" />
                            </div>
                          </div>
                        </CardHeader>

                        <CardContent className="flex flex-1 flex-col">
                          {/* Clamped so every card is the same height; the full
                              text is still in the HTML and on the channel page. */}
                          <CardDescription className="text-sm text-muted-foreground leading-relaxed line-clamp-4">
                            {channel.description}
                          </CardDescription>
                          <div className="mt-auto pt-4">
                            <Button variant="ghost" size="sm" asChild>
                              <Link prefetch="intent" to={`/integrations/${channel.slug}`}>Learn More</Link>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                <MissingChannel className="mt-12" />
              </div>
            </section>
          )}

          {/* A search that only finds partners still needs the prompt. */}
          {shownChannels.length === 0 && searchTerm.trim() && (
            <section className="py-12">
              <div className="container mx-auto px-4 lg:px-6">
                <MissingChannel />
              </div>
            </section>
          )}

          {/* PMS & tech partners — a directory, not 360 thin pages. */}
          {shownPartners.length > 0 && (
            <section className="py-12 border-t border-border bg-muted/20">
              <div className="container mx-auto px-4 lg:px-6">
                <div className="mb-8">
                  <h2 className="text-2xl font-semibold text-foreground">
                    PMS &amp; technology partners
                  </h2>
                  <p className="mt-1 text-muted-foreground">
                    Property management systems, booking engines and platforms already connected to
                    Channex — {shownPartners.length} shown.
                  </p>
                </div>

                {viewMode === "list" ? (
                  <PartnerList partners={shownPartners} />
                ) : (
                  <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                    {shownPartners.map((partner) => (
                      <li
                        key={partner.id}
                        className="flex items-center gap-3 rounded-lg border border-border bg-background p-3"
                      >
                        <IntegrationLogo
                          name={partner.name}
                          logo={partner.logo}
                          className="w-16 h-10"
                          textClassName="text-xs"
                        />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-foreground" title={partner.name}>
                            {partner.name}
                          </div>
                          <div className="truncate text-xs text-muted-foreground">
                            {visibleCategories(partner.categories).slice(0, 2).join(" · ")}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          )}
        </>
      )}

      <Footer />
    </div>
  );
};

export default Integrations;
