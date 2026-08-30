import { ArrowRight, CheckCircle2, Clock3 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const currentFocus = [
  'Core wholesale workflow',
  'Product usability and mobile experience',
  'A reliable deployment foundation',
];

const publishedAtLaunch = [
  'Pilot and onboarding availability',
  'Official contact and support channels',
  'Privacy, terms and market coverage',
];

export const LaunchSection = () => (
  <section id="mvp-status" className="section-shell bg-[#f8f7f4]">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_30px_90px_-50px_rgba(15,23,42,0.35)]">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-7 sm:p-10 lg:p-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-orange-700">
              <Clock3 className="h-4 w-4" />
              MVP status
            </div>
            <h2 className="mt-7 max-w-2xl text-4xl font-extrabold leading-tight tracking-[-0.035em] text-slate-950 sm:text-5xl">
              Focused now. Ready to grow after validation.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              MPANGO is in active product development. This website communicates the intended experience; final launch details, pilot access and official support channels will be published when they are confirmed.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-[52px] rounded-full px-7 font-bold">
                <a href="#platform">
                  Review the platform
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-[52px] rounded-full border-slate-300 px-7 font-bold">
                <a href="#home">Back to top</a>
              </Button>
            </div>
          </div>

          <div className="grid gap-px bg-slate-200 sm:grid-cols-2 lg:grid-cols-1">
            <div className="bg-slate-950 p-7 text-white sm:p-9 lg:p-10">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-300">Current focus</p>
              <ul className="mt-6 space-y-4">
                {currentFocus.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-orange-50 p-7 sm:p-9 lg:p-10">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-700">Published at launch</p>
              <ul className="mt-6 space-y-4">
                {publishedAtLaunch.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-orange-950/75">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
