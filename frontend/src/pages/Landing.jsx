import { Link } from 'react-router-dom'
import { Images, Mail, Plane, ShieldCheck, Target, Users } from 'lucide-react'
import ShagunEnvelope from '../components/ShagunEnvelope'

const steps = [
  ['Create your event', 'Name the celebration, pick a date, and choose your link.'],
  ['Add your dreams', 'Honeymoon, first home, new furniture. Give each one a goal.'],
  ['Share with loved ones', 'Send one link on WhatsApp. Guests need no account.'],
  ['Receive meaningful gifts', 'Contributions arrive with blessings, photos and videos.'],
  ['Celebrate your dream', 'Share how it came true with everyone who helped.'],
]

const features = [
  [Target, 'Dream-based gifting', 'Several dreams in one event, each with its own goal, photo and progress.'],
  [Mail, 'Digital Shagun', 'Pick an envelope, a traditional amount like ₹501 or ₹1,001, and write a blessing.'],
  [Images, 'Memory Wall', 'Wishes, photos and short videos. You choose what appears.'],
  [Users, 'Group gifting', 'Friends pool together for one gift. Amounts stay private unless they agree.'],
  [Plane, 'Dream journey', 'Post updates when a dream comes true. Guests only hear from you if they opt in.'],
  [ShieldCheck, 'Trust built in', 'Anonymous giving, hidden amounts by default, and the fee shown before anyone pays.'],
]

export default function Landing() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-14 md:grid-cols-2 md:pt-20">
        <div>
          <h1 className="text-4xl font-bold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
            Turn every gift into a dream.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink/75">
            Celebrate life's special moments with meaningful gifts. Create your dream, invite your loved ones,
            and make memories that last forever.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/register" className="btn-primary">Create your dream</Link>
            <a href="#how" className="btn-ghost">See how it works</a>
            <Link to="/e/rahul-priya" className="btn-ghost">View a sample event</Link>
          </div>
        </div>
        <ShagunEnvelope />
      </section>

      <section id="how" className="scroll-mt-16 bg-royal-tint py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-bold">How it works</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map(([title, text], i) => (
              <li key={title} className="border-t-2 border-royal pt-4">
                <span className="font-display text-sm font-bold text-royal">Step {i + 1}</span>
                <h3 className="mt-1 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="features" className="scroll-mt-16 py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-bold">More than a payment link</h2>
          <p className="mt-3 max-w-xl text-ink/75">
            Nobody needs a sixth mixer grinder. Give your guests a way to be part of what comes next.
          </p>
          <dl className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {features.map(([Icon, title, text]) => (
              <div key={title} className="flex gap-4 border-b border-ink/10 pb-6">
                <Icon aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-royal" />
                <div>
                  <dt className="font-display text-lg font-bold">{title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink/75">{text}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-royal py-14 text-center text-white">
        <h2 className="text-3xl font-bold">Start with the dream you'd tell a friend about.</h2>
        <Link to="/register" className="btn mt-6 bg-white text-royal hover:bg-royal-tint">Create your dream</Link>
      </section>
    </>
  )
}
