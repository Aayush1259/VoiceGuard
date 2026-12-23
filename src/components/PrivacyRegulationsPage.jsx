import React, { useState } from 'react'

export function PrivacyRegulationsPage() {
  const [activeSubTab, setActiveSubTab] = useState('zero-audio')
  const [activeFaq, setActiveFaq] = useState(null)

  const subTabs = [
    { id: 'zero-audio', label: 'No recordings', icon: '🛡️' },
    { id: 'comparison', label: 'Compared with codes', icon: '⚖️' },
    { id: 'crypto', label: 'Security plan', icon: '🔒' },
    { id: 'bank-law', label: 'Laws and questions', icon: '🏛️' },
  ]

  const comparison = [
    {
      method: 'Text message code',
      icon: '💬',
      pros: 'Familiar and works on any phone.',
      cons: 'A caller can ask the member to read the code out. Phone numbers can also be stolen.',
      scamDefense: 'Weak',
      statusColor: 'text-rose-800 bg-rose-50 border-rose-200',
    },
    {
      method: 'Email code',
      icon: '✉️',
      pros: 'Does not depend on the phone number.',
      cons: 'A caller can ask for this code too.',
      scamDefense: 'Weak',
      statusColor: 'text-rose-800 bg-rose-50 border-rose-200',
    },
    {
      method: 'PIN or pattern',
      icon: '🔢',
      pros: 'Quick and works offline.',
      cons: 'The member knows it and can be told to type it in.',
      scamDefense: 'Weak',
      statusColor: 'text-rose-800 bg-rose-50 border-rose-200',
    },
    {
      method: 'Face or fingerprint',
      icon: '👤',
      pros: 'Quick, and helps if a phone is stolen.',
      cons: 'Shows who is holding the phone, not whether someone is pressuring them.',
      scamDefense: 'Weak',
      statusColor: 'text-rose-800 bg-rose-50 border-rose-200',
    },
    {
      method: 'Three spoken words (our idea)',
      icon: '🎙️',
      pros: 'May interrupt the call and give the member a moment to think.',
      cons: 'Takes longer. A scammer may talk the member through it.',
      scamDefense: 'Not tested',
      statusColor: 'text-amber-900 bg-amber-50 border-amber-200',
    },
    {
      method: 'Tapping the words (our idea)',
      icon: '♿',
      pros: 'Works for people who cannot speak or are somewhere noisy.',
      cons: 'Less of an interruption than speaking.',
      scamDefense: 'Not tested',
      statusColor: 'text-amber-900 bg-amber-50 border-amber-200',
    },
  ]

  const regulations = [
    {
      title: 'Regulation E (12 CFR Part 1005)',
      badge: 'Federal',
      summary: 'Protects people when someone else moves money from their account without permission. Payments a member was tricked into sending are often not covered.',
      voiceGuardRole: 'Pausing before the money leaves matters more when a refund is unlikely.',
    },
    {
      title: 'UCC Article 4A',
      badge: 'Wire transfers',
      summary: 'Covers many wire transfers between businesses and banks. Part of it asks whether the bank used a commercially reasonable security procedure.',
      voiceGuardRole: 'We do not know whether these checks would count as one.',
    },
    {
      title: 'Washington RCW 19.375',
      badge: 'Washington',
      summary: 'Limits adding biometric identifiers, such as voiceprints, to a database without notice and consent.',
      voiceGuardRole: 'The plan is to make no voiceprints and keep no recordings.',
    },
    {
      title: 'Call recording laws',
      badge: 'Federal and state',
      summary: 'Federal law generally needs one person on a call to agree to a recording. Washington generally needs everyone.',
      voiceGuardRole: 'The idea never listens to phone calls. It would only hear words said to the app.',
    },
  ]

  const faqs = [
    {
      q: 'Does this demo record me?',
      a: 'No. It never asks for the microphone, and nothing you do is sent to a server. The moving sound bars are a drawing.',
    },
    {
      q: 'Would a real version keep recordings of members?',
      a: 'The plan is no. The phone would check the three words and then delete the sound. That is a design goal, and nobody has built or checked it yet.',
    },
    {
      q: 'Why not just send a code?',
      a: 'A caller can ask the member to read a code out loud. Saying unexpected words may make the member stop and think. We have not tested whether it does.',
    },
    {
      q: 'What if someone cannot speak?',
      a: 'They can tap the words in order instead. We have not tested this with people who would need it.',
    },
  ]

  return (
    <div className="space-y-6 max-w-5xl mx-auto py-2">
      {/* Page Header */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl shadow-sm space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Design goals
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Privacy and law
        </h2>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          What a real version should do. None of this is built, and no lawyer or regulator has reviewed it.
        </p>

        {/* Clean Sub-Tab Switcher - Solves Crowding! */}
        <div className="flex flex-wrap items-center gap-2 pt-4">
          {subTabs.map((tab) => {
            const isSelected = activeSubTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? 'bg-teal-700 text-white shadow-sm'
                    : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* SUB-TAB 1: ZERO AUDIO RETENTION */}
      {activeSubTab === 'zero-audio' && (
        <div className="space-y-5 animate-float">
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-7 sm:p-8 rounded-3xl shadow-lg space-y-4">
            <div className="flex items-center gap-2.5 text-emerald-400 font-bold text-base sm:text-lg">
              <span className="text-2xl">🛡️</span>
              <span>The goal: keep no recordings</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
              A stored voice can leak, and a person cannot change it like a password. A real version should not keep one. <strong>This demo never turns on the microphone, so there is nothing to keep.</strong>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3">
              <div className="p-5 bg-slate-800/90 rounded-2xl border border-slate-700 space-y-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm">
                  1
                </div>
                <h4 className="font-bold text-white text-sm">Check on the phone</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  The phone would listen for the three words, then delete the sound without saving a file.
                </p>
              </div>

              <div className="p-5 bg-slate-800/90 rounded-2xl border border-slate-700 space-y-2">
                <div className="w-8 h-8 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <h4 className="font-bold text-white text-sm">Make no voiceprints</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  It would check what was said, not who said it.
                </p>
              </div>

              <div className="p-5 bg-slate-800/90 rounded-2xl border border-slate-700 space-y-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-sm">
                  3
                </div>
                <h4 className="font-bold text-white text-sm">Send only the result</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  The bank would get a signed yes or no with the time, and no sound.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: VOICE VS OTP & BIOMETRICS */}
      {activeSubTab === 'comparison' && (
        <div className="glass-panel p-6 sm:p-8 rounded-3xl shadow-sm space-y-5 bg-white/90 animate-float">
          <div>
            <h3 className="font-extrabold text-lg text-slate-900">
              How it compares when someone is being coached
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              This is our own judgement for one case: a scammer is on the phone, telling the member what to do. It is not test data.
            </p>
          </div>

          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Comparison table">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-600 font-mono text-xs bg-slate-50">
                  <th className="py-3 px-3 rounded-l-xl">Method</th>
                  <th className="py-3 px-3">Good at</th>
                  <th className="py-3 px-3">Problem</th>
                  <th className="py-3 px-3 rounded-r-xl">Against coaching</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {comparison.map((c) => (
                  <tr key={c.method} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-3 font-semibold text-slate-900 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{c.icon}</span>
                        <span>{c.method}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-slate-600 text-xs max-w-xs">{c.pros}</td>
                    <td className="py-3 px-3 text-slate-600 text-xs max-w-xs">{c.cons}</td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-mono border ${c.statusColor}`}>
                        {c.scamDefense}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: CRYPTOGRAPHY PIPELINE */}
      {activeSubTab === 'crypto' && (
        <div className="bg-slate-900 text-white p-7 sm:p-8 rounded-3xl shadow-lg space-y-6 animate-float">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-teal-400 bg-teal-950 px-3 py-1 rounded-full border border-teal-800">
              Not built
            </span>
            <h3 className="font-extrabold text-xl text-white mt-2">
              Security a real version would need
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              A list of plans. None of these are in the demo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-5 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-2">
              <span className="font-bold text-emerald-400 text-sm block">1. A protected connection</span>
              <p className="text-slate-300 leading-relaxed">
                Encrypt everything between the phone and the bank, with both sides proving who they are (mutual TLS).
              </p>
            </div>

            <div className="p-5 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-2">
              <span className="font-bold text-teal-400 text-sm block">2. New words each time</span>
              <p className="text-slate-300 leading-relaxed">
                Pick the words with a secure random generator, use them once, and let them expire after about a minute.
              </p>
            </div>

            <div className="p-5 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-2">
              <span className="font-bold text-indigo-400 text-sm block">3. Delete the sound</span>
              <p className="text-slate-300 leading-relaxed">
                Check the words on the phone, then clear the sound from memory.
              </p>
            </div>

            <div className="p-5 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-2">
              <span className="font-bold text-purple-400 text-sm block">4. The sound check</span>
              <p className="text-slate-300 leading-relaxed">
                Play a high tone and listen for it, to suggest that the voice is nearby. This may not work on every phone, and could be fooled.
              </p>
            </div>

            <div className="col-span-1 md:col-span-2 p-5 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-2">
              <span className="font-bold text-amber-400 text-sm block">5. A record that shows changes</span>
              <p className="text-slate-300 leading-relaxed">
                Sign each result, so a later change can be noticed. Store no sound with it.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: BANK ECONOMICS & LAWS */}
      {activeSubTab === 'bank-law' && (
        <div className="space-y-6 animate-float">
          {/* Bank Economics Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-panel p-5 rounded-2xl space-y-2 bg-white/90">
              <span className="text-xl">🏦</span>
              <h4 className="font-bold text-sm text-slate-900">The bank decides</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Bank staff should set what gets held and look at the unclear cases.
              </p>
            </div>

            <div className="glass-panel p-5 rounded-2xl space-y-2 bg-white/90">
              <span className="text-xl">💾</span>
              <h4 className="font-bold text-sm text-slate-900">Less to store</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                With no recordings, there is only a small record for each check.
              </p>
            </div>

            <div className="glass-panel p-5 rounded-2xl space-y-2 bg-white/90">
              <span className="text-xl">📈</span>
              <h4 className="font-bold text-sm text-slate-900">Cost is unknown</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                We have not worked out what this would cost or save. Holding honest payments has a cost too.
              </p>
            </div>
          </div>

          {/* Legal Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {regulations.map((r) => (
              <div key={r.title} className="glass-panel p-5 rounded-2xl space-y-2 bg-white/90">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900 text-xs sm:text-sm">{r.title}</span>
                  <span className="text-[10px] font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600 shrink-0">
                    {r.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong>In short:</strong> {r.summary}
                </p>
                <div className="pt-2 border-t border-slate-100">
                  <p className="text-xs text-teal-900 bg-teal-50/80 p-2.5 rounded-xl border border-teal-100 leading-relaxed">
                    <strong>For this idea:</strong> {r.voiceGuardRole}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* FAQs Accordion */}
          <div className="glass-panel p-6 sm:p-7 rounded-3xl space-y-3 bg-white/90">
            <h4 className="font-bold text-sm sm:text-base text-slate-900">
              Questions
            </h4>
            <div className="space-y-2 text-xs">
              {faqs.map((faq, idx) => {
                const isOpen = activeFaq === idx
                return (
                  <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full text-left p-3.5 bg-slate-50 hover:bg-slate-100 flex items-center justify-between font-semibold text-slate-900 cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-teal-700 font-bold">Q{idx + 1}:</span>
                        <span>{faq.q}</span>
                      </span>
                      <span className="text-slate-600 text-base">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && (
                      <div className="p-3.5 bg-white text-slate-600 text-xs leading-relaxed border-t border-slate-200">
                        {faq.a}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
