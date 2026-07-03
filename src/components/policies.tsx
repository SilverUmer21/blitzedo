import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield, FileText, Scale, Mail, Calendar, ExternalLink } from 'lucide-react';

interface PoliciesProps {
  initialTab: 'privacy' | 'terms' | 'use';
  onBackToHome: () => void;
}

export const Policies: React.FC<PoliciesProps> = ({ initialTab, onBackToHome }) => {
  const [activeTab, setActiveTab] = React.useState<'privacy' | 'terms' | 'use'>(initialTab);

  // Sync state if initialTab changes (e.g. on direct deep-link popstate)
  useEffect(() => {
    setActiveTab(initialTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [initialTab]);

  const handleTabChange = (tab: 'privacy' | 'terms' | 'use') => {
    setActiveTab(tab);
    // Update hash silently so the link in browser updates as well
    const hashValue = tab === 'privacy' ? '#/privacy-policy' : tab === 'terms' ? '#/terms' : '#/terms-of-use';
    window.history.pushState(null, '', hashValue);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-void text-white font-sans selection:bg-red-600/30 selection:text-white">
      {/* Background Subtle Tech Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* Hero Header */}
      <div className="relative border-b border-border bg-ink/40 backdrop-blur-md z-10 sticky top-0">
        <div className="max-w-4xl mx-auto px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <button
            onClick={onBackToHome}
            className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-ash hover:text-white transition-colors duration-200 cursor-pointer group bg-white/5 px-4 py-2 rounded-full border border-white/5 hover:border-red-500/30"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            RETURN TO BASE
          </button>
          
          <div className="flex items-center gap-1">
            <span className="font-display font-black text-xl tracking-wider text-white">
              BLITZEDO
            </span>
            <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse" />
            <span className="text-xs font-mono text-ash border-l border-white/10 pl-2 ml-2 uppercase tracking-wider">
              LEGAL SYSTEM
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12 relative z-10">
        {/* Document Navigation Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-12 bg-ink/20 p-1.5 rounded-xl border border-border">
          <button
            onClick={() => handleTabChange('privacy')}
            className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-lg font-mono text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
              activeTab === 'privacy'
                ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.3)]'
                : 'text-ash hover:text-white hover:bg-white/5'
            }`}
          >
            <Shield className="h-4 w-4 shrink-0" />
            PRIVACY POLICY
          </button>
          <button
            onClick={() => handleTabChange('terms')}
            className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-lg font-mono text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
              activeTab === 'terms'
                ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.3)]'
                : 'text-ash hover:text-white hover:bg-white/5'
            }`}
          >
            <Scale className="h-4 w-4 shrink-0" />
            TERMS & CONDITIONS
          </button>
          <button
            onClick={() => handleTabChange('use')}
            className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-lg font-mono text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
              activeTab === 'use'
                ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.3)]'
                : 'text-ash hover:text-white hover:bg-white/5'
            }`}
          >
            <FileText className="h-4 w-4 shrink-0" />
            TERMS OF USE
          </button>
        </div>

        {/* Content Panel with Framer Motion Transition */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="bg-ink/30 border border-border rounded-2xl p-6 md:p-10 shadow-2xl backdrop-blur-sm"
        >
          {activeTab === 'privacy' && <PrivacyPolicyContent />}
          {activeTab === 'terms' && <TermsConditionsContent />}
          {activeTab === 'use' && <TermsOfUseContent />}
        </motion.div>
      </div>

      {/* Policy Footer */}
      <footer className="py-12 border-t border-border mt-16 bg-ink/10 text-ash text-xs font-mono">
        <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-center sm:text-left">
            <span>&copy; {new Date().getFullYear()} BLITZEDO. ALL RIGHTS PRESERVED.</span>
          </div>
          <div className="flex gap-4">
            <button onClick={onBackToHome} className="hover:text-white transition-colors">
              HOME BASE
            </button>
            <span>&middot;</span>
            <a href="mailto:blitzedogames@gmail.com" className="hover:text-white transition-colors flex items-center gap-1">
              SUPPORT <Mail className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

// ==========================================
// PRIVACY POLICY CONTENT
// ==========================================
const PrivacyPolicyContent: React.FC = () => (
  <div className="space-y-8 text-gray-200 leading-relaxed font-sans text-sm md:text-base">
    <div className="border-b border-white/5 pb-6">
      <div className="flex items-center gap-2.5 text-xs font-mono text-red-500 font-bold uppercase tracking-wider mb-2">
        <Calendar className="h-4 w-4" /> EFFECTIVE DATE: JULY 2, 2026
      </div>
      <h1 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-tight uppercase">
        PRIVACY POLICY
      </h1>
      <p className="text-ash font-mono text-xs mt-2 uppercase">
        BLITZEDO INFORMATION PROTOCOL
      </p>
    </div>

    <p className="text-lg text-white/90 leading-relaxed font-sans">
      Blitzedo (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting your privacy. This Privacy Policy explains how we handle information when you use our mobile games published on the Google Play Store.
    </p>

    <div className="p-4 bg-red-600/5 border border-red-500/15 rounded-xl">
      <p className="text-sm text-gray-300 font-sans">
        By downloading or using our games, you agree to this Privacy Policy.
      </p>
    </div>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">01.</span> INFORMATION WE COLLECT
      </h2>
      <p>
        Our game is designed to provide entertainment and does not intentionally collect, store, or sell personally identifiable information such as:
      </p>
      <ul className="list-disc pl-6 space-y-1 text-gray-300 font-mono text-xs">
        <li>Full name</li>
        <li>Email address</li>
        <li>Phone number</li>
        <li>Home address</li>
        <li>Government identification</li>
        <li>Payment information</li>
      </ul>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">02.</span> DEVICE INFORMATION
      </h2>
      <p>
        To ensure the game functions properly, the Android operating system or Google Play services may automatically provide limited technical information, such as:
      </p>
      <ul className="list-disc pl-6 space-y-1 text-gray-300 font-mono text-xs">
        <li>Device model</li>
        <li>Operating system version</li>
        <li>Language settings</li>
        <li>General device information</li>
      </ul>
      <p className="text-xs text-ash italic">
        This information is processed by the operating system or Google Play infrastructure and is not intentionally collected or stored by Blitzedo.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">03.</span> ADVERTISING
      </h2>
      <p>
        This version of the game does not display advertisements and does not use advertising services such as Google AdMob.
      </p>
      <p>
        If advertising is added in a future update, this Privacy Policy will be updated before those changes take effect.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">04.</span> ANALYTICS
      </h2>
      <p>
        This version of the game does not use analytics services to monitor user behavior.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">05.</span> USER ACCOUNTS
      </h2>
      <p>
        Our game does not require users to create an account or sign in.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">06.</span> IN-APP PURCHASES
      </h2>
      <p>
        This version of the game does not offer in-app purchases.
      </p>
      <p>
        If purchases are introduced in future versions, they will be processed securely through the Google Play Store.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">07.</span> DATA SHARING
      </h2>
      <p>
        Blitzedo does not sell, rent, or intentionally share users&apos; personal information with third parties.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">08.</span> CHILDREN&apos;S PRIVACY
      </h2>
      <p>
        Our game is intended for a general audience. We do not knowingly collect personal information from children.
      </p>
      <p>
        If you believe personal information has been unintentionally collected from a child, please contact us so that appropriate action can be taken.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">09.</span> DATA SECURITY
      </h2>
      <p>
        Although our game does not intentionally collect personal information, we take reasonable steps to maintain the security and integrity of our applications.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">10.</span> CHANGES TO THIS PRIVACY POLICY
      </h2>
      <p>
        We may update this Privacy Policy from time to time. Any updates will be posted on this page, and the &ldquo;Effective Date&rdquo; will be revised accordingly.
      </p>
      <p>
        Continued use of the game after changes become effective constitutes acceptance of the updated Privacy Policy.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">11.</span> CONTACT US
      </h2>
      <p>
        If you have any questions regarding this Privacy Policy, please contact us:
      </p>
      <div className="bg-white/5 border border-white/5 p-4 rounded-xl font-mono text-xs space-y-1">
        <p className="font-bold text-white">BLITZEDO</p>
        <p>Email: <a href="mailto:blitzedogames@gmail.com" className="text-red-400 hover:underline">blitzedogames@gmail.com</a></p>
      </div>
    </section>

    <section className="space-y-3 border-t border-white/5 pt-6">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">12.</span> GOOGLE PLAY
      </h2>
      <p>
        Our applications are distributed through the Google Play Store and must comply with Google&apos;s Developer Program Policies.
      </p>
      <a
        href="https://policies.google.com/privacy"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-xs font-mono text-red-400 hover:text-red-300 hover:underline"
      >
        READ GOOGLE PRIVACY POLICY <ExternalLink className="h-3 w-3" />
      </a>
    </section>
  </div>
);

// ==========================================
// TERMS & CONDITIONS CONTENT
// ==========================================
const TermsConditionsContent: React.FC = () => (
  <div className="space-y-8 text-gray-200 leading-relaxed font-sans text-sm md:text-base">
    <div className="border-b border-white/5 pb-6">
      <div className="flex items-center gap-2.5 text-xs font-mono text-red-500 font-bold uppercase tracking-wider mb-2">
        <Calendar className="h-4 w-4" /> EFFECTIVE DATE: JULY 2, 2026
      </div>
      <h1 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-tight uppercase">
        TERMS & CONDITIONS
      </h1>
      <p className="text-ash font-mono text-xs mt-2 uppercase">
        BLITZEDO SYSTEM ACCESS RULES
      </p>
    </div>

    <p className="text-lg text-white/90 leading-relaxed font-sans">
      Welcome to Blitzedo. These Terms and Conditions (&ldquo;Terms&rdquo;) govern your access to and use of mobile games and applications published by Blitzedo (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;). By downloading, installing, or using our games, you agree to these Terms. If you do not agree, please do not use our games.
    </p>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">01.</span> ACCEPTANCE OF TERMS
      </h2>
      <p>
        By downloading or using any Blitzedo game from the Google Play Store, you acknowledge that you have read, understood, and agreed to these Terms and all applicable laws and regulations.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">02.</span> LICENSE TO USE
      </h2>
      <p>
        Blitzedo grants you a limited, non-exclusive, non-transferable, and revocable license to use the game for your personal, non-commercial entertainment. This license does not transfer ownership of the game or any intellectual property rights.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">03.</span> INTELLECTUAL PROPERTY
      </h2>
      <p>
        All content within our games, including but not limited to:
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-[11px] text-gray-300 bg-white/5 p-4 rounded-xl">
        <span>&middot; Game design</span>
        <span>&middot; Artwork</span>
        <span>&middot; Characters</span>
        <span>&middot; Animations</span>
        <span>&middot; Graphics</span>
        <span>&middot; Logos</span>
        <span>&middot; Sound effects</span>
        <span>&middot; Music</span>
        <span>&middot; Source code</span>
        <span>&middot; User interface</span>
        <span>&middot; Icons</span>
        <span>&middot; Text / Branding</span>
      </div>
      <p>
        is the exclusive property of Blitzedo or its licensors and is protected by applicable copyright, trademark, and intellectual property laws.
      </p>
      <p>
        You may not copy, reproduce, modify, distribute, publish, or create derivative works without prior written permission from Blitzedo.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">04.</span> ACCEPTABLE USE
      </h2>
      <p>
        You agree not to:
      </p>
      <ul className="list-disc pl-6 space-y-1 text-gray-300">
        <li>Reverse engineer or decompile the game.</li>
        <li>Modify or alter game files.</li>
        <li>Use cheats, hacks, bots, or automation software.</li>
        <li>Attempt to gain unauthorized access to the game or its services.</li>
        <li>Exploit bugs or vulnerabilities for unfair advantage.</li>
        <li>Use the game for unlawful purposes.</li>
        <li>Disrupt or interfere with the normal operation of the game.</li>
      </ul>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">05.</span> USER DATA
      </h2>
      <p>
        The current version of the game does not require users to create an account and does not intentionally collect personally identifiable information. Please refer to our Privacy Policy for details regarding data handling practices.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">06.</span> THIRD-PARTY SERVICES
      </h2>
      <p>
        Our games are distributed through the Google Play Store and may rely on Google Play Services necessary for installation, updates, licensing, or platform functionality. Use of Google services is subject to Google&apos;s own Terms and Privacy Policy.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">07.</span> ADVERTISEMENTS
      </h2>
      <p>
        The current version of this game does not display advertisements. If advertising features are introduced in future updates, these Terms and our Privacy Policy will be updated accordingly.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">08.</span> IN-APP PURCHASES
      </h2>
      <p>
        This version of the game does not include in-app purchases. If digital purchases are introduced in future releases, all transactions will be securely processed through the Google Play Store under Google&apos;s payment policies.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">09.</span> UPDATES AND CHANGES
      </h2>
      <p>
        Blitzedo may release updates to improve gameplay, fix bugs, enhance security, improve compatibility, or add/remove features. Some updates may be required to continue using the game.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">10.</span> AVAILABILITY
      </h2>
      <p>
        We strive to keep our games available and functioning properly; however, we do not guarantee uninterrupted availability. Temporary interruptions may occur due to maintenance, updates, technical issues, or circumstances beyond our control.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">11.</span> DISCLAIMER OF WARRANTIES
      </h2>
      <p className="font-mono text-xs bg-white/5 p-4 rounded-xl border border-white/5">
        THE GAME IS PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo; WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED. TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, BLITZEDO DISCLAIMS ALL WARRANTIES, INCLUDING BUT NOT LIMITED TO: MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, NON-INFRINGEMENT, CONTINUOUS AVAILABILITY, OR ERROR-FREE OPERATION.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">12.</span> LIMITATION OF LIABILITY
      </h2>
      <p className="font-mono text-xs bg-white/5 p-4 rounded-xl border border-white/5">
        TO THE FULLEST EXTENT PERMITTED BY LAW, BLITZEDO SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM: USE OR INABILITY TO USE THE GAME, DEVICE INCOMPATIBILITY, DATA LOSS, SOFTWARE CONFLICTS, OR TEMPORARY SERVICE INTERRUPTIONS. YOUR USE OF THE GAME IS AT YOUR OWN RISK.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">13.</span> TERMINATION
      </h2>
      <p>
        We reserve the right to suspend or terminate access to our games where permitted by law if these Terms are violated.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">14.</span> CHILDREN&apos;S USE
      </h2>
      <p>
        Our games are intended for the audience specified in the Google Play Store listing. If a game is directed toward children, we will comply with applicable child privacy and Google Play Families Policy requirements.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">15.</span> CHANGES TO THESE TERMS
      </h2>
      <p>
        We may update these Terms from time to time. When changes are made, the Effective Date at the top of this document will be updated. Continued use of the game after updated Terms become effective constitutes acceptance of the revised Terms.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">16.</span> GOVERNING LAW
      </h2>
      <p>
        These Terms shall be governed by and interpreted in accordance with the laws of Pakistan, without regard to conflict of law principles.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">17.</span> CONTACT INFORMATION
      </h2>
      <p>
        If you have any questions regarding these Terms, please contact:
      </p>
      <div className="bg-white/5 border border-white/5 p-4 rounded-xl font-mono text-xs space-y-1">
        <p className="font-bold text-white">BLITZEDO</p>
        <p>Email: <a href="mailto:blitzedogames@gmail.com" className="text-red-400 hover:underline">blitzedogames@gmail.com</a></p>
      </div>
    </section>
  </div>
);

// ==========================================
// TERMS OF USE CONTENT
// ==========================================
const TermsOfUseContent: React.FC = () => (
  <div className="space-y-8 text-gray-200 leading-relaxed font-sans text-sm md:text-base">
    <div className="border-b border-white/5 pb-6">
      <div className="flex items-center gap-2.5 text-xs font-mono text-red-500 font-bold uppercase tracking-wider mb-2">
        <Calendar className="h-4 w-4" /> EFFECTIVE DATE: JULY 2, 2026
      </div>
      <h1 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-tight uppercase">
        TERMS OF USE
      </h1>
      <p className="text-ash font-mono text-xs mt-2 uppercase">
        BLITZEDO CONSUMER END-USER LICENSE
      </p>
    </div>

    <p className="text-lg text-white/90 leading-relaxed font-sans">
      Welcome to Blitzedo (&ldquo;Blitzedo&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;). These Terms of Use govern your access to and use of our mobile games and related services. By downloading, installing, or using any Blitzedo game, you agree to comply with these Terms. If you do not agree with these Terms, please do not use our games.
    </p>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">01.</span> USE OF OUR GAMES
      </h2>
      <p>
        Blitzedo grants you a limited, non-exclusive, non-transferable, and revocable license to download and use our games solely for personal, non-commercial entertainment. This license does not transfer ownership of the game or any intellectual property rights.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">02.</span> ELIGIBILITY
      </h2>
      <p>
        You must comply with all applicable laws and the Google Play Store Terms of Service when using our games. If you are under the age required by the laws of your country to accept legal agreements, you should use the game only with the involvement of a parent or legal guardian.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">03.</span> INTELLECTUAL PROPERTY
      </h2>
      <p>
        All rights, title, and interest in our games remain the exclusive property of Blitzedo. This includes, but is not limited to: game design, characters, artwork, animations, graphics, logos, music, sound effects, user interface, source code, trademarks, and brand identity.
      </p>
      <p>
        You may not copy, reproduce, distribute, modify, reverse engineer, or create derivative works without prior written permission.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">04.</span> ACCEPTABLE USE
      </h2>
      <p>
        When using our games, you agree that you will not:
      </p>
      <ul className="list-disc pl-6 space-y-1 text-gray-300">
        <li>Reverse engineer or decompile the application.</li>
        <li>Modify or tamper with game files.</li>
        <li>Use cheats, hacks, bots, or unauthorized software.</li>
        <li>Attempt to bypass security mechanisms.</li>
        <li>Interfere with the normal operation of the game.</li>
        <li>Use the game for unlawful or fraudulent activities.</li>
        <li>Upload or distribute malicious software through the game.</li>
      </ul>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">05.</span> GAME AVAILABILITY
      </h2>
      <p>
        We strive to provide a stable gaming experience; however, we cannot guarantee that our games will always be available or free from errors. We reserve the right to release updates, improve gameplay, fix bugs, modify features, or temporarily suspend services for maintenance without prior notice.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">06.</span> USER DATA
      </h2>
      <p>
        The current version of our game does not require user registration, login, or intentionally collect personal information. For more information, please review our Privacy Policy.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">07.</span> ADVERTISEMENTS
      </h2>
      <p>
        The current version of this game does not contain advertisements. If advertisements are introduced in future updates, we will update our Privacy Policy and other relevant documents before implementation.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">08.</span> IN-APP PURCHASES
      </h2>
      <p>
        This version of the game does not include in-app purchases. If digital purchases are added in future versions, all transactions will be processed securely through the Google Play Store.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">09.</span> THIRD-PARTY SERVICES
      </h2>
      <p>
        Our games are distributed through the Google Play Store and may rely on Google Play Services required for installation, updates, licensing, and platform functionality. Use of these services is subject to Google&apos;s own terms and privacy policies.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">10.</span> DISCLAIMER
      </h2>
      <p className="font-mono text-xs bg-white/5 p-4 rounded-xl border border-white/5">
        OUR GAMES ARE PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE.&rdquo; TO THE FULLEST EXTENT PERMITTED BY LAW, BLITZEDO MAKES NO WARRANTIES REGARDING: CONTINUOUS AVAILABILITY, ERROR-FREE OPERATION, COMPATIBILITY WITH EVERY DEVICE, OR FITNESS FOR A PARTICULAR PURPOSE.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">11.</span> LIMITATION OF LIABILITY
      </h2>
      <p className="font-mono text-xs bg-white/5 p-4 rounded-xl border border-white/5">
        TO THE MAXIMUM EXTENT PERMITTED BY LAW, BLITZEDO SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, CONSEQUENTIAL, OR SPECIAL DAMAGES ARISING FROM: USE OF THE GAME, INABILITY TO USE THE GAME, DEVICE INCOMPATIBILITY, DATA LOSS, SOFTWARE CONFLICTS, OR SERVICE INTERRUPTIONS. YOUR USE OF THE GAME IS AT YOUR OWN RISK.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">12.</span> UPDATES TO THESE TERMS
      </h2>
      <p>
        We may update these Terms of Use from time to time. Any changes will become effective once the updated version is published. Your continued use of the game after changes are published constitutes acceptance of the revised Terms.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">13.</span> TERMINATION
      </h2>
      <p>
        We reserve the right to suspend or terminate access to our games if these Terms are violated or if required by applicable law.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">14.</span> GOVERNING LAW
      </h2>
      <p>
        These Terms of Use shall be governed by and interpreted in accordance with the laws of Pakistan, without regard to conflict of law principles.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
        <span className="text-red-500 font-mono">15.</span> CONTACT US
      </h2>
      <p>
        If you have any questions regarding these Terms of Use, please contact us:
      </p>
      <div className="bg-white/5 border border-white/5 p-4 rounded-xl font-mono text-xs space-y-1">
        <p className="font-bold text-white">BLITZEDO</p>
        <p>Email: <a href="mailto:blitzedogames@gmail.com" className="text-red-400 hover:underline">blitzedogames@gmail.com</a></p>
      </div>
    </section>
  </div>
);
