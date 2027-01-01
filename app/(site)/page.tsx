import { Fragment } from "react";
import {
  BarChart,
  Check,
  Frown,
  Laugh,
  Meh,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { CreateBoardButton } from "@/components/auth-buttons";
import AnimatedShinyText from "@/components/ui/animated-shiny-text";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Arrow } from "./arrow";
import { DemoBoard } from "./demo-board";
import { HeroVotes } from "./hero-votes";
import { Reveal } from "./reveal";

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <RealitySection />
      <FeaturesSection />
      <DemoSection />
      <PanelsSection />
      <PricingSection />
      <QuestionsSection />
      <CtaSection />
    </>
  );
}

/** Two soft tilted sheets behind a card. */
function TiltedSheets() {
  return (
    <div aria-hidden>
      <div className="absolute inset-0 rotate-2 rounded-2xl bg-gradient-to-r from-gray-500/10 to-gray-600/10" />
      <div className="absolute inset-0 -rotate-1 rounded-2xl bg-gradient-to-r from-gray-500/10 to-gray-600/10" />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-16 text-center sm:px-6 md:pb-32 md:pt-24">
        <div className="duration-700 animate-in fade-in slide-in-from-bottom-4">
          <div className="inline-flex rounded-full border bg-secondary">
            <AnimatedShinyText className="px-4 py-1.5 text-sm">
              ✨ Transform insights into impact
            </AnimatedShinyText>
          </div>
          <h1 className="mx-auto mt-8 max-w-4xl text-4xl font-bold leading-[1.2] tracking-tight sm:text-5xl md:text-6xl md:leading-[1.2]">
            Ship features your users{" "}
            <span className="box-decoration-clone rounded-lg bg-primary px-3 text-primary-foreground">
              actually want
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
            Collect feedback, prioritize features, and make data-driven product
            decisions. All in one place.
          </p>
          <CreateBoardButton className="mt-8 h-12 px-7 text-base shadow-lg" />
        </div>
        <div className="relative mx-auto mt-16 max-w-3xl text-left duration-1000 animate-in fade-in slide-in-from-bottom-8">
          <TiltedSheets />
          <HeroVotes />
        </div>
      </div>
    </section>
  );
}

const reality = [
  { icon: Laugh, text: "Launch new feature" },
  { icon: Meh, text: "But nothing happens" },
  { icon: Frown, text: "Lose motivation and quit" },
];

function RealitySection() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 md:py-28">
        <Reveal>
          <h2 className="text-4xl font-light leading-tight tracking-tight md:text-6xl md:leading-tight">
            Startups fail when
            <br />
            founders build{" "}
            <span className="font-bold underline decoration-brand decoration-[6px] underline-offset-8">
              useless products
            </span>
          </h2>
        </Reveal>
        <ol className="mt-16 flex flex-col items-center justify-center gap-6 md:flex-row md:gap-10">
          {reality.map(({ icon: Icon, text }, index) => (
            <Fragment key={text}>
              {index > 0 && (
                <li aria-hidden>
                  <Arrow />
                </li>
              )}
              <li>
                <Reveal delay={index * 0.15} className="flex flex-col items-center">
                  <span className="flex size-16 items-center justify-center rounded-full bg-white/10">
                    <Icon aria-hidden className="size-8" />
                  </span>
                  <span className="mt-4 text-lg font-medium">{text}</span>
                </Reveal>
              </li>
            </Fragment>
          ))}
        </ol>
      </div>
    </section>
  );
}

const features = [
  {
    icon: Zap,
    title: "Instant feedback",
    text: "Share one link and see what your users want most.",
  },
  {
    icon: Users,
    title: "User engagement",
    text: "Keep your community involved in where your product goes.",
  },
  {
    icon: TrendingUp,
    title: "Data-driven decisions",
    text: "Prioritize features based on actual user demand.",
  },
  {
    icon: BarChart,
    title: "Clear roadmap",
    text: "Show what's new, in progress and already shipped.",
  },
];

function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-16 bg-gradient-to-b from-secondary/70 to-background">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
          Empower your product decisions
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.08} className="h-full">
              <Card className="h-full border p-6 shadow-lg shadow-primary/5 transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/10">
                <span className="flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <Icon aria-hidden className="size-6" />
                </span>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">{text}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const benefits = [
  "Collect and organize feedback in one place",
  "Prioritize features based on user votes",
  "Track every request and its status",
  "Match your brand with six themes",
];

function DemoSection() {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-2">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Make data-driven product decisions
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground md:text-xl">
            Stop guessing what your users want. Prioritize your roadmap based on
            actual user feedback.
          </p>
          <ul className="mt-8 space-y-4">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3">
                <Check aria-hidden className="size-5 shrink-0 text-brand" />
                {benefit}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <DemoBoard />
        </Reveal>
      </div>
    </section>
  );
}

