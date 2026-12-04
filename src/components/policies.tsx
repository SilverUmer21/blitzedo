import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield, FileText, Scale, Mail } from 'lucide-react';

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
    // Update path silently so the link in browser updates as well
    const pathValue = tab === 'privacy' ? '/privacy-policy' : tab === 'terms' ? '/terms' : '/terms-of-use';
    window.history.pushState(null, '', pathValue);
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
            <span>&copy; {new Date().getFullYear()} BLITZEDO · TRUCK BUDDIES LLC. ALL RIGHTS RESERVED.</span>
          </div>
          <div className="flex gap-4">
            <button onClick={onBackToHome} className="hover:text-white transition-colors">
              HOME BASE
            </button>
            <span>&middot;</span>
            <a href="mailto:Info@blitzedo.com" className="hover:text-white transition-colors flex items-center gap-1">
              SUPPORT <Mail className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};


const PrivacyPolicyContent: React.FC = () => (
<div className="legal-copy">
<h1>Orbit Shift Privacy Policy</h1><p><small>Effective December 4, 2026 · Version 1.0</small></p>
<p>TRUCK BUDDIES LLC operates Orbit Shift, Android package <b>com.truckbuddiesllc.orbitshift</b>. For privacy questions, contact <a href="mailto:Info@blitzedo.com">Info@blitzedo.com</a>.</p>
<h2>Data handled by the game</h2><p>This release works offline. The game does not transmit personal or device data to us or to third parties. It has no accounts, ads, analytics, tracking identifiers, in-app purchases, social login or automated crash-reporting service. It does not request access to your contacts, photos, microphone, camera or location.</p>
<h2>Progress saved on your device</h2><p>The game saves your preferences, scores, stars, completed levels, unlocked cosmetics, tutorial status, daily delivery and lantern progress, postcards, and achievement milestones locally so you can continue playing. These saves are not sent to us. Playtest reports, session and run counts, total play time, death counts, biome-visit counts and play-date histories are not stored in this release. Older playtest diagnostics, if present, are removed when the game next saves; existing reward progress is preserved.</p>
<h2>Retention, deletion and backup</h2><p>Local progress stays on your device until you reset it, clear the app's storage or uninstall the app. Use Settings → Reset saved progress to erase the game save. Android cloud backup and device-transfer backup are disabled for this release. There is no server account or server save to delete, and we cannot recover a deleted local save.</p>
<h2>Sharing and support</h2><p>If you choose Share postcard, a score card is shared only through your chosen app or copied to your clipboard; we do not receive it. The recipient app's policy applies. If you email us, we receive your email address, message and anything you choose to include. We use that information to answer your request, retain it only as needed for support and legal obligations, and do not sell it or use it for advertising. Our email provider processes correspondence to deliver this service. You can request deletion of support correspondence by emailing us, subject to legal retention requirements.</p>
<h2>Children's privacy</h2><p>Orbit Shift is intended for players aged 9 and older, including children aged 9–12. The game does not knowingly collect personal information from children through gameplay. Support and postcard sharing are behind a local grown-up check. This check does not collect age or identity information and is not a parental-consent service. Please do not include a child's personal information in support messages. A parent or guardian may contact us to request deletion of information sent to support.</p>
<h2>Security and third-party services</h2><p>Game assets, fonts and legal pages are bundled locally. The app does not download remote game content. Android, Google Play, your email app and any app you select for sharing operate under their own terms and privacy policies. The public website hosting this policy may process ordinary web requests under its own website privacy practices.</p>
<h2>Changes</h2><p>We will update this policy if the game's data practices change. The current in-app policy is included with the installed release. Contact <a href="mailto:Info@blitzedo.com">Info@blitzedo.com</a> about this policy or your privacy rights.</p>
</div>
);

const TermsOfUseContent: React.FC = () => (
<div className="legal-copy">
<h1>Orbit Shift Terms of Use</h1><p><small>Effective December 4, 2026 · Version 1.0</small></p>
<p>These terms cover the Orbit Shift game provided by TRUCK BUDDIES LLC. Contact <a href="mailto:Info@blitzedo.com">Info@blitzedo.com</a> for support.</p>
<h2>Playing Orbit Shift</h2><p>We grant you a limited, non-exclusive right to install and play the game for personal entertainment. You must comply with applicable law and the rules of the store from which you obtained it. If you cannot enter a binding agreement yourself, a parent or guardian should review these terms with you.</p>
<h2>Stars, progress and availability</h2><p>This release is free, with no ads or in-app purchases. Stars, planes, paints, trails and other game items are earned in play. They have no monetary value, cannot be redeemed for money and cannot be transferred to another player. Progress is saved locally. Clearing storage, resetting progress or uninstalling may permanently erase it. We do not provide account sync or recovery.</p>
<h2>Ownership and permitted use</h2><p>The game and its original content belong to TRUCK BUDDIES LLC or its licensors. Third-party components remain subject to their own licenses, listed in the game. Do not redistribute the game as your own, infringe third-party rights or use it unlawfully. These terms do not limit rights granted by open-source licenses or applicable law.</p>
<h2>Updates</h2><p>We may issue updates, change features or discontinue support. Future changes to payments or data practices will be disclosed before they apply. Updates are distributed through the relevant app store; this release does not install updates itself.</p>
<h2>Warranty and responsibility</h2><p>We aim to keep the game reliable, but cannot promise uninterrupted, error-free operation or that every local save can be recovered. To the extent permitted by law, the game is provided as available without additional warranties. Nothing here excludes liability that cannot legally be excluded or limits mandatory consumer rights.</p>
<h2>Privacy and ending use</h2><p>See the <a href="/privacy-policy">Privacy Policy</a> for information about local saves and support messages. You can stop using the game at any time and uninstall it. Contact us first if you have a concern so we can try to resolve it.</p>
</div>
);

const TermsConditionsContent = TermsOfUseContent;
