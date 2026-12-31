import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import type { BadgeTone } from "@/components/ui";

export interface PlaceholderPageProps {
  eyebrow: string;
  title: string;
  description: string;
  badgeLabel?: string;
  badgeTone?: BadgeTone;
}

export function PlaceholderPage({
  eyebrow,
  title,
  description,
  badgeLabel = "Coming Soon",
  badgeTone = "sage",
}: PlaceholderPageProps) {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-3">
        <p className="text-xs font-medium tracking-[0.14em] text-sage uppercase">
          {eyebrow}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-serif text-4xl leading-tight text-forest sm:text-[2.75rem]">
            {title}
          </h1>
          <Badge tone={badgeTone} dot>
            {badgeLabel}
          </Badge>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-foreground-muted">
          {description}
        </p>
      </header>

      <Card tone="sage" padding="lg" className="bg-pale-sage/55">
        <CardHeader>
          <CardTitle>This space is taking root</CardTitle>
          <CardDescription>
            This route is wired into the BLOOM application shell and ready for
            its upcoming interface and features.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="h-24 rounded-[var(--radius-md)] border border-dashed border-muted-green/70 bg-surface/65" />
            <div className="h-24 rounded-[var(--radius-md)] border border-dashed border-muted-green/70 bg-surface/65" />
            <div className="h-24 rounded-[var(--radius-md)] border border-dashed border-muted-green/70 bg-surface/65" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
