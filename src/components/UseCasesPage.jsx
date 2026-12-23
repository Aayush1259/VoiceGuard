import React from 'react'
import { PERSONAS } from '../data/personas.js'

export function UseCasesPage() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto py-2">
      {/* Page Header */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl shadow-sm space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Four made-up members
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Four stories in the demo
        </h2>
        <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
          Three scams and one real payment. The people, amounts and endings are written by us, not measured.
        </p>
      </div>

      {/* 4 Personas Bento Cards - Clean, Spacious, Uncrowded */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {PERSONAS.map((p) => (
          <div
            key={p.id}
            className="glass-panel p-6 sm:p-7 rounded-3xl space-y-5 hover:shadow-lg transition-all flex flex-col justify-between bg-white/80"
          >
            <div className="space-y-4">
              {/* Persona Top Info */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-slate-100 flex items-center justify-center text-2xl shadow-xs">
                    {p.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-base text-slate-900">{p.name}</span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {p.id}
                      </span>
                    </div>
                    <span className="text-xs text-slate-600">{p.role} &bull; Member since {p.memberSince}</span>
                  </div>
                </div>

                <span className="text-xs font-mono font-bold text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
                  ${p.transferAmount.toLocaleString()}
                </span>
              </div>

              {/* Threat Description */}
              <div className="space-y-1">
                <span className="text-[11px] uppercase font-bold text-rose-700 font-mono tracking-wide">
                  What happens
                </span>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  {p.description}
                </p>
              </div>

              {/* Defense Outcome */}
              <div className="p-3.5 bg-teal-50/70 border border-teal-200/80 rounded-2xl space-y-1">
                <span className="text-[11px] uppercase font-bold text-teal-800 font-mono tracking-wide">
                  What the demo does
                </span>
                <p className="text-xs sm:text-sm text-teal-950 font-medium leading-relaxed">
                  {p.expectedOutcome}
                </p>
              </div>
            </div>

            {/* Bottom Meta */}
            <div className="flex justify-between items-center text-xs font-mono text-slate-600 pt-3 border-t border-slate-100">
              <span>Rail: {p.rail}</span>
              <span>Usual transfer: ${p.baselineAvg}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Authorized Scams vs Account Takeover Comparison */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl shadow-sm space-y-5 bg-white/80">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
            Two different problems
          </span>
          <h3 className="font-extrabold text-lg sm:text-xl text-slate-900 mt-2 tracking-tight">
            Tricked into paying, or account stolen?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            In the first case the real member presses Send, so a login check alone does not help.
          </p>
        </div>

        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Comparison table">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-600 font-mono text-xs bg-slate-50/80">
                <th className="py-3 px-4 rounded-l-xl">Question</th>
                <th className="py-3 px-4">Tricked member (M1001, M1002)</th>
                <th className="py-3 px-4 rounded-r-xl">Stolen account (M1004)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr className="hover:bg-slate-50/60">
                <td className="py-3.5 px-4 font-semibold text-slate-900">Who sends the money?</td>
                <td className="py-3.5 px-4 text-rose-700 font-semibold">The real member, told what to do by a scammer</td>
                <td className="py-3.5 px-4">Someone else, with a stolen password</td>
              </tr>
              <tr className="hover:bg-slate-50/60">
                <td className="py-3.5 px-4 font-semibold text-slate-900">Does a login check help?</td>
                <td className="py-3.5 px-4 text-rose-700 font-semibold">Usually not. It really is the member</td>
                <td className="py-3.5 px-4 text-amber-700">It can, for example when the device is new</td>
              </tr>
              <tr className="hover:bg-slate-50/60">
                <td className="py-3.5 px-4 font-semibold text-slate-900">Refund under Regulation E?</td>
                <td className="py-3.5 px-4 text-rose-700 font-bold">Often not, because the member sent it</td>
                <td className="py-3.5 px-4 text-emerald-700 font-semibold">Generally yes, with limits if it is reported late</td>
              </tr>
              <tr className="hover:bg-slate-50/60">
                <td className="py-3.5 px-4 font-semibold text-slate-900">What the idea adds</td>
                <td className="py-3.5 px-4 text-teal-900 font-bold bg-teal-50/80 rounded-xl">
                  A pause, three words, and the real name of who is being paid
                </td>
                <td className="py-3.5 px-4 text-indigo-900 font-bold bg-indigo-50/80 rounded-xl">
                  A question to the member on the phone already on file
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
