import React, { useState } from 'react'

export function Iso20022ZkSnarkPage() {
  const [activeSection, setActiveSection] = useState('iso') // 'iso' | 'zk'
  const [isoStep, setIsoStep] = useState(1) // 1 to 4

  const isoSteps = [
    {
      num: 1,
      title: 'A payment starts',
      badge: 'pacs.008',
      color: 'border-slate-300 text-slate-800',
      desc: 'The member presses Send. Banks pass payment orders to each other as pacs.008 messages.',
    },
    {
      num: 2,
      title: 'VoiceGuard holds it',
      badge: 'pacs.002 (ACTC)',
      color: 'border-amber-400 bg-amber-50 text-amber-900',
      desc: 'The idea: the bank keeps the order inside and does not send it on yet.',
    },
    {
      num: 3,
      title: 'Ask for money back',
      badge: 'camt.056 (FRAD)',
      color: 'border-rose-400 bg-rose-50 text-rose-900',
      desc: 'Only needed if a payment has already gone out. The other bank can say no, which is why pausing first matters.',
    },
    {
      num: 4,
      title: 'A real payment goes',
      badge: 'pacs.002 (ACCP)',
      color: 'border-emerald-400 bg-emerald-50 text-emerald-900',
      desc: 'Both sides have checked, so the bank sends the payment on.',
    },
  ]

  const isoXmlPayloads = {
    1: `<!-- Step 1: the payment order -->
<FIToFICstmrCdtTrf>
  <GrpHdr>
    <MsgId>DEMO-2026-TX8921</MsgId>
    <CreDtTm>2026-10-18T07:14:02Z</CreDtTm>
    <NbOfTxs>1</NbOfTxs>
    <SttlmInf><SttlmMtd>CLRG</SttlmMtd></SttlmInf>
  </GrpHdr>
  <CdtTrfTxInf>
    <PmtId><EndToEndId>E2E-ELEANOR-8500</EndToEndId></PmtId>
    <IntrBkSttlmAmt Ccy="USD">8500.00</IntrBkSttlmAmt>
    <Dbtr><Nm>Eleanor Vance</Nm></Dbtr>
    <Cdtr><Nm>Safe Holding Escrow LLC</Nm></Cdtr>
  </CdtTrfTxInf>
</FIToFICstmrCdtTrf>`,
    2: `<!-- Step 2: held inside the bank -->
<FIToFIPmtStsRpt>
  <GrpHdr><MsgId>DEMO-HOLD-01</MsgId></GrpHdr>
  <TxInfAndSts>
    <StsId>TX-8921-HOLD</StsId>
    <TxSts>ACTC</TxSts> <!-- Format checked, not sent -->
    <StsRsnInf>
      <Rsn><Prtry>DEMO_HOLD</Prtry></Rsn>
      <AddtlInf>Waiting for both sides to check</AddtlInf>
    </StsRsnInf>
  </TxInfAndSts>
</FIToFIPmtStsRpt>`,
    3: `<!-- Step 3: asking the other bank to return a payment -->
<FIToFIPmtCxlReq>
  <GrpHdr><MsgId>DEMO-RECALL-01</MsgId></GrpHdr>
  <Undrlyg>
    <TxInf>
      <CxlId>CXL-8921-ELEANOR</CxlId>
      <OrgnlEndToEndId>E2E-ELEANOR-8500</OrgnlEndToEndId>
      <CxlRsnInf>
        <Rsn><Cd>FRAD</Cd></Rsn> <!-- Reason: fraud -->
        <AddtlInf>The member reports a scam</AddtlInf>
      </CxlRsnInf>
    </TxInf>
  </Undrlyg>
</FIToFIPmtCxlReq>`,
    4: `<!-- Step 4: both sides checked, payment accepted -->
<FIToFIPmtStsRpt>
  <GrpHdr><MsgId>DEMO-ACCEPT-01</MsgId></GrpHdr>
  <TxInfAndSts>
    <TxSts>ACCP</TxSts> <!-- Accepted -->
  </TxInfAndSts>
</FIToFIPmtStsRpt>`,
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto py-2">
      {/* Page Header */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
            Background reading
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          How this could fit with real bank messages
        </h2>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          Many payment systems use a shared message format called ISO 20022. This page shows where a pause could go, and an idea for later. The demo does not send or receive any bank messages.
        </p>

        {/* Section Switcher */}
        <div className="flex flex-wrap items-center gap-2 pt-3">
          <button
            onClick={() => setActiveSection('iso')}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeSection === 'iso'
                ? 'bg-indigo-700 text-white shadow-sm'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            <span>🏛️</span>
            <span>Bank messages (ISO 20022)</span>
          </button>

          <button
            onClick={() => setActiveSection('zk')}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeSection === 'zk'
                ? 'bg-teal-700 text-white shadow-sm'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            <span>🔐</span>
            <span>Idea for later: private proofs</span>
          </button>
        </div>
      </div>

      {/* SECTION 1: ISO 20022 BANKING RAIL FLOW */}
      {activeSection === 'iso' && (
        <div className="space-y-6 animate-float">
          {/* Stepper Card */}
          <div className="glass-panel p-6 sm:p-7 rounded-3xl shadow-sm space-y-4 bg-white/90">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <div>
                <h3 className="font-extrabold text-base text-slate-900">
                  A payment in four messages
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Pick a step to see a shortened example. They are for reading only and leave out required parts.
                </p>
              </div>
              <span className="text-xs font-mono text-indigo-700 font-bold bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-200 shrink-0">
                Step {isoStep} of 4
              </span>
            </div>

            {/* Stepper Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
              {isoSteps.map((s) => {
                const isSelected = isoStep === s.num
                return (
                  <button
                    key={s.num}
                    onClick={() => setIsoStep(s.num)}
                    className={`p-3 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/80 shadow-xs scale-[1.02]'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-mono font-bold mb-1">
                        <span className={isSelected ? 'text-indigo-800' : 'text-slate-600'}>
                          Step 0{s.num}
                        </span>
                        <span className="px-1.5 py-0.2 bg-white rounded border border-slate-200 text-slate-600">
                          {s.badge.split(' ')[0]}
                        </span>
                      </div>
                      <div className="font-bold text-xs text-slate-900 leading-snug">{s.title}</div>
                    </div>
                    <p className="text-[10px] text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                      {s.desc}
                    </p>
                  </button>
                )
              })}
            </div>

            {/* Interactive XML Message Payload Viewer */}
            <div className="bg-slate-950 text-slate-200 p-4 sm:p-5 rounded-2xl font-mono text-xs overflow-x-auto space-y-2 border border-slate-800 shadow-inner">
              <div className="flex items-center justify-between text-[11px] text-slate-400 pb-2 border-b border-slate-800">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Example message, shortened</span>
                </span>
                <span className="text-teal-400 font-bold">{isoSteps[isoStep - 1].badge}</span>
              </div>
              <pre tabIndex={0} aria-label="Example message" className="text-[11px] text-emerald-300 leading-relaxed overflow-x-auto py-1">
                {isoXmlPayloads[isoStep]}
              </pre>
            </div>
          </div>

          {/* Core Banking Rail Guarantees */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-panel p-5 rounded-2xl space-y-2 bg-white/90">
              <span className="text-xl">⚡</span>
              <h4 className="font-bold text-sm text-slate-900">Instant payments are quick</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                They are made to finish in seconds. A pause has to happen before the bank sends the order.
              </p>
            </div>

            <div className="glass-panel p-5 rounded-2xl space-y-2 bg-white/90">
              <span className="text-xl">🛑</span>
              <h4 className="font-bold text-sm text-slate-900">Getting money back is hard</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                A <code>camt.056</code> message only asks. If the money has already been moved on, there may be nothing to return.
              </p>
            </div>

            <div className="glass-panel p-5 rounded-2xl space-y-2 bg-white/90">
              <span className="text-xl">📜</span>
              <h4 className="font-bold text-sm text-slate-900">A record of the checks</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                A real version would need a record of who checked what and when. The demo does not keep one.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: PRIVATE PROOFS, AN IDEA FOR LATER */}
      {activeSection === 'zk' && (
        <div className="space-y-6 animate-float">
          <div className="glass-panel p-6 sm:p-7 rounded-3xl shadow-sm space-y-5 bg-white/90">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-900 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                Not built
              </span>
              <h3 className="font-extrabold text-lg sm:text-xl text-slate-900 mt-2">
                Could the phone prove the words matched without sending the voice?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                A zero-knowledge proof lets one side show that a calculation was done correctly without showing the private data that went into it. Here, the phone would check the words itself and send the bank only a short proof. No proof is made anywhere in this demo.
              </p>
            </div>

            <div className="bg-slate-900 text-white p-5 rounded-2xl space-y-2 text-xs border border-slate-800 leading-relaxed">
              <p>
                <strong className="text-teal-400">The bank would see:</strong> the words it asked for, the time, and the proof.
              </p>
              <p>
                <strong className="text-amber-400">The phone would keep private:</strong> the sound of the voice.
              </p>
              <p>
                <strong className="text-indigo-300">The bank would learn:</strong> that the check was run on some recording and passed.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-panel p-5 rounded-2xl space-y-2 bg-white/90">
              <span className="text-xl">❓</span>
              <h4 className="font-bold text-sm text-slate-900">What it would not prove</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                It would not show that the recording came from a live person. A played-back or made-up voice could pass the same check.
              </p>
            </div>

            <div className="glass-panel p-5 rounded-2xl space-y-2 bg-white/90">
              <span className="text-xl">📱</span>
              <h4 className="font-bold text-sm text-slate-900">Is it quick enough?</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Turning speech recognition into a proof takes a lot of work for a phone. We have not measured it.
              </p>
            </div>

            <div className="glass-panel p-5 rounded-2xl space-y-2 bg-white/90">
              <span className="text-xl">💡</span>
              <h4 className="font-bold text-sm text-slate-900">A simpler first step</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Check the words on the phone, send only a yes or no, and keep no recording.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
