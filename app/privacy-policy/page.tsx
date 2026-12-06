import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How VAIIYA collects, uses, and protects your data across its apps and games.',
};

export default function PrivacyPolicy() {
    return (
        <div className="bg-ivory text-ink">
            <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
                <header className="mb-16">
                    <h1 className="font-serif text-[40px] leading-[1.08] sm:text-6xl mb-6 text-ink">Privacy Policy</h1>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-[#5E5D59] text-sm font-medium">
                        <p>Last updated: <span className="text-ink">September 2026</span></p>
                        <span className="hidden sm:inline text-[#D1CFC5]">|</span>
                        <p>Status: <span className="text-[#C2603F]">Published</span></p>
                    </div>
                </header>

                <div className="space-y-14 max-w-none">
                    <section>
                        <h2 className="font-serif text-3xl text-ink mb-5 pt-8 border-t border-[#D1CFC5]">1. Overview</h2>
                        <p className="text-[#3D3D3A] leading-relaxed">
                            At VAIIYA, we take your digital sovereignty seriously. As a studio building mobile apps and games,
                            we are committed to transparency in how we collect and process your data. This policy applies to all
                            products under the VAIIYA umbrella, including FlapMoji, HexMoji, Emoji Blocks, MatchMoji, Jelly Chess, TapeDeck, FeedMe, SNAPMATIC, PEEKHOLE and STICKTIC.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-serif text-3xl text-ink mb-5 pt-8 border-t border-[#D1CFC5]">2. Data We Collect</h2>
                        <p className="text-[#3D3D3A] mb-4 font-medium">We collect information to provide better services and improved user experiences:</p>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0">
                            {[
                                { title: 'Identity Data', desc: 'Name and email address when provided via support or account creation.' },
                                { title: 'Technical Data', desc: 'Device and advertising identifiers, IP addresses, and operating system versions.' },
                                { title: 'Usage Data', desc: 'How you interact with our apps, including feature usage and session duration.' },
                                { title: 'Location Data', desc: 'Approximate location for localized services and app compliance.' }
                            ].map((item, i) => (
                                <li key={i} className="bg-[#F0EEE6] border border-[#E8E6DC] p-4 rounded-xl">
                                    <span className="block text-[#C2603F] font-semibold mb-1">{item.title}</span>
                                    <span className="text-sm text-[#5E5D59]">{item.desc}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section>
                        <h2 className="font-serif text-3xl text-ink mb-5 pt-8 border-t border-[#D1CFC5]">3. How We Use Data</h2>
                        <p className="text-[#3D3D3A] mb-4">Your data is processed based on the following purposes:</p>
                        <div className="space-y-4">
                            <div className="flex gap-4 p-4 rounded-lg bg-[#F0EEE6] border border-transparent">
                                <div className="text-[#C2603F] font-bold">01</div>
                                <p className="text-sm text-[#3D3D3A]">To maintain and optimize our mobile apps and games.</p>
                            </div>
                            <div className="flex gap-4 p-4 rounded-lg bg-[#F0EEE6] border border-transparent">
                                <div className="text-[#C2603F] font-bold">02</div>
                                <p className="text-sm text-[#3D3D3A]">To provide customer support and respond to privacy requests.</p>
                            </div>
                            <div className="flex gap-4 p-4 rounded-lg bg-[#F0EEE6] border border-transparent">
                                <div className="text-[#C2603F] font-bold">03</div>
                                <p className="text-sm text-[#3D3D3A]">To monitor and prevent fraudulent activities or unauthorized access.</p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="font-serif text-3xl text-ink mb-5 pt-8 border-t border-[#D1CFC5]">4. Third-Party Services</h2>
                        <p className="text-[#3D3D3A] mb-6">We utilize trusted third-party services that may collect information used to identify you:</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[
                                { name: 'Google Play', utility: 'Distribution & Analytics' },
                                { name: 'Google AdMob', utility: 'Advertising' },
                                { name: 'Firebase', utility: 'Authentication & CRM' }
                            ].map((svc) => (
                                <div key={svc.name} className="p-4 border border-[#E8E6DC] bg-[#F0EEE6] rounded-lg text-center">
                                    <p className="font-semibold text-ink">{svc.name}</p>
                                    <p className="text-[10px] uppercase text-[#87867F] tracking-wider mt-1">{svc.utility}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section id="advertising">
                        <h2 className="font-serif text-3xl text-ink mb-5 pt-8 border-t border-[#D1CFC5]">5. Advertising</h2>
                        <p className="text-[#3D3D3A] leading-relaxed mb-4">
                            Some of our apps and games, including <strong>FlapMoji</strong>, <strong>FeedMe</strong>, <strong>SNAPMATIC</strong> and <strong>STICKTIC</strong>, are free and supported by
                            advertising served through <strong>Google AdMob</strong>. To serve and measure
                            ads, the Google Mobile Ads SDK collects and shares your device&apos;s
                            <strong> advertising identifier</strong> along with standard technical
                            information (such as IP address and device type) with Google. Google may use
                            this data as an independent controller as described in the{" "}
                            <a href="https://policies.google.com/privacy" className="text-[#C2603F] hover:text-ink transition-colors">Google Privacy Policy</a>{" "}
                            and{" "}
                            <a href="https://policies.google.com/technologies/partner-sites" className="text-[#C2603F] hover:text-ink transition-colors">How Google uses information from sites or apps that use our services</a>.
                        </p>
                        <p className="text-[#3D3D3A] leading-relaxed mb-4">
                            Where required (for example in the EEA, the UK, and Switzerland), the app shows a
                            Google-certified consent form before any ads are requested, and serves
                            non-personalised ads where consent for personalised ads is not given. You can
                            reset or limit your advertising identifier at any time in your device settings
                            (Android: <span className="font-mono text-sm">Settings &rarr; Privacy &rarr; Ads</span>).
                        </p>
                        <p className="text-[#3D3D3A] leading-relaxed">
                            FlapMoji has no account system. All game progress and settings are stored only on
                            your device and are never transmitted to us.
                        </p>
                        <p className="text-[#3D3D3A] leading-relaxed mt-4">
                            <strong>Jelly Chess</strong> contains no advertising and does not use the advertising identifier;
                            see its{" "}
                            <a href="/games/jelly-chess/privacy-policy" className="text-[#C2603F] hover:text-ink transition-colors">own privacy policy</a>.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-serif text-3xl text-ink mb-5 pt-8 border-t border-[#D1CFC5]">6. Data Storage & Retention</h2>
                        <p className="text-[#3D3D3A] leading-relaxed">
                            We store your data only for as long as necessary to provide our services. We apply
                            industry-standard security measures to protect it.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-serif text-3xl text-ink mb-5 pt-8 border-t border-[#D1CFC5]">7. Your Rights (GDPR & CCPA)</h2>
                        <p className="text-[#3D3D3A] leading-relaxed">
                            Depending on your location, you have the right to access, rectify, or delete your personal data.
                            European residents have additional rights under the General Data Protection Regulation (GDPR),
                            and California residents under the California Consumer Privacy Act (CCPA).
                        </p>
                    </section>

                    <section id="data-deletion">
                        <h2 className="font-serif text-3xl text-ink mb-5 pt-8 border-t border-[#D1CFC5]">8. Data Deletion</h2>
                        <p className="text-[#3D3D3A] leading-relaxed mb-4">
                            You may request the deletion of your account and associated personal data at any time. VAIIYA
                            offers multiple ways to delete your data, in line with Google Play requirements:
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-[#3D3D3A] ml-2 mb-6">
                            <li>
                                <strong>In-app:</strong> Use the data deletion option available within the app settings of each product. For FeedMe, see the FeedMe section below.
                            </li>
                            <li>
                                <strong>Email:</strong> Contact us at{" "}
                                <a href="mailto:vaiiya@googlegroups.com" className="text-[#C2603F] font-mono hover:text-ink transition-colors">
                                    vaiiya@googlegroups.com
                                </a>{" "}
                                with the subject &quot;Data Deletion&quot; and your registered email or account identifier.
                            </li>
                        </ul>
                    </section>

                    <section id="feedme">
                        <h2 className="font-serif text-3xl text-ink mb-5 pt-8 border-t border-[#D1CFC5]">FeedMe: public messages, ads and deletion</h2>
                        <p className="text-[#3D3D3A] leading-relaxed mb-4">
                            This section applies specifically to our app <strong>FeedMe</strong>. Each of our apps and games
                            also has its own privacy policy page; the FeedMe one is at{" "}
                            <a href="/apps/feedme/privacy-policy" className="text-[#C2603F] hover:text-ink transition-colors">/apps/feedme/privacy-policy</a>.
                        </p>
                        <ul className="list-disc list-inside space-y-3 text-[#3D3D3A] ml-2 mb-4">
                            <li>
                                <strong>Public messages.</strong> FeedMe displays <strong>public messages</strong>. Messages shown
                                in the app are public by nature and can be seen by anyone. Do not post anything you do not want
                                others to see.
                            </li>
                            <li>
                                <strong>Advertising.</strong> FeedMe is supported by advertising. To serve and measure ads, the
                                app uses your device&apos;s <strong>advertising identifier</strong> (advertising ID), as described
                                in <a href="#advertising" className="text-[#C2603F] hover:text-ink transition-colors">Section 5</a>.
                                You can reset or limit your advertising ID at any time in your device settings
                                (Android: <span className="font-mono text-sm">Settings &rarr; Privacy &rarr; Ads</span>).
                            </li>
                            <li>
                                <strong>How deletion works.</strong> FeedMe does not use an email-and-password account. Your
                                identity in the app is a <strong>key</strong> stored on your device. To delete your FeedMe data
                                from the app, <strong>wipe the key</strong> in the app. Once the key is wiped it cannot be
                                recovered.
                            </li>
                        </ul>
                        <p className="text-[#3D3D3A] leading-relaxed">
                            Questions about FeedMe or deletion? Contact us at{" "}
                            <a href="mailto:vaiiya@googlegroups.com" className="text-[#C2603F] font-mono hover:text-ink transition-colors">
                                vaiiya@googlegroups.com
                            </a>.
                        </p>
                    </section>

                    <section id="sticktic">
                        <h2 className="font-serif text-3xl text-ink mb-5 pt-8 border-t border-[#D1CFC5]">STICKTIC: stickers, WhatsApp and device identifiers</h2>
                        <p className="text-[#3D3D3A] leading-relaxed mb-4">
                            This section applies specifically to our app <strong>STICKTIC</strong>. Each of our apps and games
                            also has its own privacy policy page; the dedicated STICKTIC policy is at{" "}
                            <a href="/apps/sticktic/privacy-policy" className="text-[#C2603F] hover:text-ink transition-colors">/apps/sticktic/privacy-policy</a>.
                        </p>
                        <ul className="list-disc list-inside space-y-3 text-[#3D3D3A] ml-2 mb-4">
                            <li>
                                <strong>No account required.</strong> STICKTIC requires no sign-up or login. Your favorite stickers, search history and recents are saved purely locally on your device.
                            </li>
                            <li>
                                <strong>WhatsApp integration.</strong> Adding sticker packs transfers only the sticker image files to WhatsApp via the standard Android ContentProvider interface. STICKTIC never accesses your WhatsApp messages, contacts or account.
                            </li>
                            <li>
                                <strong>Advertising &amp; Device IDs.</strong> STICKTIC is supported by advertising via Google AdMob. Google collects and shares your device&apos;s <strong>advertising identifier (Device or Other IDs)</strong> for ad delivery and measurement, as described in <a href="#advertising" className="text-[#C2603F] hover:text-ink transition-colors">Section 5</a>.
                            </li>
                            <li>
                                <strong>Data Deletion.</strong> You can remove all locally stored data at any time by clearing the app data or uninstalling the app. You can reset your advertising ID via your Android settings.
                            </li>
                        </ul>
                        <p className="text-[#3D3D3A] leading-relaxed">
                            Questions about STICKTIC or deletion? Contact us at{" "}
                            <a href="mailto:vaiiya@googlegroups.com" className="text-[#C2603F] font-mono hover:text-ink transition-colors">
                                vaiiya@googlegroups.com
                            </a>.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-serif text-3xl text-ink mb-5 pt-8 border-t border-[#D1CFC5]">9. Children&apos;s Privacy</h2>
                        <p className="text-[#3D3D3A] leading-relaxed">
                            In accordance with the Children&apos;s Online Privacy Protection Act (COPPA), VAIIYA does not
                            knowingly collect any personal information from children under the age of 13. If you believe
                            a child has provided us with personal data, please contact us immediately.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-serif text-3xl text-ink mb-5 pt-8 border-t border-[#D1CFC5]">10. Security & Liability Disclaimer</h2>
                        <p className="text-[#3D3D3A] leading-relaxed mb-4">
                            We implement reasonable technical and organizational measures to protect your data, but no method of
                            transmission or storage is 100% secure. To the fullest extent permitted by applicable law, VAIIYA
                            disclaims liability for unauthorized access, data breaches, or loss of data arising from circumstances
                            beyond our reasonable control, including third-party service failures.
                        </p>
                        <p className="text-[#3D3D3A] leading-relaxed">
                            In no event shall VAIIYA be liable for any indirect, incidental, or consequential damages arising from
                            the processing or loss of your personal data, beyond what is required by mandatory law.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-serif text-3xl text-ink mb-5 pt-8 border-t border-[#D1CFC5]">11. Changes to This Policy</h2>
                        <p className="text-[#3D3D3A] leading-relaxed">
                            We may update this policy from time to time to reflect changes in our practices or legal requirements.
                            The updated version will be indicated by a revised &quot;Last updated&quot; date. We encourage you to
                            review this page periodically.
                        </p>
                    </section>

                    <section className="bg-ink p-8 rounded-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#F0EEE6] rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-coral/20 transition-all"></div>
                        <h2 className="text-xl font-semibold text-white mb-4 relative z-10">Contact</h2>
                        <p className="text-[#D1CFC5] text-sm mb-4 relative z-10">
                            For any privacy-related inquiries or to exercise your rights, please reach out to our legal team:
                        </p>
                        <a href="mailto:vaiiya@googlegroups.com" className="text-xl font-mono text-[#C2603F] hover:text-white transition-colors relative z-10">
                            vaiiya@googlegroups.com
                        </a>
                    </section>
                </div>
            </main>
        </div>
    );
}
