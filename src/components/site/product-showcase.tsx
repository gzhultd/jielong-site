import { BrowserFrame } from "@/components/site/browser-frame";
import { ScreenshotFrame } from "@/components/site/screenshot-frame";
import { getDict, type Locale } from "@/lib/i18n";

const merchantSrc = [
  "/screenshots/merchant-summary.jpg",
  "/screenshots/merchant-orders.jpg",
  "/screenshots/merchant-editor.jpg",
  "/screenshots/merchant-products.jpg",
];
const buyerSrc = [
  "/screenshots/buyer-campaign.jpg",
  "/screenshots/buyer-cart.jpg",
  "/screenshots/buyer-checkout.jpg",
  "/screenshots/buyer-pay.jpg",
];

export function ProductShowcase({ lang }: { lang: Locale }) {
  const { showcase } = getDict(lang);
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-lime-100 via-amber-50 to-emerald-100 py-20 sm:py-24">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            {showcase.title}
          </h2>
          <p className="mt-4 text-lg text-slate-700">{showcase.body}</p>
        </div>

        <div className="mt-14">
          <h3 className="text-xl font-semibold text-slate-950">{showcase.merchantHeading}</h3>
          <p className="mt-2 max-w-2xl text-slate-700">{showcase.merchantBody}</p>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            {showcase.merchantShots.map((shot, i) => (
              <figure key={merchantSrc[i]}>
                <BrowserFrame src={merchantSrc[i]} alt={shot.alt} width={1600} height={1200} />
                <figcaption className="mt-3 text-sm text-slate-700">{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-xl font-semibold text-slate-950">{showcase.buyerHeading}</h3>
          <p className="mt-2 max-w-2xl text-slate-700">{showcase.buyerBody}</p>
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {showcase.buyerShots.map((shot, i) => (
              <figure key={buyerSrc[i]}>
                <ScreenshotFrame
                  src={buyerSrc[i]}
                  alt={shot.alt}
                  width={780}
                  height={1688}
                  className="mx-auto w-full max-w-[220px]"
                />
                <figcaption className="mx-auto mt-3 max-w-[220px] text-center text-sm text-slate-700">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
