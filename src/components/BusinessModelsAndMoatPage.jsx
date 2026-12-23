import React, { useState } from 'react'

export function BusinessModelsAndMoatPage() {
  const [activeModel, setActiveModel] = useState('B2B')
  const [activeMoatTab, setActiveMoatTab] = useState('dual')

  const businessModels = {
    C2C: {
      title: 'Person to person',
      icon: '👥',
      badge: 'Family and friends',
      example: 'Eleanor is told to move $8,500 to a "safe vault".',
      threat: 'A caller pretends to be a relative, a partner or the bank.',
      howItWorks: 'The payment is held. The recipient is asked to check in their own banking app, and the sender sees the name on the account.',
      value: 'Only works if the recipient\u2019s bank takes part too.',
      parties: { initiator: 'The person paying', responder: 'The person being paid', holdWindow: 'Up to 4 hours' },
      amount: '$8,500',
      rail: 'Instant payment',
    },
    B2C: {
      title: 'Business to person',
      icon: '🧾',
      badge: 'Refunds and job checks',
      example: 'Marcus gets a check from a remote "employer" and is asked to send $1,800 on.',
      threat: 'A fake check or refund arrives, then part of it has to be "sent back".',
      howItWorks: 'Before the money goes out again, the app asks what it is for and explains the scam.',
      value: 'People may not answer the question honestly while someone is coaching them.',
      parties: { initiator: 'A business', responder: 'The member', holdWindow: 'Up to 24 hours' },
      amount: '$1,800',
      rail: 'ACH',
    },
    C2B: {
      title: 'Person to business',
      icon: '🏠',
      badge: 'Large one-off payments',
      example: 'Sarah pays $6,500 to a contractor for a new kitchen.',
      threat: 'An email with changed bank details sends a house or building payment to someone else.',
      howItWorks: 'The payment is held while the business checks in from its registered profile.',
      value: 'Slows down honest payments too, so the check has to be quick.',
      parties: { initiator: 'A homeowner', responder: 'A contractor or title company', holdWindow: 'Up to 4 hours' },
      amount: '$6,500',
      rail: 'Wire',
    },
    B2B: {
      title: 'Business to business',
      icon: '🏢',
      badge: 'Invoices',
      example: 'A clerk pays a $45,000 invoice after an email about new bank details.',
      threat: 'Someone pretends to be the boss or a supplier and asks for an urgent payment.',
      howItWorks: 'The payment is held until a second person in the company, such as the finance lead, checks it.',
      value: 'Asking for a second person is already common. The new part is only the way they are asked.',
      parties: { initiator: 'The clerk', responder: 'The finance lead', holdWindow: 'Up to 4 hours' },
      amount: '$45,000',
      rail: 'Wire',
    },
  }

  const moats = [
    {
      id: 'dual',
      title: '1. Ask both sides',
      marketDoes:
        'Checks often look at the sender. If the real member is being coached, those checks can pass.',
      voiceGuardDoes:
        'The recipient is asked too, and the sender sees who that is. The other bank would have to take part.',
      badge: 'Shown in the demo',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    },
    {
      id: 'vault',
      title: '2. Pause before sending',
      marketDoes:
        'Once an instant payment or a wire has gone out, it is hard to get back.',
      voiceGuardDoes:
        'The payment waits in the account while the checks happen. Honest payments wait as well.',
      badge: 'Shown in the demo',
      badgeColor: 'bg-teal-100 text-teal-800 border-teal-300',
    },
    {
      id: 'watermark',
      title: '3. Check that the voice is close',
      marketDoes:
        'Software that listens for fake voices has to keep up with new voice tools.',
      voiceGuardDoes:
        'A tone played and heard by the same phone could suggest that the voice is nearby. We have not built this.',
      badge: 'Future idea',
      badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    },
    {
      id: 'privacy',
      title: '4. Keep no voice data',
      marketDoes:
        'A stored voiceprint can leak, and a person cannot change their voice.',
      voiceGuardDoes:
        'The plan is to check the words on the phone and keep no recording. The demo never turns on the microphone.',
      badge: 'Design goal',
      badgeColor: 'bg-cyan-100 text-cyan-800 border-cyan-300',
    },
  ]

  const current = businessModels[activeModel]

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Page Header */}
      <div className="glass-panel p-6 sm:p-7 rounded-3xl shadow-lg shadow-slate-200/50 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Where it could be used
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          The same idea for four kinds of payment
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
          These are examples we wrote for the hackathon. The amounts are made up, and no bank or business has tried this.
        </p>
      </div>

      {/* Interactive Business Model Selector Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {Object.entries(businessModels).map(([key, model]) => {
          const isSelected = activeModel === key
          return (
            <button
              key={key}
              onClick={() => setActiveModel(key)}
              className={`p-4 rounded-3xl text-left transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                isSelected
                  ? 'bg-gradient-to-br from-white to-teal-50/70 border-2 border-teal-600 shadow-md shadow-teal-900/10 scale-[1.02]'
                  : 'glass-panel hover:bg-white text-slate-600'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{model.icon}</span>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                      isSelected ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {key}
                  </span>
                </div>
                <div className="font-extrabold text-xs text-slate-900">{model.title}</div>
                <div className="text-[10px] text-slate-600 font-medium line-clamp-1 mt-0.5">
                  {model.badge}
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono">
                <span className="text-slate-600">Payment type</span>
                <span className="font-bold text-teal-700">{model.rail}</span>
              </div>
            </button>
          )
        })}
      </div>

      {/* Active Model Deep-Dive Bento Card */}
      <div className="glass-panel p-6 sm:p-7 rounded-3xl shadow-lg shadow-slate-200/50 space-y-5 animate-float transition-all">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-700 flex items-center justify-center text-2xl text-white shadow-md">
              {current.icon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-900 border border-teal-200">
                  {activeModel}
                </span>
                <span className="text-xs font-mono text-slate-600">{current.badge}</span>
              </div>
              <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight mt-0.5">
                {current.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-slate-600">Example amount:</span>
            <span className="font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              {current.amount}
            </span>
          </div>
        </div>

        {/* 3-Column Visual Flow for Active Business Model */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/80 space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase text-rose-700 block">
              The scam
            </span>
            <p className="text-slate-800 font-semibold leading-snug">{current.threat}</p>
            <div className="pt-2 border-t border-rose-200/60 text-[11px] text-slate-600">
              <strong className="text-rose-900">Example:</strong> {current.example}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200/80 space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase text-teal-800 block">
              What the idea does
            </span>
            <p className="text-slate-800 font-medium leading-relaxed">{current.howItWorks}</p>
            <div className="pt-2 border-t border-teal-200/60 text-[11px] text-teal-900 font-semibold">
              <span>Hold: {current.parties.holdWindow}</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200/80 space-y-2 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase text-indigo-800 block">
                Who is asked
              </span>
              <div className="space-y-1.5 mt-2">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-600">Sends:</span>
                  <span className="font-bold text-slate-800">{current.parties.initiator}</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-600">Checks:</span>
                  <span className="font-bold text-slate-800">{current.parties.responder}</span>
                </div>
              </div>
            </div>

            <div className="p-2.5 bg-white rounded-xl border border-indigo-200 text-[11px] text-indigo-900 font-bold">
              Limit: {current.value}
            </div>
          </div>
        </div>
      </div>

      {/* What is different about the idea */}
      <div className="glass-panel p-6 sm:p-7 rounded-3xl shadow-lg shadow-slate-200/50 space-y-4">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            What is different
          </span>
          <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight mt-1">
            Four parts of the idea
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            We have not compared this with products that banks already use.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {moats.map((m) => (
            <div
              key={m.id}
              className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-xs space-y-3 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-slate-900">{m.title}</h4>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${m.badgeColor}`}>
                    {m.badge}
                  </span>
                </div>

                <div className="p-3 bg-rose-50/60 rounded-xl border border-rose-100 text-xs text-slate-700 space-y-1">
                  <span className="text-rose-800 font-bold text-[10px] uppercase font-mono block">
                    The problem:
                  </span>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{m.marketDoes}</p>
                </div>

                <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-100 text-xs text-slate-800 space-y-1">
                  <span className="text-emerald-800 font-bold text-[10px] uppercase font-mono block">
                    The idea:
                  </span>
                  <p className="text-[11px] text-emerald-950 font-semibold leading-relaxed">{m.voiceGuardDoes}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