const verdicts = [
  {
    title: "Add a calendar view",
    verdict: "Yes, ship this! ✓",
    color: "bg-emerald-500/20 text-emerald-300",
    votes: 48,
  },
  {
    title: "A new pricing table",
    verdict: "Maybe ship this 🤔",
    color: "bg-sky-500/20 text-sky-300",
    votes: 12,
  },
];

function PanelsSection() {
  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:px-6 lg:grid-cols-3">
      <Reveal className="h-full">
        <Card className="h-full rounded-3xl bg-brand p-8 text-primary">
          <h2 className="text-2xl font-bold">Collect user feedback</h2>
          <p className="mt-3 leading-7">
            Use your Shipright board to let users submit features they want.
          </p>
          <div aria-hidden className="mt-8 rounded-xl bg-white/90 p-5">
            <Input disabled placeholder="Suggest a feature" className="h-11 bg-white disabled:opacity-100" />
          </div>
        </Card>
      </Reveal>
      <Reveal delay={0.1} className="h-full lg:col-span-2">
        <Card className="h-full rounded-3xl bg-primary p-8 text-primary-foreground">
          <h2 className="text-2xl font-bold">Prioritize features</h2>
          <p className="mt-3 leading-7 text-white/70">
            Users upvote features they want. You know what to ship next.
          </p>
          <ul className="mt-8 space-y-4">
            {verdicts.map(({ title, verdict, color, votes }) => (
              <li key={title} className="flex items-center justify-between gap-4 rounded-xl bg-white/5 p-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span>{title}</span>
                  <Badge className={`rounded-full border-0 text-sm font-medium shadow-none hover:bg-inherit ${color}`}>
                    {verdict}
                  </Badge>
                </div>
                <span className="rounded-lg bg-brand px-3 py-1 font-semibold tabular-nums text-primary">
                  {votes}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </Reveal>
    </section>
  );
}

const included = [
  {
    title: "Everything included",
    items: [
      "Unlimited boards",
      "Unlimited feature requests",
      "One vote per person",
      "Six board themes",
    ],
  },
  {
    title: "No catches",
    items: [
      "No credit card required",
      "No hidden fees",
      "No locked features",
      "No paid plan to upgrade to",
    ],
  },
];

function PricingSection() {
  return (
    <section id="pricing" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 md:py-28">
        <Reveal>
          <Badge variant="secondary" className="gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium">
            <Star aria-hidden className="size-4" />
            Breaking news
          </Badge>
          <h2 className="mt-8 text-4xl font-light tracking-tight md:text-6xl">
            Yes, it&apos;s{" "}
            <span className="relative inline-block font-bold">
              100% free
              <svg
                aria-hidden
                viewBox="0 0 100 20"
                preserveAspectRatio="none"
                className="absolute -bottom-4 left-0 h-4 w-full fill-none stroke-brand"
              >
                <path d="M2 12 Q50 2 98 12" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          <p className="mx-auto mt-10 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
            We believe in giving back to the community. That&apos;s why the
            entire platform is free for everyone.
          </p>
        </Reveal>
        <Reveal className="mx-auto mt-14 max-w-3xl">
          <Card className="rounded-2xl border p-8 shadow-2xl md:p-12">
            <div className="grid gap-10 text-left sm:grid-cols-2">
              {included.map(({ title, items }) => (
                <div key={title}>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <ul className="mt-5 space-y-3">
                    {items.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-muted-foreground">
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary">
                          <Check aria-hidden className="size-3 text-foreground" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <CreateBoardButton className="mt-10 h-12 px-7 text-base shadow-lg" />
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

const questions = [
  {
    question: "How does the voting system work?",
    answer:
      "Users upvote the features they want. The more votes a feature gets, the higher it ranks on the board. Each person can vote once per feature and can take the vote back.",
  },
  {
    question: "Do my users need an account?",
    answer:
      "Anyone with the link can read a board. Voting and suggesting need a free account, which keeps it to one vote per person.",
  },
  {
    question: "Is there a limit to how many feature requests I can have?",
    answer: "No. Boards and feature requests are unlimited, and free.",
  },
  {
    question: "Can I stop people from adding requests?",
    answer:
      "Yes. Every board has a switch for it. When it's off, only you can add requests and everyone else can still vote.",
  },
];

function QuestionsSection() {
  return (
    <section id="questions" className="scroll-mt-16 bg-gradient-to-b from-secondary/70 to-background">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
          Frequently asked questions
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {questions.map(({ question, answer }) => (
            <Reveal key={question} className="h-full">
              <Card className="h-full border p-6 shadow-lg shadow-primary/5">
                <h3 className="text-lg font-semibold">{question}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">{answer}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 md:pb-28">
      <Reveal>
        <Card className="rounded-2xl bg-gradient-to-r from-[#2b3050] to-primary px-6 py-16 text-center text-primary-foreground md:py-24">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Ready to build what your users really want?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/80 md:text-xl">
            Start collecting votes and shape your product roadmap today.
          </p>
          <CreateBoardButton className="mt-8 h-12 bg-white px-7 text-base text-primary hover:bg-white/90" />
        </Card>
      </Reveal>
    </section>
  );
}
