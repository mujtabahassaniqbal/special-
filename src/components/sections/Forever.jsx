import { forever } from '../../data/content.js'
import Section from '../layout/Section.jsx'
import Ambience from '../effects/Ambience.jsx'
import Reveal from '../ui/Reveal.jsx'
import Words from '../ui/Words.jsx'
import NightGarden from '../art/NightGarden.jsx'

function Moon() {
  return (
    <div className="absolute top-20 right-[6%] size-28 lg:top-28 lg:right-[14%] lg:size-52" aria-hidden="true">
      <div className="absolute -inset-[70%] rounded-full bg-[radial-gradient(circle,rgb(255_240_214/0.32),transparent_65%)]" />
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_32%,#fffaf0,#f6e3c4_65%,#e2c79e)] shadow-[0_0_70px_rgb(255_233_196/0.55)]" />
      {['top-[22%] left-[56%] size-[17%]', 'top-[54%] left-[28%] size-[23%]', 'top-[64%] left-[64%] size-[11%]', 'top-[30%] left-[24%] size-[9%]'].map((c) => (
        <div key={c} className={`absolute rounded-full bg-[#dcc096]/40 ${c}`} />
      ))}
    </div>
  )
}

export default function Forever() {
  return (
    <Section id="forever" className="bg-[linear-gradient(#241733_0%,#38224a_35%,#5c3a63_68%,#96607f_100%)] text-cream">
      <Moon />
      <Ambience stars={90} glows={14} petals={5} glow="#FFF0D0" colors={['#EAB8C8', '#CDBCE6']} />
      <div className="relative mx-auto max-w-6xl px-6 pt-60 lg:px-20 lg:pt-64">
        <Words
          lines={[
            { text: forever.heading[0], className: 'type-lead' },
            { text: forever.heading[1], className: 'type-title mt-1 text-[#f3e2c6]' },
          ]}
        />

        <Reveal as="p" className="mt-20 type-heading text-rose-soft lg:mt-32">
          {forever.lead}
        </Reveal>
        <ul className="mt-6 lg:columns-2 lg:gap-20">
          {forever.dreams.map((d) => (
            <Reveal as="li" key={d} amount={0.8} className="break-inside-avoid border-t border-cream/20 py-5 type-letter leading-[1.5] lg:text-[1.375rem]">
              {d}
            </Reveal>
          ))}
        </ul>

        <Words as="p" stagger={0.045} lines={[forever.closing]} className="type-statement mx-auto mt-28 max-w-[25ch] text-center text-balance lg:mt-44" />
      </div>
      <NightGarden className="relative mt-16 -mb-px block h-[62svh] max-h-[36rem] min-h-96 w-full pb-0 lg:mt-24" />
      <div className="relative h-24 bg-[#2a1730] lg:h-20" />
    </Section>
  )
}
