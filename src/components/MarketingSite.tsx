import type { FC } from 'react';
import {
  ArrowUp,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  LayoutGrid,
  Layers,
  Moon,
  Plus,
  Sun,
  TrendingUp,
} from 'lucide-react';
import { FAQ_ITEMS } from '../data/mockData';
import type { ScreenId, ThemeMode } from '../types';

interface MarketingSiteProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenApp: (screen: ScreenId) => void;
}

export const MarketingSite: FC<MarketingSiteProps> = ({
  theme,
  onToggleTheme,
  onOpenApp,
}) => {
  return (
    <div
      id="top"
      className="min-h-screen overflow-x-clip bg-white text-[#1d1d1f] transition-colors duration-200 dark:bg-black dark:text-[#f5f5f7]"
    >
      {/* Apple Frosted Glass Sticky Navbar */}
      <div className="sticky top-0 z-50 border-b border-black/8 bg-white/80 backdrop-blur-xl backdrop-saturate-180 dark:border-white/10 dark:bg-[#161618]/80">
        <header className="mx-auto flex h-[54px] w-[min(1120px,calc(100%-32px))] items-center justify-between gap-6">
          <a
            href="#top"
            aria-label="Assignify home"
            className="inline-flex items-center gap-2.5 text-[17px] font-semibold tracking-[-0.025em]"
          >
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-[#007aff] to-[#5856d6] text-white shadow-[0_2px_8px_rgba(0,122,255,0.28)]">
              <Check className="h-4 w-4 stroke-[2.5]" />
            </span>
            Assignify
          </a>

          <nav
            aria-label="Website navigation"
            className="hidden items-center gap-7 text-[13px] text-[#6e6e73] md:flex dark:text-[#a1a1a6]"
          >
            <a href="#features" className="transition-colors hover:text-[#1d1d1f] dark:hover:text-white">
              Features
            </a>
            <a href="#how" className="transition-colors hover:text-[#1d1d1f] dark:hover:text-white">
              How it works
            </a>
            <a href="#templates-web" className="transition-colors hover:text-[#1d1d1f] dark:hover:text-white">
              Templates
            </a>
            <a href="#faq" className="transition-colors hover:text-[#1d1d1f] dark:hover:text-white">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle appearance"
              title="Toggle Light / Dark mode"
              className="grid h-[34px] w-[34px] cursor-pointer place-items-center rounded-full text-[#6e6e73] transition-colors hover:bg-black/6 hover:text-[#1d1d1f] dark:text-[#a1a1a6] dark:hover:bg-white/10 dark:hover:text-white"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href="#templates-web"
              className="hidden min-h-[34px] items-center justify-center rounded-full border border-[#0071e3] px-4 text-[13px] font-medium text-[#0071e3] transition-colors hover:bg-[#0071e3]/10 sm:inline-flex dark:border-[#2997ff] dark:text-[#2997ff]"
            >
              Templates
            </a>
            <button
              type="button"
              onClick={() => onOpenApp('welcome')}
              className="inline-flex min-h-[34px] cursor-pointer items-center justify-center rounded-full bg-[#0071e3] px-4 text-[13px] font-medium text-white transition-all hover:bg-[#0077ed] active:scale-[0.97] dark:bg-[#2997ff] dark:text-black dark:hover:bg-[#47a6ff]"
            >
              Open App
            </button>
          </div>
        </header>
      </div>

      <main>
        {/* Hero Section */}
        <section className="bg-[radial-gradient(900px_420px_at_50%_-10%,rgba(0,122,255,0.08),transparent_70%)] py-14 md:py-20">
          <div className="mx-auto grid w-[min(1120px,calc(100%-32px))] grid-cols-1 items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#007aff]/10 px-3 py-1 text-xs font-semibold tracking-[-0.01em] text-[#0071e3] dark:bg-[#0a84ff]/20 dark:text-[#2997ff]">
                Designed for calm focus
              </span>
              <h1 className="mt-5 mb-4 max-w-[620px] text-[42px] leading-[1.04] font-bold tracking-[-0.045em] sm:text-[56px] lg:text-[68px]">
                Make every deadline a{' '}
                <em className="bg-gradient-to-br from-[#0071e3] via-[#5856d6] to-[#af52de] bg-clip-text not-italic text-transparent">
                  clear next step.
                </em>
              </h1>
              <p className="m-0 max-w-[520px] text-[17px] leading-[1.55] tracking-[-0.015em] text-[#6e6e73] sm:text-[18px] dark:text-[#a1a1a6]">
                Assignify brings schoolwork, personal routines, and team projects into one refined
                workspace—so you spend less time organizing and more time finishing.
              </p>
              <div className="mt-7 mb-4 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onOpenApp('home')}
                  className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-full bg-[#0071e3] px-6 text-[15px] font-medium text-white transition-all hover:bg-[#0077ed] active:scale-[0.97] dark:bg-[#2997ff] dark:text-black dark:hover:bg-[#47a6ff]"
                >
                  Try the live app
                </button>
                <a
                  href="#how"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#0071e3] px-6 text-[15px] font-medium text-[#0071e3] transition-colors hover:bg-[#0071e3]/10 dark:border-[#2997ff] dark:text-[#2997ff]"
                >
                  See how it works
                </a>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#86868b]">
                <span>Interactive TypeScript &amp; iOS prototype</span>
                <span>·</span>
                <span>Light &amp; Dark mode ready</span>
              </div>
            </div>

            {/* Apple Hardware Stage */}
            <div
              aria-label="Assignify product preview"
              className="group relative min-h-[470px] overflow-hidden rounded-[32px] border border-black/8 bg-[#f5f5f7] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.04)] sm:min-h-[540px] sm:p-9 dark:border-white/10 dark:bg-[#111113]"
            >
              <div className="pointer-events-none absolute -top-20 -right-20 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(0,122,255,0.16)_0%,rgba(88,86,214,0.08)_45%,transparent_72%)]" />

              {/* macOS Window Card */}
              <div className="relative w-[94%] rounded-[22px] border border-black/8 bg-white p-4 shadow-[0_14px_38px_rgba(0,0,0,0.08)] transition-transform duration-300 group-hover:-translate-y-1 sm:w-[88%] sm:p-5 dark:border-white/10 dark:bg-[#1c1c1e] dark:shadow-[0_14px_40px_rgba(0,0,0,0.5)]">
                <div className="mb-3.5 flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                </div>
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] font-semibold tracking-[0.04em] text-[#86868b] uppercase">
                      Thursday, July 23
                    </span>
                    <b className="mt-0.5 block text-[16px] font-bold tracking-[-0.025em]">
                      Good morning, Jem
                    </b>
                  </div>
                  <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#007aff] to-[#5856d6] text-xs font-bold text-white">
                    JU
                  </div>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-[#1d1d1f] to-[#2c2c2e] p-4 text-white dark:from-[#0a84ff] dark:to-[#5856d6]">
                  <span className="text-[10px] font-semibold tracking-[0.04em] text-white/70 uppercase">
                    Weekly momentum
                  </span>
                  <strong className="mt-1 mb-3 block text-[15px] leading-[1.3] font-semibold tracking-[-0.02em]">
                    5 of 7 priority tasks
                    <br />
                    are already done.
                  </strong>
                  <div className="h-[5px] overflow-hidden rounded-full bg-white/25">
                    <i className="block h-full w-[68%] rounded-full bg-white" />
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {[
                    { name: 'Academic', sub: '14 subjects · 3 due', dot: 'bg-[#007aff]' },
                    { name: 'Personal', sub: '5 routines · 2 today', dot: 'bg-[#34c759]' },
                    { name: 'Business', sub: '4 projects · 1 due', dot: 'bg-[#ff9500]' },
                    { name: 'Other', sub: 'Flexible lists', dot: 'bg-[#af52de]' },
                  ].map((space) => (
                    <div
                      key={space.name}
                      className="rounded-[14px] border border-black/6 bg-[#f5f5f7] p-2.5 dark:border-white/8 dark:bg-[#2c2c2e]/70"
                    >
                      <div className={`mb-2 h-2 w-2 rounded-full ${space.dot}`} />
                      <b className="block text-xs font-semibold tracking-[-0.015em]">{space.name}</b>
                      <span className="text-[10px] text-[#6e6e73] dark:text-[#a1a1a6]">{space.sub}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating iPhone Card */}
              <div className="absolute right-3 bottom-4 w-[172px] rounded-[32px] border-[6px] border-[#1d1d1f] bg-[#f2f2f7] p-2.5 pb-3.5 shadow-[0_28px_70px_rgba(0,0,0,0.2)] transition-transform duration-300 group-hover:-translate-y-1.5 sm:right-5 sm:bottom-6 sm:w-[208px] dark:bg-black">
                <div className="mx-auto mb-3 h-3.5 w-14 rounded-full bg-black" aria-hidden="true" />
                <div className="rounded-[14px] bg-gradient-to-br from-[#007aff] to-[#5856d6] p-3 text-white">
                  <span className="text-[9px] font-semibold tracking-[0.04em] text-white/75 uppercase">
                    Weekly momentum
                  </span>
                  <strong className="mt-0.5 mb-2 block text-xs font-semibold">
                    You’re on track.
                  </strong>
                  <div className="h-1 overflow-hidden rounded-full bg-white/25">
                    <i className="block h-full w-[68%] rounded-full bg-white" />
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-2 rounded-xl bg-white p-2 shadow-xs dark:bg-[#1c1c1e]">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[#ff3b30]/12 text-[11px] font-bold text-[#ff3b30]">
                    ∑
                  </span>
                  <div className="min-w-0">
                    <b className="block truncate text-[10px] font-semibold">Math activity 1</b>
                    <span className="block text-[9px] text-[#6e6e73] dark:text-[#a1a1a6]">Today · 4:30 PM</span>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-2 rounded-xl bg-white p-2 shadow-xs dark:bg-[#1c1c1e]">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[#007aff]/12 text-[10px] font-bold text-[#007aff]">
                    &lt;/&gt;
                  </span>
                  <div className="min-w-0">
                    <b className="block truncate text-[10px] font-semibold">Programming prototype</b>
                    <span className="block text-[9px] text-[#6e6e73] dark:text-[#a1a1a6]">Tomorrow · 45 min</span>
                  </div>
                </div>
              </div>

              {/* Floating Frosted Notification */}
              <div className="absolute bottom-5 left-4 flex items-center gap-2.5 rounded-2xl border border-black/8 bg-white/85 px-3.5 py-2.5 text-[11px] text-[#6e6e73] shadow-[0_12px_32px_rgba(0,0,0,0.1)] backdrop-blur-xl sm:bottom-7 sm:left-6 dark:border-white/10 dark:bg-[#1c1c1e]/85 dark:text-[#a1a1a6]">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#34c759] text-white">
                  <Check className="h-3.5 w-3.5 stroke-[2.6]" />
                </span>
                <div>
                  <b className="block text-xs font-semibold text-[#1d1d1f] dark:text-white">
                    Task submitted
                  </b>
                  Everything stays in one place
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Strip */}
        <section className="border-y border-black/8 bg-[#fbfbfd] dark:border-white/10 dark:bg-[#111113]">
          <div className="mx-auto grid min-h-[76px] w-[min(1120px,calc(100%-32px))] grid-cols-2 items-center gap-4 py-4 md:grid-cols-[1.5fr_repeat(4,1fr)] md:py-0">
            <span className="col-span-2 text-xs font-medium text-[#86868b] md:col-span-1">
              Built around the work you already do
            </span>
            {[
              { label: 'Assignments', Icon: Check },
              { label: 'Subjects', Icon: BookOpen },
              { label: 'Templates', Icon: LayoutGrid },
              { label: 'Progress', Icon: Clock },
            ].map(({ label, Icon }) => (
              <div key={label} className="flex items-center gap-2.5 text-[13px] font-semibold tracking-[-0.015em]">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#007aff]/10 text-[#007aff] dark:bg-[#0a84ff]/20 dark:text-[#2997ff]">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                {label}
              </div>
            ))}
          </div>
        </section>

        {/* Features Bento Grid */}
        <section id="features" className="py-20 md:py-26">
          <div className="mx-auto w-[min(1120px,calc(100%-32px))]">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#007aff]/10 px-3 py-1 text-xs font-semibold text-[#0071e3] dark:bg-[#0a84ff]/20 dark:text-[#2997ff]">
                  Everything in one loop
                </span>
                <h2 className="mt-3.5 mb-0 text-[34px] leading-[1.07] font-bold tracking-[-0.04em] sm:text-[48px]">
                  Less remembering.
                  <br />
                  More finishing.
                </h2>
              </div>
              <p className="m-0 max-w-[400px] text-[15px] leading-[1.6] text-[#6e6e73] dark:text-[#a1a1a6]">
                Assignify connects planning, prioritizing, and submitting so every task has a clear
                place and a visible finish line.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-[1.18fr_0.91fr_0.91fr]">
              <article className="relative flex min-h-[380px] flex-col overflow-hidden rounded-[26px] border border-white/10 bg-[#1d1d1f] p-7 text-[#f5f5f7] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(0,0,0,0.16)] md:col-span-2 lg:col-span-1 lg:row-span-2 lg:min-h-[476px]">
                <div className="pointer-events-none absolute -top-14 -right-14 h-[260px] w-[260px] rounded-full bg-[radial-gradient(circle,rgba(10,132,255,0.28)_0%,transparent_70%)]" />
                <span className="text-[11px] font-semibold tracking-[0.05em] text-[#a1a1a6] uppercase">
                  01 · Organize
                </span>
                <div className="mt-12 mb-4 grid h-11 w-11 place-items-center rounded-[13px] bg-[#0a84ff]/20 text-[#2997ff]">
                  <LayoutGrid className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-[21px] leading-[1.22] font-semibold tracking-[-0.03em]">
                  One workspace for every kind of responsibility.
                </h3>
                <p className="m-0 text-sm leading-[1.55] text-[#a1a1a6]">
                  Separate school, personal, business, and flexible tasks without ever losing the
                  full picture.
                </p>
                <div className="mt-auto grid grid-cols-2 gap-2.5 pt-7">
                  {[
                    { name: 'Academic', dot: 'bg-[#0a84ff]' },
                    { name: 'Personal', dot: 'bg-[#30d158]' },
                    { name: 'Business', dot: 'bg-[#ff9f0a]' },
                    { name: 'Other', dot: 'bg-[#bf5af2]' },
                  ].map((s) => (
                    <span
                      key={s.name}
                      className="flex items-center gap-2 rounded-[14px] border border-white/10 bg-white/7 px-3.5 py-3 text-xs font-semibold text-[#f5f5f7]"
                    >
                      <i className={`h-2 w-2 rounded-full ${s.dot}`} />
                      {s.name}
                    </span>
                  ))}
                </div>
              </article>

              <article className="flex min-h-[230px] flex-col rounded-[26px] border border-black/8 bg-gradient-to-br from-white to-[#007aff]/8 p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] dark:border-white/10 dark:from-[#1c1c1e] dark:to-[#0a84ff]/15">
                <span className="text-[11px] font-semibold tracking-[0.05em] text-[#86868b] uppercase">
                  02 · Prioritize
                </span>
                <div className="mt-10 mb-4 grid h-11 w-11 place-items-center rounded-[13px] bg-[#007aff]/12 text-[#007aff] dark:bg-[#0a84ff]/20 dark:text-[#2997ff]">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-[21px] leading-[1.22] font-semibold tracking-[-0.03em]">
                  Know what needs attention now.
                </h3>
                <p className="m-0 text-sm leading-[1.55] text-[#6e6e73] dark:text-[#a1a1a6]">
                  Due dates, urgency cues, and live momentum give you calm daily focus.
                </p>
              </article>

              <article className="flex min-h-[230px] flex-col rounded-[26px] border border-black/8 bg-gradient-to-br from-white to-[#5856d6]/8 p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] dark:border-white/10 dark:from-[#1c1c1e] dark:to-[#5e5ce6]/15">
                <span className="text-[11px] font-semibold tracking-[0.05em] text-[#86868b] uppercase">
                  03 · Build
                </span>
                <div className="mt-10 mb-4 grid h-11 w-11 place-items-center rounded-[13px] bg-[#5856d6]/12 text-[#5856d6] dark:bg-[#5e5ce6]/20 dark:text-[#9f9dff]">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-[21px] leading-[1.22] font-semibold tracking-[-0.03em]">
                  Start from a proven template.
                </h3>
                <p className="m-0 text-sm leading-[1.55] text-[#6e6e73] dark:text-[#a1a1a6]">
                  Turn big assignments into editable milestones in a single tap.
                </p>
              </article>

              <article className="flex min-h-[230px] flex-col rounded-[26px] border border-black/8 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] dark:border-white/10 dark:bg-[#1c1c1e]">
                <span className="text-[11px] font-semibold tracking-[0.05em] text-[#86868b] uppercase">
                  04 · Submit
                </span>
                <div className="mt-10 mb-4 grid h-11 w-11 place-items-center rounded-[13px] bg-[#007aff]/12 text-[#007aff] dark:bg-[#0a84ff]/20 dark:text-[#2997ff]">
                  <ArrowUp className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-[21px] leading-[1.22] font-semibold tracking-[-0.03em]">
                  Attach, review, and submit.
                </h3>
                <p className="m-0 text-sm leading-[1.55] text-[#6e6e73] dark:text-[#a1a1a6]">
                  Keep the brief, work files, private notes, and status together.
                </p>
              </article>

              <article className="flex min-h-[230px] flex-col rounded-[26px] border border-black/8 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] dark:border-white/10 dark:bg-[#1c1c1e]">
                <span className="text-[11px] font-semibold tracking-[0.05em] text-[#86868b] uppercase">
                  05 · Track
                </span>
                <div className="mt-10 mb-4 grid h-11 w-11 place-items-center rounded-[13px] bg-[#007aff]/12 text-[#007aff] dark:bg-[#0a84ff]/20 dark:text-[#2997ff]">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-[21px] leading-[1.22] font-semibold tracking-[-0.03em]">
                  See momentum build.
                </h3>
                <p className="m-0 text-sm leading-[1.55] text-[#6e6e73] dark:text-[#a1a1a6]">
                  Clear progress rings turn a busy week into a plan you can trust.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how" className="bg-[#f5f5f7] py-20 md:py-26 dark:bg-[#111113]">
          <div className="mx-auto w-[min(1120px,calc(100%-32px))]">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#007aff]/10 px-3 py-1 text-xs font-semibold text-[#0071e3] dark:bg-[#0a84ff]/20 dark:text-[#2997ff]">
                  How Assignify works
                </span>
                <h2 className="mt-3.5 mb-0 text-[34px] leading-[1.07] font-bold tracking-[-0.04em] sm:text-[48px]">
                  Three small moves.
                  <br />A much calmer week.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenApp('home')}
                className="inline-flex min-h-[46px] w-fit cursor-pointer items-center justify-center rounded-full bg-[#0071e3] px-6 text-[15px] font-medium text-white transition-all hover:bg-[#0077ed] active:scale-[0.97] dark:bg-[#2997ff] dark:text-black"
              >
                Walk through the app
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  step: 'STEP 01',
                  title: 'Capture the task',
                  desc: 'Add the assignment, space, and due date before it slips out of view.',
                  Icon: Plus,
                },
                {
                  step: 'STEP 02',
                  title: 'Shape the plan',
                  desc: 'Use a ready-made template or break the work into realistic milestones.',
                  Icon: Layers,
                },
                {
                  step: 'STEP 03',
                  title: 'Finish with confidence',
                  desc: 'Attach your work, submit it cleanly, and watch weekly momentum update.',
                  Icon: Check,
                },
              ].map(({ step, title, desc, Icon }) => (
                <article
                  key={step}
                  className="rounded-[24px] border border-black/8 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm dark:border-white/10 dark:bg-[#1c1c1e]"
                >
                  <div className="flex items-center justify-between text-xs font-semibold tracking-[0.04em] text-[#0071e3] dark:text-[#2997ff]">
                    <span>{step}</span>
                    <span className="grid h-9 w-9 place-items-center rounded-[11px] bg-[#007aff]/10 text-[#007aff] dark:bg-[#0a84ff]/20 dark:text-[#2997ff]">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="mt-6 mb-2 text-[21px] font-semibold tracking-[-0.025em]">{title}</h3>
                  <p className="m-0 text-sm leading-[1.58] text-[#6e6e73] dark:text-[#a1a1a6]">{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Templates Showcase */}
        <section id="templates-web" className="py-20 md:py-26">
          <div className="mx-auto grid w-[min(1120px,calc(100%-32px))] grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div
              aria-label="Assignment template previews"
              className="group relative min-h-[430px] overflow-hidden rounded-[32px] border border-black/8 bg-[#f5f5f7] p-6 sm:min-h-[460px] sm:p-8 dark:border-white/10 dark:bg-[#111113]"
            >
              <article className="absolute top-8 left-5 w-[80%] rounded-[20px] border border-black/8 bg-white p-5 shadow-[0_14px_34px_rgba(0,0,0,0.08)] transition-transform duration-300 group-hover:-translate-y-1 sm:left-8 sm:w-[68%] dark:border-white/10 dark:bg-[#1c1c1e]">
                <small className="inline-block rounded-full bg-[#007aff]/12 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.05em] text-[#007aff]">
                  ACADEMIC
                </small>
                <b className="mt-2.5 mb-1 block text-base font-semibold tracking-[-0.02em]">
                  Research paper sprint
                </b>
                <p className="m-0 text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                  8 editable milestones · citations included
                </p>
              </article>

              <article className="absolute top-[156px] right-5 w-[80%] rounded-[20px] border border-black/8 bg-white p-5 shadow-[0_14px_34px_rgba(0,0,0,0.08)] transition-transform duration-300 group-hover:-translate-y-0.5 sm:right-7 sm:w-[68%] dark:border-white/10 dark:bg-[#1c1c1e]">
                <small className="inline-block rounded-full bg-[#5856d6]/12 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.05em] text-[#5856d6]">
                  TEAMWORK
                </small>
                <b className="mt-2.5 mb-1 block text-base font-semibold tracking-[-0.02em]">
                  Group project
                </b>
                <p className="m-0 text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                  Roles, handoffs, and checkpoints
                </p>
              </article>

              <article className="absolute bottom-8 left-7 w-[80%] rounded-[20px] border border-black/8 bg-white p-5 shadow-[0_14px_34px_rgba(0,0,0,0.08)] sm:left-14 sm:w-[68%] dark:border-white/10 dark:bg-[#1c1c1e]">
                <small className="inline-block rounded-full bg-[#34c759]/14 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.05em] text-[#248a3d] dark:text-[#30d158]">
                  STUDY
                </small>
                <b className="mt-2.5 mb-1 block text-base font-semibold tracking-[-0.02em]">
                  Exam preparation
                </b>
                <p className="m-0 text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                  10-day focused review plan
                </p>
              </article>
            </div>

            <div>
              <span className="inline-flex items-center rounded-full bg-[#007aff]/10 px-3 py-1 text-xs font-semibold text-[#0071e3] dark:bg-[#0a84ff]/20 dark:text-[#2997ff]">
                Start with structure
              </span>
              <h2 className="mt-3.5 mb-4 text-[34px] leading-[1.07] font-bold tracking-[-0.04em] sm:text-[46px]">
                Templates that understand the assignment.
              </h2>
              <p className="m-0 text-[15px] leading-[1.65] text-[#6e6e73] dark:text-[#a1a1a6]">
                Skip the blank page. Pick a ready-made workflow, personalize the steps, and move
                from “I should start” to knowing exactly what comes next.
              </p>
              <div className="my-6 grid gap-3">
                {[
                  'Research paper milestones',
                  'Exam preparation plans',
                  'Group project roles',
                  'Weekly reset routines',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm font-medium">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-[#007aff]/12 text-[#007aff] dark:bg-[#0a84ff]/20 dark:text-[#2997ff]">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onOpenApp('templates')}
                className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-full bg-[#0071e3] px-6 text-[15px] font-medium text-white transition-all hover:bg-[#0077ed] active:scale-[0.97] dark:bg-[#2997ff] dark:text-black"
              >
                Browse templates
              </button>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-[#f5f5f7] py-20 md:py-26 dark:bg-[#111113]">
          <div className="mx-auto grid w-[min(1120px,calc(100%-32px))] grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#007aff]/10 px-3 py-1 text-xs font-semibold text-[#0071e3] dark:bg-[#0a84ff]/20 dark:text-[#2997ff]">
                Questions, answered
              </span>
              <h2 className="mt-3.5 mb-0 text-[34px] leading-[1.07] font-bold tracking-[-0.04em] sm:text-[48px]">
                Good to know.
              </h2>
            </div>

            <div className="border-t border-black/10 dark:border-white/10">
              {FAQ_ITEMS.map((item) => (
                <details
                  key={item.question}
                  open={item.defaultOpen}
                  className="group border-b border-black/10 py-5 dark:border-white/10"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-semibold tracking-[-0.015em]">
                    {item.question}
                    <span className="text-xl font-normal text-[#86868b] transition-transform group-open:rotate-45 group-open:text-[#0071e3]">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 mr-8 mb-0 text-sm leading-[1.65] text-[#6e6e73] dark:text-[#a1a1a6]">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-12 pb-22">
          <div className="mx-auto w-[min(1120px,calc(100%-32px))]">
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#1d1d1f] px-6 py-16 text-center text-[#f5f5f7] sm:px-12">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_300px_at_50%_0%,rgba(0,122,255,0.28),transparent_70%)]" />
              <h2 className="relative mx-auto mb-3.5 max-w-[640px] text-[34px] leading-[1.06] font-bold tracking-[-0.04em] sm:text-[52px]">
                Your next deadline can feel lighter.
              </h2>
              <p className="relative mx-auto mb-7 max-w-[480px] text-base leading-relaxed text-[#a1a1a6]">
                Open the interactive Assignify app and turn what is due into what comes next.
              </p>
              <button
                type="button"
                onClick={() => onOpenApp('welcome')}
                className="relative inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-full bg-white px-7 text-[15px] font-medium text-[#1d1d1f] transition-all hover:bg-[#f5f5f7] active:scale-[0.97]"
              >
                Open Assignify
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/8 bg-[#f5f5f7] py-7 dark:border-white/10 dark:bg-[#111113]">
        <div className="mx-auto flex w-[min(1120px,calc(100%-32px))] flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-[16px] font-semibold tracking-[-0.025em]"
          >
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-[#007aff] to-[#5856d6] text-white">
              <Check className="h-4 w-4 stroke-[2.5]" />
            </span>
            Assignify
          </a>
          <p className="m-0 text-xs text-[#86868b]">
            Make room for the work that matters. © 2026 Assignify.
          </p>
          <div className="flex gap-5 text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
            <a href="#features" className="hover:text-[#1d1d1f] dark:hover:text-white">
              Features
            </a>
            <a href="#templates-web" className="hover:text-[#1d1d1f] dark:hover:text-white">
              Templates
            </a>
            <a href="#top" className="hover:text-[#1d1d1f] dark:hover:text-white">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
