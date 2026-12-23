import React from 'react'
import { Header } from './components/Header.jsx'
import { DualPhoneController } from './components/DualPhoneController.jsx'
import { TransactionChecksPipeline } from './components/TransactionChecksPipeline.jsx'
import { SenderPhone } from './components/SenderPhone.jsx'
import { RecipientPhone } from './components/RecipientPhone.jsx'
import { PreSettlementChecksPage } from './components/PreSettlementChecksPage.jsx'
import { Iso20022ZkSnarkPage } from './components/Iso20022ZkSnarkPage.jsx'
import { BusinessModelsAndMoatPage } from './components/BusinessModelsAndMoatPage.jsx'
import { UseCasesPage } from './components/UseCasesPage.jsx'
import { PrivacyRegulationsPage } from './components/PrivacyRegulationsPage.jsx'
import { Footer } from './components/Footer.jsx'
import { useVoiceGuardStore } from './store/useVoiceGuardStore.js'

export function App() {
  const { activeTab } = useVoiceGuardStore()

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans antialiased">
      <p className="bg-amber-100 text-amber-950 text-center text-xs font-medium px-4 py-2">
        Student prototype from HuskyHacks 2026. Not a Sound Credit Union product. All people and payments are made up. The checks are acted out and the microphone is never used.
      </p>
      <Header />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6">
        {/* TAB 1: LIVE INTERACTIVE PHONE DEMO */}
        {activeTab === 'demo' && (
          <div className="space-y-6">
            <DualPhoneController />

            {/* LIVE IN-BETWEEN CHECKS PIPELINE */}
            <TransactionChecksPipeline />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start justify-items-center">
              {/* Left: Sender Phone */}
              <div className="w-full flex flex-col items-center">
                <div className="text-center mb-2.5">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
                    Step 1: The sender
                  </span>
                  <p className="text-[11px] text-slate-600 mt-1">Checks now. Can cancel before release</p>
                </div>
                <SenderPhone />
              </div>

              {/* Right: Recipient Phone */}
              <div className="w-full flex flex-col items-center">
                <div className="text-center mb-2.5">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-800 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                    Step 2: The recipient
                  </span>
                  <p className="text-[11px] text-slate-600 mt-1">Can check later, within 4 hours</p>
                </div>
                <RecipientPhone />
              </div>
            </div>

            {/* Sleek 3-Pillar Summary Strip (Clean & Uncrowded) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              <div className="glass-panel p-4 rounded-2xl flex items-center gap-3 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-xl shrink-0">
                  🧠
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Interrupt the call</div>
                  <div className="text-[11px] text-slate-600">Three words to make someone stop and think</div>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-2xl flex items-center gap-3 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200/80 flex items-center justify-center text-xl shrink-0">
                  ⚖️
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Pause the payment</div>
                  <div className="text-[11px] text-slate-600">Before it leaves the account</div>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-2xl flex items-center gap-3 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200/80 flex items-center justify-center text-xl shrink-0">
                  🎙️
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Sound check</div>
                  <div className="text-[11px] text-slate-600">A future idea. Not built</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: THE 4 PRE-SETTLEMENT CHECKS */}
        {activeTab === 'checks' && <PreSettlementChecksPage />}

        {/* TAB 3: ISO 20022 & ZK-SNARK ARCHITECTURE */}
        {activeTab === 'isozk' && <Iso20022ZkSnarkPage />}

        {/* TAB 4: BUSINESS MODELS & MARKET MOAT */}
        {activeTab === 'business' && <BusinessModelsAndMoatPage />}

        {/* TAB 4: USE CASES & PERSONAS */}
        {activeTab === 'usecases' && <UseCasesPage />}

        {/* TAB 5: PRIVACY, LEGAL & US REGULATIONS */}
        {activeTab === 'privacy' && <PrivacyRegulationsPage />}
      </main>

      <Footer />
    </div>
  )
}
