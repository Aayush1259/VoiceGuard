import React from 'react'

export function PreSettlementChecksPage() {
  const checks = [
    {
      num: '01',
      title: 'Hold the payment',
      timing: 'Before sending',
      icon: '⚡',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
      stat: 'Every transfer is held',
      statSub: 'The demo does not score risk yet',
      chips: [
        'The idea: hold only transfers that look unusual',
        'Signs could be a new recipient, a large amount or a recent password reset',
        'A points system is written in the code but not connected',
      ],
      takeaway: 'How often it would hold a normal payment by mistake.',
    },
    {
      num: '02',
      title: 'Say three words',
      timing: 'Sender',
      icon: '🎙️',
      badgeColor: 'bg-teal-100 text-teal-900 border-teal-300',
      stat: 'Always the same words',
      statSub: 'harbor, violet, seven',
      chips: [
        'The idea: saying unexpected words interrupts the scammer on the phone',
        'A real version would pick new words each time and let them expire',
        'People who cannot speak can tap the words',
      ],
      takeaway: 'Whether it really makes people stop, or whether a scammer can talk them through it.',
    },
    {
      num: '03',
      title: 'Sound check',
      timing: 'Future idea',
      icon: '🔒',
      badgeColor: 'bg-indigo-100 text-indigo-900 border-indigo-300',
      stat: 'No sound is played',
      statSub: 'The microphone is never used',
      chips: [
        'The idea: the phone plays a high tone and listens for it',
        'The timing could suggest that the voice is close to the phone',
        'It would not prove that a voice is human',
      ],
      takeaway: 'Whether phones can do this reliably, and how easily it can be fooled.',
    },
    {
      num: '04',
      title: 'Show who is being paid',
      timing: 'Before release',
      icon: '🛑',
      badgeColor: 'bg-rose-100 text-rose-900 border-rose-300',
      stat: 'Real name on screen',
      statSub: 'The sender can cancel or approve',
      chips: [
        'Shows the name behind the account',
        'Warns about common stories, such as a "safe vault"',
        'Only the sender can release the money',
      ],
      takeaway: 'How many people cancel a scam, and how many cancel a real payment.',
    },
  ]

  return (
    <div className="space-y-8 max-w-5xl mx-auto py-2">
      {/* Header Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl shadow-sm space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            The idea in four steps
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          What happens between Send and the money leaving
        </h2>
        <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
          Each card shows the idea, what the demo really does, and what we do not know yet. None of it has been tested with real people.
        </p>
      </div>

      {/* The 4 Visual Bento Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {checks.map((chk) => (
          <div
            key={chk.num}
            className="glass-panel p-6 sm:p-7 rounded-3xl space-y-5 hover:shadow-lg transition-all flex flex-col justify-between bg-white/80"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-xl shadow-xs">
                    {chk.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase text-slate-600 block">
                      Check {chk.num}
                    </span>
                    <h3 className="font-extrabold text-base text-slate-900">{chk.title}</h3>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                  {chk.timing}
                </span>
              </div>

              {/* Stat Callout */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-between">
                <div>
                  <div className="text-lg font-black text-slate-900 tracking-tight">{chk.stat}</div>
                  <div className="text-xs text-slate-600 font-medium">{chk.statSub}</div>
                </div>
                <span className={`text-[10px] font-bold font-mono px-2.5 py-1 rounded-full border ${chk.badgeColor}`}>
                  Acted out
                </span>
              </div>

              {/* Chips */}
              <div className="space-y-2 pt-1">
                {chk.chips.map((chip, cIdx) => (
                  <div key={cIdx} className="flex items-start gap-2.5 text-xs text-slate-600 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-1.5 shrink-0"></span>
                    <span>{chip}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Takeaway */}
            <div className="pt-3 border-t border-slate-100 text-xs text-teal-900 font-medium bg-teal-50/70 p-3 rounded-2xl border border-teal-100">
              <span className="text-teal-800 font-bold block text-[10px] uppercase font-mono mb-0.5">Still to test:</span>
              {chk.takeaway}
            </div>
          </div>
        ))}
      </div>

      {/* Visual Asynchronous vs Synchronous Explainer */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-7 sm:p-8 rounded-3xl shadow-xl space-y-4">
        <div className="flex items-center gap-2.5 text-teal-400 font-bold text-base sm:text-lg">
          <span className="text-xl">⏳</span>
          <span>Do both people have to be there at the same time?</span>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
          <strong>No.</strong> The sender checks right away. The payment then waits for up to 4 hours, so the recipient can answer when free. The 4 hours are our choice for the demo.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 text-xs">
          <div className="p-4 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-1">
            <span className="font-bold text-teal-300 text-sm block">1. The sender checks now</span>
            <p className="text-slate-400 leading-relaxed">Eleanor says the three words, or taps them.</p>
          </div>
          <div className="p-4 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-1">
            <span className="font-bold text-amber-300 text-sm block">2. The payment waits</span>
            <p className="text-slate-400 leading-relaxed">The money stays in the account while the recipient answers.</p>
          </div>
          <div className="p-4 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-1">
            <span className="font-bold text-emerald-300 text-sm block">3. The sender can cancel</span>
            <p className="text-slate-400 leading-relaxed">The sender can stop the payment at any point before release.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
