import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import DescriptionBlocks from '@/components/DescriptionBlocks'
import type { PolicySection } from '@/lib/privacy'
import type { DescriptionBlock } from '@/lib/portfolio'

export const metadata: Metadata = {
  title: 'GAINZ Privacy Policy',
  description: 'How GAINZ handles your data.',
}

const p = (text: string): DescriptionBlock => ({ t: 'p', text })
const ul = (...items: string[]): DescriptionBlock => ({ t: 'ul', items })

const sections: PolicySection[] = [
  {
    title: 'What GAINZ is',
    blocks: [
      p('GAINZ is a fitness app for adults aged 18 and over: it shows your steps and rides, draws the routes you record and has a photo and video feed about sport. The feed is built on decentralized communication (Nostr). We build and maintain the app; we do not run a server that stores your fitness data, your photos or your account.'),
    ],
  },
  {
    title: 'Health data',
    blocks: [
      p('If you connect Health Connect, GAINZ reads the following, only to show it to you in the app:'),
      ul('Steps', 'Distance', 'Exercise sessions, such as bike rides', 'Nutrition: calories and protein of today, only if you choose “Show my food”'),
      p('GAINZ only reads; it writes nothing into Health Connect. This data stays on your phone. It is not sent to us or to anyone else, not used for advertising and not sold. You can withdraw access at any time in Health Connect. The use of information received from Health Connect adheres to the Health Connect Permissions policy, including the Limited Use requirements.'),
    ],
  },
  {
    title: 'Location',
    blocks: [
      p('Precise location is used when you record a walk, run or ride, and when you tap “I am here now” to pin your gym. During a recording the location keeps being read while the screen is off or you use another app; Android shows a notification the whole time, and reading stops when you finish.'),
      p('Your routes and your gym pin are stored on your phone only. They are not backed up and not shared. You can delete them in the app.'),
      ul(
        'The map comes from OpenFreeMap (OpenStreetMap data). Its server sees your IP address and which area of the map is requested.',
        'When you search for your gym, the text you type goes to the address search of your phone, which on most Android phones is run by Google.',
      ),
    ],
  },
  {
    title: 'Gym machines',
    blocks: [
      p('If you connect a treadmill or gym bike, GAINZ uses the “nearby devices” (Bluetooth) permission to find it and to read distance, time, speed and calories from it. That workout is stored on your phone only.'),
    ],
  },
  {
    title: 'Logged sets',
    blocks: [
      p('Sets you log yourself (exercise, reps, weight and rest time) are stored on your phone only. They are not sent to us or to anyone else and not used for advertising.'),
    ],
  },
  {
    title: 'The feed and your account',
    blocks: [
      p('Your account is a key that is created and stored on your phone. There is no email-and-password account. “Look around first” creates such a key without asking anything about you.'),
      p('What you publish (your profile, photos, videos, comments and likes) is public. It travels to independent relays and media hosts, run by others, including services operated by Primal. They see your IP address and public key and decide for themselves what they keep. Once published, we cannot delete it from their servers.'),
      p('Camera and microphone are used only to take the photos and videos you post.'),
    ],
  },
  {
    title: 'Community rules',
    blocks: [
      p('The feed is for sport. In GAINZ you may not publish:'),
      ul('Nudity or sexual content', 'Graphic violence or gore', 'Harassment, hate or threats', 'Illegal content, or content you have no right to share'),
      p('If you see a post that breaks these rules, you can report it and mute the account in the app, or write to vaiiya@googlegroups.com.'),
    ],
  },
  {
    title: 'Advertising and removing ads',
    blocks: [
      p('GAINZ shows occasional ads between photos, labelled “Sponsored”, through Google AdMob. To serve and measure ads, AdMob uses your device’s advertising identifier and may use your approximate location, derived from your IP address, and diagnostic data. In Europe you are asked for consent first, and you can change your choice later with “Privacy choices” in the app’s settings. Your health data, routes and gym pin are never given to AdMob. How to reset or limit the advertising identifier is described in Section 5 of the general VAIIYA privacy policy.'),
      p('You can remove the ads with a one-time purchase. Liking and commenting are free. Payment is handled by Google Play; we never see your payment details.'),
    ],
  },
  {
    title: 'Deleting your data',
    blocks: [
      p('Routes, machine workouts and your gym pin can be deleted in the app. Uninstalling GAINZ, or clearing its storage, removes everything the app keeps on your phone, including your key: save your key first if you want to keep the account. Health Connect data belongs to Health Connect and is managed there. For anything else, contact us.'),
    ],
  },
]

export default function Page() {
  return (
    <main className="bg-ivory text-ink">
      <PageHero eyebrow="GAINZ · Privacy" title="Privacy policy" description="How GAINZ handles your data." />

      <div className="mx-auto max-w-3xl px-4 pb-24 sm:px-6 lg:pb-32">
        <p className="mb-14 text-[17px] leading-relaxed text-[#3D3D3A]">
          This policy explains how GAINZ, made by VAIIYA, handles your data. It supplements the{' '}
          <Link href="/privacy-policy" className="text-[#C2603F] underline underline-offset-4 hover:text-ink">
            general VAIIYA privacy policy
          </Link>
          , which also applies. Last updated: December 2026.
        </p>

        <div className="space-y-14">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-serif text-3xl text-ink mb-6 pt-8 border-t border-[#D1CFC5]">{s.title}</h2>
              <DescriptionBlocks blocks={s.blocks} />
            </section>
          ))}

          <section>
            <h2 className="font-serif text-3xl text-ink mb-6 pt-8 border-t border-[#D1CFC5]">Contact</h2>
            <p className="text-[17px] leading-relaxed text-[#3D3D3A]">
              Questions or requests about GAINZ? Contact us at{' '}
              <a href="mailto:vaiiya@googlegroups.com" className="font-mono text-[#C2603F] underline underline-offset-4 hover:text-ink">
                vaiiya@googlegroups.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
