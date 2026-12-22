import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Dating Safety',
  description: 'Safety tips and how to report or block someone in PEEKHOLE.',
};

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
    <section>
        <h2 className="font-serif text-3xl text-ink mb-5 pt-8 border-t border-[#D1CFC5]">{title}</h2>
        {children}
    </section>
);

export default function DatingSafety() {
    return (
        <div className="bg-ivory text-ink">
            <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
                <header className="mb-16">
                    <h1 className="font-serif text-[40px] leading-[1.08] sm:text-6xl mb-6 text-ink">Dating Safety</h1>
                    <p className="text-[#3D3D3A] leading-relaxed">
                        PEEKHOLE is a dating app for adults aged 18 and over. Meeting new people should feel good. These tips and tools help you stay in control.
                    </p>
                </header>

                <div className="space-y-14 max-w-none">
                    <Section title="Before you meet">
                        <ul className="list-disc pl-6 space-y-2 text-[#3D3D3A] leading-relaxed">
                            <li>Chat first, and take your time. Someone worth meeting will not rush you.</li>
                            <li>Be careful with personal details: your home address, workplace, financial information and ID documents stay private.</li>
                            <li>Be wary of anyone who asks for money, gift cards or crypto, however good the story is. Never send any.</li>
                            <li>Do a video call or look the person up before you meet, if you can.</li>
                        </ul>
                    </Section>

                    <Section title="When you meet">
                        <ul className="list-disc pl-6 space-y-2 text-[#3D3D3A] leading-relaxed">
                            <li>Meet in a public place and make your own way there and back.</li>
                            <li>Tell a friend where you are going and who you are meeting.</li>
                            <li>Keep your phone charged and trust your instincts: you can leave at any moment.</li>
                        </ul>
                    </Section>

                    <Section title="Your location and your privacy">
                        <p className="text-[#3D3D3A] leading-relaxed">
                            You choose how precisely others see where you are: about 5 km at the finest, 40 km, 150 km, or not at all. Your exact position never leaves your phone. Likes are encrypted, so nobody sees who liked whom, and a match only appears when you both like each other.
                        </p>
                    </Section>

                    <Section title="Report and block">
                        <ul className="list-disc pl-6 space-y-2 text-[#3D3D3A] leading-relaxed">
                            <li><strong>In the app:</strong> open the menu on a profile and choose <em>Report</em>, or mute the account. Reported accounts can be hidden for everyone through our blocklist.</li>
                            <li><strong>By email:</strong> <a className="text-[#C2603F] underline" href="mailto:vaiiya@googlegroups.com">vaiiya@googlegroups.com</a>. Send the account identifier or a link, not the material itself.</li>
                            <li><strong>In an emergency</strong> call your local emergency number first.</li>
                        </ul>
                    </Section>

                    <Section title="What is not allowed">
                        <ul className="list-disc pl-6 space-y-2 text-[#3D3D3A] leading-relaxed">
                            <li>Anyone under 18, and any content that sexualises or endangers minors. See our <a className="text-[#C2603F] underline" href="/apps/peekhole/child-safety">child safety standards</a>.</li>
                            <li>Nudity and sexually explicit content.</li>
                            <li>Harassment, threats, hate, scams, impersonation and spam.</li>
                        </ul>
                    </Section>

                    <Section title="Contact">
                        <p className="text-[#3D3D3A] leading-relaxed">
                            Safety contact: <a className="text-[#C2603F] underline" href="mailto:vaiiya@googlegroups.com">vaiiya@googlegroups.com</a>
                        </p>
                    </Section>
                </div>
            </main>
        </div>
    );
}
