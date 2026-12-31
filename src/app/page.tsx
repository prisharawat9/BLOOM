import { ModalDemo } from "@/components/layout/ModalDemo";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  getButtonClasses,
  Input,
  ProgressBar,
  Textarea,
} from "@/components/ui";

const PALETTE = [
  { name: "Warm Cream", hex: "#F8F6EF", role: "Main background", light: true },
  { name: "Pale Sage", hex: "#E8EFE3", role: "Secondary background", light: true },
  { name: "Sage Green", hex: "#66866A", role: "Primary", light: false },
  { name: "Forest Green", hex: "#304B3A", role: "Dark accent", light: false },
  { name: "Muted Green", hex: "#A9BBA2", role: "Botanical neutral", light: true },
  { name: "Blush Pink", hex: "#F1DAD8", role: "Soft floral accent", light: true },
  { name: "Peach", hex: "#EBC6A8", role: "Warm sunlight accent", light: true },
  { name: "Lavender", hex: "#DDD8EE", role: "Evening calm accent", light: true },
  { name: "Main Text", hex: "#303A32", role: "Primary ink", light: false },
] as const;

export default function HomePage() {
  return (
    <main className="relative overflow-x-clip">
      {/* Ambient botanical washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-28 h-[28rem] w-[28rem] rounded-full bg-pale-sage/80 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 -right-32 h-[24rem] w-[24rem] rounded-full bg-blush/55 blur-3xl"
      />

      <div className="relative mx-auto flex max-w-5xl flex-col gap-20 px-6 py-16 sm:px-10 sm:py-24">
        {/* Hero */}
        <header className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-muted-green/40 bg-pale-sage text-forest shadow-soft">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-7 w-7"
            >
              <path d="M12 21v-9" />
              <path d="M12 12c0-4.5 3.5-8 8-8 0 4.5-3.5 8-8 8Z" />
              <path d="M12 14c0-3.5-2.8-6.5-6.5-6.5 0 3.5 2.8 6.5 6.5 6.5Z" />
            </svg>
          </div>

          <Badge tone="sage" dot>
            Visual Design System
          </Badge>

          <h1 className="mt-6 font-serif text-5xl leading-[1.08] tracking-tight text-forest sm:text-6xl">
            Welcome to BLOOM
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground-muted sm:text-lg">
            A botanical, unhurried visual language built on warm cream paper,
            sage foliage, gentle pastels, and soft editorial typography.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#components"
              className={getButtonClasses({ variant: "forest", size: "lg" })}
            >
              Explore Components
            </a>
            <ModalDemo />
          </div>
        </header>

        {/* Color Palette */}
        <section className="flex flex-col gap-7">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-medium tracking-[0.14em] text-sage uppercase">
              01 · Palette
            </p>
            <h2 className="font-serif text-3xl text-forest sm:text-4xl">
              Botanical Color System
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PALETTE.map((swatch) => (
              <div
                key={swatch.hex}
                className="group flex items-center gap-4 rounded-[var(--radius-lg)] border border-border bg-surface p-3.5 shadow-soft transition-all duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-lifted"
              >
                <div
                  className="h-14 w-14 shrink-0 rounded-[var(--radius-md)] border border-forest/10"
                  style={{ backgroundColor: swatch.hex }}
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-forest">
                    {swatch.name}
                  </p>
                  <p className="text-xs text-foreground-muted">{swatch.role}</p>
                  <p className="mt-1 font-mono text-[11px] text-foreground-subtle">
                    {swatch.hex}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section className="rounded-[var(--radius-xl)] border border-muted-green/40 bg-pale-sage/75 p-8 shadow-soft sm:p-12">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-medium tracking-[0.14em] text-sage uppercase">
              02 · Typography
            </p>
            <h2 className="font-serif text-3xl text-forest sm:text-4xl">
              Editorial Pairing
            </h2>
          </div>

          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <div className="flex flex-col gap-3">
              <Badge tone="outline" className="w-fit">
                Headings · DM Serif Display
              </Badge>
              <p className="font-serif text-4xl leading-tight text-forest sm:text-[2.75rem]">
                Quiet growth, <em>season by season.</em>
              </p>
              <p className="text-sm text-foreground-muted">
                Warm, literary display serif reserved for titles, greetings, and
                gentle milestones.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <Badge tone="outline" className="w-fit">
                Body · DM Sans
              </Badge>
              <p className="text-base leading-relaxed text-ink">
                Clear, humanist sans-serif designed for effortless daily
                check-ins, private journal reflections, and calm reading across
                every screen size.
              </p>
              <p className="text-xs text-foreground-muted tabular-nums">
                0123456789 · Level 4 · 68% blossomed · 14-day rhythm
              </p>
            </div>
          </div>
        </section>

        {/* Components Showcase */}
        <section id="components" className="flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-medium tracking-[0.14em] text-sage uppercase">
              03 · Components
            </p>
            <h2 className="font-serif text-3xl text-forest sm:text-4xl">
              Core Reusable Primitives
            </h2>
          </div>

          {/* Buttons & Badges */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Buttons</CardTitle>
                <CardDescription>
                  Soft pill controls with subtle lift and accessible focus
                  rings.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-3">
                <Button variant="primary">Primary</Button>
                <Button variant="forest">Forest</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="soft">Soft Sage</Button>
                <Button variant="blush">Blush</Button>
                <Button variant="ghost">Ghost</Button>
              </CardContent>
              <CardFooter className="justify-start">
                <Button variant="primary" size="sm">
                  Small
                </Button>
                <Button variant="primary" size="md">
                  Medium
                </Button>
                <Button variant="primary" size="lg">
                  Large
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Badges</CardTitle>
                <CardDescription>
                  Delicate tags for seasons, habit moods, and growth states.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-2.5">
                <Badge tone="sage" dot>
                  Spring
                </Badge>
                <Badge tone="forest" dot>
                  Flourishing
                </Badge>
                <Badge tone="muted">Mindfulness</Badge>
                <Badge tone="blush" dot>
                  Self-Care
                </Badge>
                <Badge tone="peach" dot>
                  Sunlight
                </Badge>
                <Badge tone="lavender" dot>
                  Rest &amp; Sleep
                </Badge>
                <Badge tone="outline">Recovery Mode</Badge>
              </CardContent>
            </Card>
          </div>

          {/* Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Card tone="sage" interactive padding="sm">
              <Badge tone="outline" className="mb-4">
                Sage
              </Badge>
              <CardTitle className="text-lg">Morning Walk</CardTitle>
              <CardDescription className="mt-1.5">
                Soft secondary surface for calm daily focus.
              </CardDescription>
            </Card>

            <Card tone="blush" interactive padding="sm">
              <Badge tone="outline" className="mb-4">
                Blush
              </Badge>
              <CardTitle className="text-lg">Cherry Blossom</CardTitle>
              <CardDescription className="mt-1.5">
                Gentle floral warmth for milestones and care.
              </CardDescription>
            </Card>

            <Card tone="peach" interactive padding="sm">
              <Badge tone="outline" className="mb-4">
                Peach
              </Badge>
              <CardTitle className="text-lg">Golden Hour</CardTitle>
              <CardDescription className="mt-1.5">
                Amber tint for energy, streaks, and warmth.
              </CardDescription>
            </Card>

            <Card tone="lavender" interactive padding="sm">
              <Badge tone="outline" className="mb-4">
                Lavender
              </Badge>
              <CardTitle className="text-lg">Evening Journal</CardTitle>
              <CardDescription className="mt-1.5">
                Quiet evening shade for rest and reflection.
              </CardDescription>
            </Card>
          </div>

          {/* Inputs & Progress Bars */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Inputs &amp; Fields</CardTitle>
                <CardDescription>
                  Tactile warm fields with integrated labels, hints, and soft
                  error states.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-5">
                <Input
                  name="sample-title"
                  label="Habit name"
                  placeholder="Read 20 pages before sleep"
                  hint="Choose something gentle enough to repeat daily."
                />
                <Input
                  name="sample-error"
                  label="Garden nickname"
                  defaultValue=" "
                  error="Give your garden a quiet little name to continue."
                />
                <Textarea
                  name="sample-reflection"
                  label="Reflection note"
                  placeholder="Today felt unhurried and steady..."
                  rows={3}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Progress Bars</CardTitle>
                <CardDescription>
                  Smooth botanical meters for plant growth, XP, and weekly
                  balance.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-6">
                <ProgressBar
                  label="Camellia growth"
                  value={78}
                  showValue
                  tone="sage"
                  size="lg"
                />
                <ProgressBar
                  label="Season level"
                  value={54}
                  showValue
                  tone="forest"
                  size="md"
                />
                <ProgressBar
                  label="Self-care balance"
                  value={68}
                  showValue
                  tone="blush"
                  size="md"
                />
                <ProgressBar
                  label="Focus sessions"
                  value={86}
                  showValue
                  tone="peach"
                  size="sm"
                />
                <ProgressBar
                  label="Evening rest"
                  value={42}
                  showValue
                  tone="lavender"
                  size="md"
                />
              </CardContent>
              <CardFooter>
                <span className="text-xs text-foreground-muted">
                  Interactive dialog preview
                </span>
                <ModalDemo />
              </CardFooter>
            </Card>
          </div>
        </section>

        <footer className="border-t border-border/80 pt-8 text-center text-xs text-foreground-muted">
          BLOOM · Design System Foundation
        </footer>
      </div>
    </main>
  );
}
