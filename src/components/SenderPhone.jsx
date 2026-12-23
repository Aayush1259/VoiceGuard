import React from 'react'
import { useVoiceGuardStore, CHALLENGE_WORDS, VISUAL_WORD_OPTIONS } from '../store/useVoiceGuardStore.js'
import { PERSONAS_BY_ID } from '../data/personas.js'
import { SoundwaveCanvas } from './SoundwaveCanvas.jsx'

export function SenderPhone() {
  const {
    currentPersonaId,
    scenarioStep,
    triggerTransfer,
    verifySenderNow,
    verifyRecipientLater,
    senderCancelScam,
    bothApproveTransfer,
    resetDemo,
    isAccessibilityMode,
    enableAccessibilityMode,
    tapVisualWord,
    selectedVisualWords,
    visualWordError,
    answerJobQuestion,
    triggerTrustedDeviceAlert,
    lockCompromisedAccount,
    isReverseChallenge,
    isExternalSpeakerAttack,
    timeOfFlightDistance,
  } = useVoiceGuardStore()

  const persona = PERSONAS_BY_ID[currentPersonaId] || PERSONAS_BY_ID['M1001']

  const words = isReverseChallenge ? [...CHALLENGE_WORDS.sender].reverse() : CHALLENGE_WORDS.sender

  return (
    <div className={`w-full max-w-[340px] phone-case ${scenarioStep === 'SENDER_VERIFYING' ? 'animate-ringing' : ''}`}>
      <div className="phone-screen">
        {/* Status Bar with Interactive Dynamic Island */}
        <div className="pt-2 px-3.5 pb-1.5 flex items-center justify-between text-[11px] font-semibold text-slate-800 bg-white border-b border-slate-100 select-none">
          <span className="font-mono text-xs font-bold text-slate-900">9:41</span>
          
          {/* Dynamic Island */}
          <div className={`transition-all duration-300 mx-auto -mt-0.5 flex items-center justify-between overflow-hidden shadow-xs ${
            scenarioStep === 'SENDER_VERIFYING'
              ? 'w-48 h-5.5 bg-slate-950 text-white rounded-full px-2.5 text-[9px] border border-teal-500/50'
              : scenarioStep === 'OUTCOME_CANCELLED'
              ? 'w-48 h-5.5 bg-rose-950 text-rose-300 rounded-full px-2.5 text-[9px] border border-rose-500/50'
              : scenarioStep === 'OUTCOME_APPROVED'
              ? 'w-44 h-5.5 bg-emerald-950 text-emerald-300 rounded-full px-2.5 text-[9px] border border-emerald-500/50'
              : 'w-20 h-4 bg-slate-950 rounded-full'
          }`}>
            {scenarioStep === 'SENDER_VERIFYING' ? (
              <>
                <span className="flex items-center gap-1 font-mono font-bold text-teal-300 truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
                  Payment on hold
                </span>
                <span className="text-[9px] font-mono text-slate-400">Demo</span>
              </>
            ) : scenarioStep === 'OUTCOME_CANCELLED' ? (
              <>
                <span className="font-bold text-rose-300">🛑 Cancelled</span>
                <span className="font-mono text-[9px] text-emerald-400">Safe</span>
              </>
            ) : scenarioStep === 'OUTCOME_APPROVED' ? (
              <>
                <span className="font-bold text-emerald-300">✓ Released</span>
                <span className="text-[9px] text-emerald-400">Demo</span>
              </>
            ) : (
              <span className="w-2.5 h-2.5 rounded-full bg-slate-800 mx-auto"></span>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-[10px] text-slate-700 font-mono">
            <span className="text-[9px] font-bold text-teal-800">5G</span>
            <span>100%</span>
          </div>
        </div>

        {/* Sender App Bar */}
        <div className="px-4 py-2.5 bg-white border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-teal-700 flex items-center justify-center text-white font-bold text-xs">
              S
            </div>
            <div>
              <span className="font-bold text-xs text-slate-900 block leading-tight">Demo Credit Union</span>
              <span className="text-[9px] text-slate-600">Sender ({persona.name})</span>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-full text-[11px] text-slate-700 font-medium">
            <span>{persona.avatar}</span>
            <span>{persona.name.split(' ')[0]}</span>
          </div>
        </div>

        {/* Dynamic Screen Content */}
        <div className="flex-1 p-4 flex flex-col justify-between bg-slate-50 relative overflow-hidden">
          {/* 1. TRANSFER FORM */}
          {scenarioStep === 'TRANSFER_FORM' && (
            <div className="space-y-3.5 my-auto">
              <div className="text-center">
                <span className="text-[10px] uppercase font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
                  {persona.rail}
                </span>
                <h3 className="text-sm font-bold text-slate-900 mt-1">Review & Send</h3>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs">
                <span className="text-[10px] text-slate-600 uppercase font-bold block mb-0.5">From Account</span>
                <div className="flex justify-between font-medium text-slate-800">
                  <span>Checking (..4821)</span>
                  <span className="font-mono font-bold">$14,250.00</span>
                </div>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs space-y-0.5">
                <span className="text-[10px] text-slate-600 uppercase font-bold block">Recipient</span>
                <div className="font-semibold text-slate-900 truncate">{persona.recipient}</div>
                <span className="text-[10px] text-amber-700 font-medium">First-time recipient</span>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-slate-200 text-center">
                <span className="text-[10px] text-slate-600 uppercase font-bold block">Transfer Amount</span>
                <div className="text-2xl font-black font-mono text-slate-900 mt-0.5">
                  ${persona.transferAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
              </div>

              <button
                onClick={triggerTransfer}
                className="w-full py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs transition-colors shadow-sm cursor-pointer"
              >
                Send &rarr;
              </button>
            </div>
          )}

          {/* 2. SENDER VERIFYING RIGHT NOW */}
          {scenarioStep === 'SENDER_VERIFYING' && (
            <div className="space-y-3.5 my-auto text-center">
              {!isAccessibilityMode ? (
                <>
                  <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-700 mx-auto flex items-center justify-center text-xl shadow-inner">
                    🎙️
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider font-bold text-teal-700 block">
                      Sender Verification
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 mt-0.5">Check your side first</h4>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      Saying unexpected words is meant to interrupt a scam call.
                    </p>
                  </div>

                  {/* Live Soundwave Canvas Visualizer */}
                  <div className="bg-slate-900/90 rounded-2xl p-2 border border-slate-800 shadow-inner">
                    <div className="flex items-center justify-between px-2 text-[9px] font-mono text-teal-400 pb-0.5">
                      <span>DRAWING, NOT REAL SOUND</span>
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                        Mic off
                      </span>
                    </div>
                    <SoundwaveCanvas isActive={true} isAlert={isExternalSpeakerAttack} height={32} />
                  </div>

                  <div className="bg-white p-3 rounded-2xl border border-slate-200 space-y-1.5 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] uppercase font-bold text-slate-600 block">
                        {isReverseChallenge ? 'Say these words in this order:' : 'Say these 3 words:'}
                      </span>
                      {isReverseChallenge && (
                        <span className="text-[8px] font-mono font-bold bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded border border-amber-300">
                          Reversed
                        </span>
                      )}
                    </div>
                    <div className="flex justify-center gap-1.5 font-mono text-xs font-black text-slate-900">
                      {words.map((w) => (
                        <span key={w} className="px-2 py-1 bg-slate-100 rounded-lg border border-slate-200">
                          {w}
                        </span>
                      ))}
                    </div>

                    {/* Ultrasonic Time-of-Flight Status */}
                    {isExternalSpeakerAttack ? (
                      <div className="p-2 rounded-xl bg-rose-50 border border-rose-300 text-[10px] text-rose-900 text-left font-medium">
                        <div className="flex items-center justify-between font-bold">
                          <span>⚠️ Example: played from another speaker</span>
                          <span className="font-mono text-rose-700">{timeOfFlightDistance} cm</span>
                        </div>
                        <p className="text-[9px] text-rose-700 mt-0.5">
                          The idea would stop here. Turn "Played-back voice" off to go on. These distances are made up.
                        </p>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between text-[9px] font-mono text-emerald-800 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200">
                        <span>Sound check (example)</span>
                        <span>{timeOfFlightDistance} cm</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 pt-1">
                    <button
                      onClick={verifySenderNow}
                      disabled={isExternalSpeakerAttack}
                      className="w-full py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-200 disabled:text-slate-700 disabled:cursor-not-allowed text-white font-bold text-xs shadow-sm cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <span>{isExternalSpeakerAttack ? 'Stopped by the sound check' : 'Pretend to say the 3 words'}</span>
                    </button>
                    <button
                      onClick={enableAccessibilityMode}
                      className="w-full py-1 text-[11px] text-teal-700 hover:text-teal-900 font-medium underline flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <span>♿</span>
                      <span>Cannot speak? Tap the words instead</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 mx-auto flex items-center justify-center text-lg">
                    ♿
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Tap the words instead</span>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      Tap in this order: <strong>{words.join(', ')}</strong>
                    </p>
                    <p role="status" className="text-[11px] text-rose-800 font-semibold min-h-4">
                      {visualWordError ? 'That was not the next word. Start again.' : ''}
                    </p>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-200 text-left space-y-1.5">
                    <div className="grid grid-cols-3 gap-1.5 pt-1">
                      {VISUAL_WORD_OPTIONS.map((w) => {
                        const isSelected = selectedVisualWords.includes(w)
                        return (
                          <button
                            key={w}
                            onClick={() => tapVisualWord(w)}
                            className={`py-2 px-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-teal-700 text-white shadow-xs'
                                : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                            }`}
                          >
                            {w}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 3. SENDER DONE -> WAITING ASYNCHRONOUSLY FOR RECIPIENT */}
          {scenarioStep === 'SENDER_DONE_WAITING_RECEIVER' && (
            <div className="space-y-3.5 my-auto text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center text-2xl shadow-inner">
                ✓
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  Sender check done
                </span>
                <h4 className="text-sm font-bold text-slate-900 mt-1.5">The payment is on hold</h4>
                <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                  The word check is done (acted out). <strong className="text-slate-900">${persona.transferAmount.toLocaleString()}</strong> stays on hold until the recipient does their check.
                </p>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-200 text-left text-xs space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-600">Sender Status:</span>
                  <span className="text-emerald-700 font-bold">Done</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-600">Recipient Status:</span>
                  <span className="text-amber-700 font-mono font-semibold">Waiting (up to 4 hours)</span>
                </div>
                <p className="text-[10px] text-slate-600 pt-1 border-t border-slate-100">
                  In the idea, the recipient gets a message and answers when free.
                </p>
              </div>

              {/* Crucial: Sender can cancel at ANY time while waiting! */}
              <div className="pt-1 space-y-2">
                <button
                  onClick={senderCancelScam}
                  className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer shadow-xs flex items-center justify-center gap-1.5"
                >
                  <span>🛑</span>
                  <span>I think this is a scam. Cancel</span>
                </button>
                <button
                  onClick={verifyRecipientLater}
                  className="w-full py-2 rounded-xl bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 text-indigo-800 font-semibold text-[11px] cursor-pointer"
                >
                  Continue as the recipient &rarr;
                </button>
              </div>
            </div>
          )}

          {/* 4. REVIEW DECISION (BOTH SIDES COMPLETED) */}
          {scenarioStep === 'REVIEW_DECISION' && (
            <div className="space-y-3 my-auto">
              <div className="bg-emerald-50 border border-emerald-200 p-2 rounded-xl text-center">
                <span className="text-[11px] font-bold text-emerald-800 block">
                  Both sides checked (acted out)
                </span>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs space-y-1.5">
                <span className="text-[10px] text-slate-600 uppercase font-bold block">Who is being paid</span>
                <div className="flex justify-between">
                  <span className="text-slate-600">Payee:</span>
                  <span className="font-bold text-slate-900 truncate max-w-[140px]">{persona.recipient}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Amount:</span>
                  <span className="font-mono font-bold text-slate-900">${persona.transferAmount.toLocaleString()}</span>
                </div>

                {currentPersonaId === 'M1001' ? (
                  <div className="p-2 bg-rose-50 border border-rose-200 rounded-lg text-[10px] text-rose-800 leading-snug">
                    <strong>⚠️ Stop and think:</strong> A real bank will not ask you to move your money to a "safe vault".
                  </div>
                ) : (
                  <div className="p-2 bg-emerald-50 border border-emerald-200 rounded-lg text-[10px] text-emerald-800 leading-snug">
                    <strong>Example check:</strong> the name matches the contractor Sarah hired. This contractor is made up.
                  </div>
                )}
              </div>

              <div className="space-y-2">
                {currentPersonaId === 'M1001' ? (
                  <button
                    onClick={senderCancelScam}
                    className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>🛑</span>
                    <span>Cancel the transfer</span>
                  </button>
                ) : (
                  <button
                    onClick={bothApproveTransfer}
                    className="w-full py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs shadow-sm cursor-pointer"
                  >
                    Approve and send
                  </button>
                )}
              </div>
            </div>
          )}

          {/* OUTCOME CANCELLED */}
          {scenarioStep === 'OUTCOME_CANCELLED' && (
            <div className="space-y-3.5 my-auto text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center text-3xl shadow-xs">
                🛡️
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  Transfer cancelled
                </span>
                <h4 className="text-base font-black text-slate-900 mt-1.5">The money stayed put</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  <strong className="text-slate-900">${persona.transferAmount.toLocaleString()}</strong> never left the account in this story.
                </p>
              </div>

              <button
                onClick={resetDemo}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs cursor-pointer"
              >
                Restart Demo
              </button>
            </div>
          )}

          {/* OUTCOME APPROVED */}
          {scenarioStep === 'OUTCOME_APPROVED' && (
            <div className="space-y-3.5 my-auto text-center">
              <div className="w-14 h-14 rounded-full bg-teal-100 text-teal-700 mx-auto flex items-center justify-center text-3xl shadow-xs">
                ✓
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                  Released
                </span>
                <h4 className="text-base font-bold text-slate-900 mt-1.5">Transfer sent</h4>
                <p className="text-xs text-slate-600 mt-1">
                  ${persona.transferAmount.toLocaleString()} was sent in this story. No real money moved.
                </p>
              </div>

              <button
                onClick={resetDemo}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs cursor-pointer"
              >
                Restart Demo
              </button>
            </div>
          )}

          {/* M1002 & M1004 flows */}
          {scenarioStep === 'QUESTIONNAIRE' && (
            <div className="space-y-3.5 my-auto">
              <div className="text-center">
                <span className="text-[10px] uppercase font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-200">
                  One question
                </span>
                <h3 className="text-sm font-bold text-slate-900 mt-1">What is this money for?</h3>
              </div>
              <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-2 text-xs">
                <span className="font-semibold text-slate-800 block">
                  Marcus, why are you sending this $1,800 today?
                </span>
                <div className="space-y-1.5">
                  <button
                    onClick={() => answerJobQuestion('supplies')}
                    className="w-full text-left p-2.5 rounded-lg border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/50 text-slate-700 transition-colors cursor-pointer"
                  >
                    💼 Remote employer sent me a check and asked me to buy home office equipment
                  </button>
                  <button
                    onClick={() => answerJobQuestion('personal')}
                    className="w-full text-left p-2.5 rounded-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
                  >
                    🤝 Personal payment to a friend
                  </button>
                </div>
              </div>
            </div>
          )}

          {scenarioStep === 'SCAM_WARNING' && (
            <div className="space-y-3.5 my-auto text-center">
              <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 mx-auto flex items-center justify-center text-2xl shadow-inner">
                🛑
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                  Possible fake check
                </span>
                <h4 className="text-sm font-black text-slate-900 mt-1">This looks like a fake check scam</h4>
                <p className="text-[11px] text-rose-800 bg-rose-50 p-2.5 rounded-xl border border-rose-200 leading-relaxed text-left mt-1">
                  <strong>How this scam works:</strong> The check may look fine at first and be returned later. Money you already sent is gone, and you may have to pay the bank back.
                </p>
              </div>
              <div className="space-y-2 pt-1">
                <button
                  onClick={senderCancelScam}
                  className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm cursor-pointer"
                >
                  Cancel the transfer
                </button>
              </div>
            </div>
          )}

          {scenarioStep === 'ATO_FREEZE' && (
            <div className="space-y-3.5 my-auto text-center">
              <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 mx-auto flex items-center justify-center text-2xl shadow-inner">
                🛑
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                  Payment on hold
                </span>
                <h4 className="text-sm font-black text-slate-900 mt-1">This may not be David</h4>
                <p className="text-[11px] text-slate-600 leading-relaxed max-w-xs mx-auto mt-1">
                  The password was just reset and this device is new. The idea is to ask David on the phone already on file.
                </p>
              </div>
              <button
                onClick={triggerTrustedDeviceAlert}
                className="w-full py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs cursor-pointer mt-2"
              >
                Go to David's own phone &rarr;
              </button>
            </div>
          )}

          {scenarioStep === 'TRUSTED_DEVICE_ALERT' && (
            <div className="space-y-3.5 my-auto text-center">
              <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-700 mx-auto flex items-center justify-center text-2xl shadow-inner animate-bounce">
                📱
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                  David's own phone
                </span>
                <h4 className="text-sm font-bold text-slate-900 mt-1">Did you attempt this transfer?</h4>
                <p className="text-[11px] text-slate-600 mt-1">
                  A wire of <strong className="text-slate-900">$9,200.00</strong> was started from a new device after a password reset.
                </p>
              </div>
              <div className="space-y-2 pt-2">
                <button
                  onClick={lockCompromisedAccount}
                  className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer shadow-sm flex items-center justify-center gap-1.5"
                >
                  <span>🛑</span>
                  <span>Not me. Freeze my account</span>
                </button>
              </div>
            </div>
          )}

          {scenarioStep === 'OUTCOME_LOCKED' && (
            <div className="space-y-3.5 my-auto text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center text-3xl shadow-xs">
                🛡️
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  Account frozen
                </span>
                <h4 className="text-base font-black text-slate-900 mt-1.5">David stopped the transfer</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  The account is frozen in this story. <strong className="text-slate-900">$9,200.00</strong> did not leave David's account.
                </p>
              </div>
              <button
                onClick={resetDemo}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs cursor-pointer"
              >
                Restart Demo
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
