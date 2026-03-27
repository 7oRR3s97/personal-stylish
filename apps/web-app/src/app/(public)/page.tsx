import { Badge } from '@taskly/ui/components/badge';
import { Button } from '@taskly/ui/components/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@taskly/ui/components/card';
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  Shield,
  Zap,
} from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Taskly - Your tasks, organized beautifully',
  description:
    'Taskly helps you capture, organize, and complete your tasks with ease. Stay focused and productive every single day.',
};

const features = [
  {
    icon: CheckCircle2,
    title: 'Simple & Intuitive',
    description:
      'A clean interface that helps you focus on what matters -- getting things done without distractions.',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description:
      'Add, complete, and manage your tasks in seconds. Built for speed and efficiency.',
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description:
      'Your tasks are yours. We keep your data safe and never share it with third parties.',
  },
  {
    icon: BarChart3,
    title: 'Track Progress',
    description:
      'See your completion rate at a glance and stay motivated as you crush your goals.',
  },
] as const;

const freePlanFeatures = [
  'Up to 20 tasks',
  'Basic filters',
  'Mobile friendly',
] as const;

const proPlanFeatures = [
  'Unlimited tasks',
  'Advanced filters',
  'Priority support',
  'Dark mode',
] as const;

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 border-border/50 border-b bg-background/60 backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
        >
          <a
            aria-label="Taskly home"
            className="flex items-center gap-2"
            href="/"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/80 shadow-lg shadow-primary/25">
              <CheckCircle2
                aria-hidden="true"
                className="size-5 text-primary-foreground"
              />
            </span>
            <span className="font-bold text-foreground text-lg">Taskly</span>
          </a>
          <div className="flex items-center gap-3">
            <Button
              className="text-muted-foreground hover:text-foreground"
              nativeButton={false}
              render={<a href="/auth/login" />}
              size="lg"
              variant="ghost"
            >
              Log in
            </Button>
            <Button
              className="rounded-full shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30"
              nativeButton={false}
              render={<a href="/auth/register" />}
              size="lg"
            >
              Sign up free
            </Button>
          </div>
        </nav>
      </header>

      <main id="main-content">
        {/* Hero Section */}
        <section
          aria-labelledby="hero-heading"
          className="relative mx-auto flex max-w-6xl flex-col items-center gap-16 overflow-hidden px-6 pt-20 pb-16 lg:flex-row"
        >
          {/* Decorative background blobs */}
          <div className="pointer-events-none absolute top-0 -left-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl" />
          <div className="pointer-events-none absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-primary/5 blur-3xl" />

          <div className="relative z-10 flex-1 text-center lg:text-left">
            <Badge className="mb-6 gap-2 border-primary/20 bg-primary/5 px-3 py-1 backdrop-blur-sm" variant="secondary">
              <Zap aria-hidden="true" className="size-4 text-primary" />
              Simple. Fast. Effective.
            </Badge>
            <h1
              className="mb-6 font-extrabold text-4xl text-foreground leading-tight tracking-tight sm:text-5xl lg:text-6xl"
              id="hero-heading"
            >
              Your tasks,{' '}
              <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                organized
              </span>
              <br />
              beautifully.
            </h1>
            <p className="mx-auto mb-10 max-w-lg text-lg text-muted-foreground leading-relaxed lg:mx-0">
              Taskly helps you capture, organize, and complete your tasks with
              ease. Stay focused and productive every single day.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Button
                className="h-12 rounded-xl bg-gradient-to-r from-primary to-primary/85 px-8 font-semibold text-base shadow-lg shadow-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/40"
                nativeButton={false}
                render={<a href="/auth/register" />}
                size="lg"
              >
                Get started for free
                <ArrowRight aria-hidden="true" className="size-4" />
              </Button>
              <Button
                className="h-12 rounded-xl px-8 text-base backdrop-blur-sm"
                nativeButton={false}
                render={<a href="/auth/login" />}
                size="lg"
                variant="outline"
              >
                Log in to your account
              </Button>
            </div>
            <p className="mt-4 text-muted-foreground text-sm">
              No credit card required · Free forever
            </p>
          </div>

          {/* Hero Mockup */}
          <div className="relative z-10 w-full max-w-lg flex-1">
            <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-primary/5 to-transparent p-1 shadow-2xl shadow-primary/10">
              <div
                aria-label="Preview of the Taskly application showing a task list interface"
                className="flex h-80 w-full items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 via-primary/5 to-accent/50"
                role="img"
              >
                <div className="flex flex-col gap-3 px-8">
                  {/* Task 1 - completed, floating up */}
                  <div className="flex animate-[pulse_4s_ease-in-out_infinite] items-center gap-3 rounded-xl border border-primary/10 bg-background/90 px-4 py-3 shadow-lg shadow-primary/5 backdrop-blur-md transition-transform duration-500 hover:-translate-y-1 hover:shadow-xl" style={{ animationDelay: '0s' }}>
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 shadow-sm shadow-primary/30">
                      <Check
                        aria-hidden="true"
                        className="size-3 text-primary-foreground"
                      />
                    </span>
                    <span className="text-muted-foreground text-sm line-through">
                      Review design mockups
                    </span>
                  </div>
                  {/* Task 2 - active */}
                  <div className="flex animate-[pulse_4s_ease-in-out_infinite] items-center gap-3 rounded-xl border border-primary/15 bg-background/90 px-4 py-3 shadow-lg shadow-primary/5 backdrop-blur-md transition-transform duration-500 hover:-translate-y-1 hover:shadow-xl" style={{ animationDelay: '0.5s' }}>
                    <span className="size-5 shrink-0 rounded-full border-2 border-primary/40 shadow-sm shadow-primary/10" />
                    <span className="font-medium text-foreground text-sm">
                      Write project proposal
                    </span>
                  </div>
                  {/* Task 3 - active */}
                  <div className="flex animate-[pulse_4s_ease-in-out_infinite] items-center gap-3 rounded-xl border border-primary/15 bg-background/90 px-4 py-3 shadow-lg shadow-primary/5 backdrop-blur-md transition-transform duration-500 hover:-translate-y-1 hover:shadow-xl" style={{ animationDelay: '1s' }}>
                    <span className="size-5 shrink-0 rounded-full border-2 border-primary/40 shadow-sm shadow-primary/10" />
                    <span className="font-medium text-foreground text-sm">
                      Schedule team meeting
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative floating element behind mockup */}
            <div className="pointer-events-none absolute -top-4 -right-4 h-24 w-24 rounded-full bg-primary/20 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-primary/15 blur-2xl" />
          </div>
        </section>

        {/* Features Section */}
        <section
          aria-labelledby="features-heading"
          className="relative bg-muted/50 py-20"
        >
          {/* Decorative background blob */}
          <div className="pointer-events-none absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />

          <div className="relative mx-auto max-w-6xl px-6">
            <div className="mb-14 text-center">
              <h2
                className="mb-3 font-bold text-3xl text-foreground"
                id="features-heading"
              >
                Everything you need to stay on track
              </h2>
              <p className="mx-auto max-w-xl text-muted-foreground">
                Taskly combines simplicity with powerful features to keep you
                productive.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <Card
                    className="group border-border/50 bg-card/80 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5"
                    key={feature.title}
                  >
                    <CardHeader>
                      <div className="mb-2 flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary shadow-sm transition-all duration-300 group-hover:from-primary/30 group-hover:to-primary/10 group-hover:shadow-md group-hover:shadow-primary/10">
                        <IconComponent aria-hidden="true" className="size-6" />
                      </div>
                      <CardTitle className="font-semibold text-base">
                        {feature.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section
          aria-labelledby="pricing-heading"
          className="relative mx-auto w-full max-w-6xl px-6 py-20"
        >
          {/* Decorative background blobs */}
          <div className="pointer-events-none absolute top-20 -left-20 h-[300px] w-[300px] rounded-full bg-primary/5 blur-3xl" />
          <div className="pointer-events-none absolute right-0 bottom-20 h-[250px] w-[250px] rounded-full bg-primary/5 blur-3xl" />

          <div className="mb-14 text-center">
            <h2
              className="mb-3 font-bold text-3xl text-foreground"
              id="pricing-heading"
            >
              Simple, honest pricing
            </h2>
            <p className="text-muted-foreground">
              Start for free, upgrade when you need more.
            </p>
          </div>
          <div className="relative mx-auto flex max-w-2xl flex-col gap-6 sm:flex-row">
            {/* Free Plan */}
            <div className="group flex-1 rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
              <p className="mb-2 font-medium text-muted-foreground text-sm">
                Free
              </p>
              <div className="mb-6 flex items-end gap-1">
                <span className="font-extrabold text-4xl text-foreground">
                  $0
                </span>
                <span className="mb-1.5 text-muted-foreground text-sm">
                  / forever
                </span>
              </div>
              <ul aria-label="Free plan features" className="mb-8 space-y-3">
                {freePlanFeatures.map((feature) => (
                  <li className="flex items-center gap-2.5" key={feature}>
                    <Check
                      aria-hidden="true"
                      className="size-4 shrink-0 text-primary"
                    />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="w-full rounded-xl py-3 font-semibold transition-all duration-300 hover:shadow-md hover:shadow-primary/20"
                nativeButton={false}
                render={<a href="/auth/register" />}
                variant="default"
              >
                Get Started
              </Button>
            </div>

            {/* Pro Plan */}
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-primary bg-gradient-to-br from-primary to-primary/85 p-8 text-primary-foreground shadow-xl shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/30">
              {/* Most popular badge */}
              <span className="absolute top-4 right-4 rounded-full bg-primary-foreground/20 px-3 py-1 font-semibold text-primary-foreground text-xs backdrop-blur-sm">
                Most popular
              </span>
              {/* Decorative glow inside pro card */}
              <div className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-primary-foreground/10 blur-3xl" />

              <p className="mb-2 font-medium text-primary-foreground/70 text-sm">
                Pro
              </p>
              <div className="mb-6 flex items-end gap-1">
                <span className="font-extrabold text-4xl">$5</span>
                <span className="mb-1.5 text-primary-foreground/70 text-sm">
                  / per month
                </span>
              </div>
              <ul aria-label="Pro plan features" className="mb-8 space-y-3">
                {proPlanFeatures.map((feature) => (
                  <li className="flex items-center gap-2.5" key={feature}>
                    <Check
                      aria-hidden="true"
                      className="size-4 shrink-0 text-primary-foreground/70"
                    />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="w-full rounded-xl py-3 font-semibold shadow-lg transition-all duration-300 hover:shadow-xl"
                nativeButton={false}
                render={<a href="/auth/register?plan=pro" />}
                variant="secondary"
              >
                Start Free Trial
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section aria-labelledby="cta-heading" className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-primary/80 py-16">
          {/* Decorative elements */}
          <div className="pointer-events-none absolute -top-20 -left-20 h-60 w-60 rounded-full bg-primary-foreground/5 blur-3xl" />
          <div className="pointer-events-none absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-primary-foreground/5 blur-3xl" />

          <div className="relative mx-auto max-w-2xl px-6 text-center">
            <h2
              className="mb-4 font-bold text-3xl text-primary-foreground"
              id="cta-heading"
            >
              Ready to get more done?
            </h2>
            <p className="mb-8 text-primary-foreground/70">
              Join thousands of people who use Taskly to stay focused and
              productive.
            </p>
            <Button
              className="h-12 rounded-xl px-8 font-semibold text-base shadow-xl shadow-background/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-background/20"
              nativeButton={false}
              render={<a href="/auth/register" />}
              size="lg"
              variant="secondary"
            >
              Create your free account
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative overflow-hidden bg-foreground py-10 text-background/60">
        {/* Subtle top gradient line */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded bg-gradient-to-br from-primary to-primary/80 shadow-sm shadow-primary/20">
              <CheckCircle2
                aria-hidden="true"
                className="size-4 text-primary-foreground"
              />
            </span>
            <span className="font-semibold text-background">Taskly</span>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <a className="transition-colors duration-200 hover:text-background" href="#">Privacy</a>
            <a className="transition-colors duration-200 hover:text-background" href="#">Terms</a>
            <a className="transition-colors duration-200 hover:text-background" href="#">Contact</a>
          </div>
          <p className="text-sm">&copy; 2026 Taskly. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
