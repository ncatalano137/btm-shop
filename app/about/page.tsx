import Link from 'next/link'

export const metadata = {
  title: 'About — BTM',
  description: 'The story behind Bigger Than Me.',
}

const values = [
  {
    label: 'Heart',
    body: 'Every decision we make comes from a place of genuine care — for the people wearing our clothes, for the community around us, and for what we stand for.',
  },
  {
    label: 'Faith',
    body: "BTM was built on the belief that something bigger is at work. The cross in our logo isn't decoration. It's a reminder.",
  },
  {
    label: 'Humility',
    body: "Real purpose doesn't need to be loud. We don't chase trends or clout. We build with intention and let the work speak.",
  },
]

export default function AboutPage() {
  return (
    <div className="pt-28 pb-20 px-6 md:px-10">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <p className="text-xs tracking-[0.4em] uppercase text-btm-gold mb-4">Our Story</p>
          <h1 className="font-display leading-none text-btm-cream" style={{ fontSize: 'clamp(3.5rem, 10vw, 8rem)' }}>
            BIGGER<br />THAN<br /><span className="text-btm-gold">ME.</span>
          </h1>
        </div>

        {/* Origin */}
        <div className="space-y-6 text-btm-muted leading-relaxed max-w-2xl mb-20">
          <p className="text-btm-cream text-lg">
            We didn&apos;t create BTM to be a trend.
            We created it with purpose.
          </p>
          <p>
            BTM — Bigger Than Me — started as a reminder. A reminder that your battles
            don&apos;t define you, that someone out there is fighting even harder, and
            that life is bigger than any one moment, any one ego, any one person.
          </p>
          <p>
            Every piece we make stands for something. Heart over hype. Faith over fear.
            Humility over ego. We built BTM for those who carry more than just their name.
          </p>
          <p>
            This isn&apos;t just clothing. It&apos;s a movement.{' '}
            <span className="text-btm-gold">#Goddid</span>
          </p>
        </div>

        {/* Values */}
        <div className="border-t border-white/5 pt-16">
          <p className="text-xs tracking-[0.4em] uppercase text-btm-gold mb-10">
            What We Stand For
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v) => (
              <div key={v.label} className="space-y-3">
                <h3 className="font-display text-3xl tracking-widest text-btm-cream">
                  {v.label.toUpperCase()}
                </h3>
                <div className="w-8 h-px bg-btm-gold" />
                <p className="text-btm-muted text-sm leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <Link
            href="/shop"
            className="inline-block px-12 py-4 bg-btm-gold text-btm-black font-display text-xl tracking-widest hover:bg-btm-gold/90 transition-colors"
          >
            SHOP THE BRAND
          </Link>
        </div>

      </div>
    </div>
  )
}
