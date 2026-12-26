import { create } from 'zustand'
import { PERSONAS_BY_ID } from '../data/personas.js'
import { assess } from '../logic/risk.js'

export const CHALLENGE_WORDS = {
  sender: ['harbor', 'violet', 'seven'],
  recipient: ['harbor', 'violet', 'seven'],
}

export const VISUAL_WORD_OPTIONS = ['harbor', 'golden', 'violet', 'river', 'seven', 'castle']

/** Members whose transfer uses the two-sided word check. */
const TWO_SIDED = ['M1001', 'M1003']

/** What Auto-Play does for each member: [the step it expects to be on, the action to run]. */
const STORIES = {
  M1001: [['TRANSFER_FORM', 'triggerTransfer'], ['SENDER_VERIFYING', 'verifySenderNow'], ['SENDER_DONE_WAITING_RECEIVER', 'verifyRecipientLater'], ['REVIEW_DECISION', 'senderCancelScam']],
  M1002: [['TRANSFER_FORM', 'triggerTransfer'], ['QUESTIONNAIRE', 'answerJobQuestion', 'supplies'], ['SCAM_WARNING', 'senderCancelScam']],
  M1003: [['TRANSFER_FORM', 'triggerTransfer'], ['SENDER_VERIFYING', 'verifySenderNow'], ['SENDER_DONE_WAITING_RECEIVER', 'verifyRecipientLater'], ['REVIEW_DECISION', 'bothApproveTransfer']],
  M1004: [['TRANSFER_FORM', 'triggerTransfer'], ['ATO_FREEZE', 'triggerTrustedDeviceAlert'], ['TRUSTED_DEVICE_ALERT', 'lockCompromisedAccount']],
  M1005: [['TRANSFER_FORM', 'triggerTransfer']],
}
const STORY_STEP_MS = 2500
let storyTimer = null

export const useVoiceGuardStore = create((set, get) => ({
  activeTab: 'demo',
  setActiveTab: (tab) => set({ activeTab: tab }),

  currentPersonaId: 'M1001',

  // Scenario Step:
  // 'TRANSFER_FORM' | 'SENDER_VERIFYING' | 'SENDER_DONE_WAITING_RECEIVER' | 'RECEIVER_VERIFYING' | 'REVIEW_DECISION' | 'OUTCOME_CANCELLED' | 'OUTCOME_APPROVED'
  scenarioStep: 'TRANSFER_FORM',

  // Decoupled participant verification states
  senderVerified: false,
  recipientVerified: false,
  watermarkVerified: false,

  // Live in-between inspection pipeline checks
  checks: {
    check1_risk: 'IDLE',        // 'IDLE' | 'FLAGGED' (Hold engaged)
    check2_senderVoice: 'IDLE',  // 'IDLE' | 'PASSED'
    check3_watermark: 'IDLE',    // 'IDLE' | 'PASSED'
    check4_recipient: 'IDLE',    // 'IDLE' | 'WAITING_ASYNC' | 'PASSED'
    check5_disclosure: 'IDLE',   // 'IDLE' | 'SCAM_STOPPED' | 'RELEASED'
  },

  isAccessibilityMode: false,
  selectedVisualWords: [],
  visualWordError: false,
  isAutoPlaying: false,

  // Cognitive Hook & Acoustic Time-of-Flight State
  isReverseChallenge: false,
  toggleReverseChallenge: () => set((state) => ({ isReverseChallenge: !state.isReverseChallenge })),

  isExternalSpeakerAttack: false,
  toggleExternalSpeakerAttack: () => set((state) => {
    const nextAttack = !state.isExternalSpeakerAttack
    return {
      isExternalSpeakerAttack: nextAttack,
      timeOfFlightDistance: nextAttack ? 210.4 : 13.8,
    }
  }),
  timeOfFlightDistance: 13.8, // cm

  isAudioVisualizing: false,
  setAudioVisualizing: (val) => set({ isAudioVisualizing: val }),

  // Select Persona
  selectPersona: (personaId) => {
    const persona = PERSONAS_BY_ID[personaId]
    if (!persona) return
    clearTimeout(storyTimer)

    set({
      currentPersonaId: personaId,
      scenarioStep: 'TRANSFER_FORM',
      senderVerified: false,
      recipientVerified: false,
      watermarkVerified: false,
      isAccessibilityMode: false,
      selectedVisualWords: [],
      visualWordError: false,
      isAutoPlaying: false,
      checks: {
        check1_risk: 'IDLE',
        check2_senderVoice: 'IDLE',
        check3_watermark: 'IDLE',
        check4_recipient: 'IDLE',
        check5_disclosure: 'IDLE',
      },
    })
  },

  // =========================================================================
  // STEP 1: SENDER CLICKS SEND TRANSFER -> CHECK 1 FIRES (SENTRY HOLD ENGAGED)
  // =========================================================================
  triggerTransfer: () => {
    const { currentPersonaId } = get()
    const { tier } = assess(PERSONAS_BY_ID[currentPersonaId].signals)
    if (tier.id === 'GREEN') {
      // Nothing unusual: no hold and no questions
      set({
        scenarioStep: 'OUTCOME_APPROVED',
        checks: {
          check1_risk: 'CLEAR',
          check2_senderVoice: 'IDLE',
          check3_watermark: 'IDLE',
          check4_recipient: 'IDLE',
          check5_disclosure: 'RELEASED',
        },
      })
    } else if (currentPersonaId === 'M1002') {
      set({
        scenarioStep: 'QUESTIONNAIRE',
        checks: {
          check1_risk: 'FLAGGED',
          check2_senderVoice: 'IDLE',
          check3_watermark: 'IDLE',
          check4_recipient: 'IDLE',
          check5_disclosure: 'IDLE',
        },
      })
    } else if (currentPersonaId === 'M1004') {
      set({
        scenarioStep: 'ATO_FREEZE',
        checks: {
          check1_risk: 'FLAGGED',
          check2_senderVoice: 'IDLE',
          check3_watermark: 'IDLE',
          check4_recipient: 'IDLE',
          check5_disclosure: 'IDLE',
        },
      })
    } else {
      // Sentry places protective hold, prompts sender to verify HER side first
      set({
        scenarioStep: 'SENDER_VERIFYING',
        checks: {
          check1_risk: 'FLAGGED',
          check2_senderVoice: 'IDLE',
          check3_watermark: 'IDLE',
          check4_recipient: 'WAITING_ASYNC',
          check5_disclosure: 'IDLE',
        },
      })
    }
  },

  // =========================================================================
  // STEP 2: SENDER VERIFIES RIGHT NOW (Speaks words: harbor violet seven)
  // =========================================================================
  verifySenderNow: () => {
    set({
      senderVerified: true,
      watermarkVerified: true,
      scenarioStep: 'SENDER_DONE_WAITING_RECEIVER',
      checks: {
        check1_risk: 'FLAGGED',
        check2_senderVoice: 'PASSED',
        check3_watermark: 'PASSED',
        check4_recipient: 'WAITING_ASYNC',
        check5_disclosure: 'IDLE',
      },
    })
  },

  // =========================================================================
  // STEP 3: RECIPIENT VERIFIES LATER ANYTIME (When free from work / meeting)
  // =========================================================================
  verifyRecipientLater: () => {
    set({
      recipientVerified: true,
      scenarioStep: 'REVIEW_DECISION',
      checks: {
        check1_risk: 'FLAGGED',
        check2_senderVoice: 'PASSED',
        check3_watermark: 'PASSED',
        check4_recipient: 'PASSED',
        check5_disclosure: 'IDLE',
      },
    })
  },

  // =========================================================================
  // STEP 4A: SENDER CANCELS SCAM (Can be done anytime, even while waiting!)
  // =========================================================================
  senderCancelScam: () => {
    set({
      scenarioStep: 'OUTCOME_CANCELLED',
      // Keep the earlier results as they were: some transfers are stopped before the word check
      checks: {
        ...get().checks,
        check4_recipient: get().checks.check4_recipient === 'PASSED' ? 'PASSED' : 'CANCELLED',
        check5_disclosure: 'SCAM_STOPPED',
      },
    })
  },

  // =========================================================================
  // STEP 4B: LEGITIMATE APPROVAL
  // =========================================================================
  bothApproveTransfer: () => {
    set({
      scenarioStep: 'OUTCOME_APPROVED',
      checks: {
        check1_risk: 'FLAGGED',
        check2_senderVoice: 'PASSED',
        check3_watermark: 'PASSED',
        check4_recipient: 'PASSED',
        check5_disclosure: 'RELEASED',
      },
    })
  },

  // Accessibility Visual Tap
  enableAccessibilityMode: () => {
    set({ isAccessibilityMode: true, selectedVisualWords: [], visualWordError: false })
  },

  tapVisualWord: (word) => {
    const { selectedVisualWords, verifySenderNow, isReverseChallenge } = get()
    if (selectedVisualWords.includes(word) || selectedVisualWords.length === 3) return
    const expected = isReverseChallenge ? [...CHALLENGE_WORDS.sender].reverse() : CHALLENGE_WORDS.sender
    if (word !== expected[selectedVisualWords.length]) {
      set({ selectedVisualWords: [], visualWordError: true })
      return
    }
    const next = [...selectedVisualWords, word]
    set({ selectedVisualWords: next, visualWordError: false })
    if (next.length === 3) {
      setTimeout(() => verifySenderNow(), 400)
    }
  },

  // M1002 Actions
  answerJobQuestion: (answer) => {
    if (answer === 'supplies') {
      set({ scenarioStep: 'SCAM_WARNING' })
    } else {
      set({ scenarioStep: 'OUTCOME_APPROVED', checks: { ...get().checks, check5_disclosure: 'RELEASED' } })
    }
  },

  // M1004 Actions
  triggerTrustedDeviceAlert: () => {
    set({ scenarioStep: 'TRUSTED_DEVICE_ALERT' })
  },

  lockCompromisedAccount: () => {
    set({ scenarioStep: 'OUTCOME_LOCKED', checks: { ...get().checks, check5_disclosure: 'SCAM_STOPPED' } })
  },

  // Go straight to one part of the two-sided check
  simulateRecipientBusy: () => {
    const { currentPersonaId, selectPersona } = get()
    selectPersona(TWO_SIDED.includes(currentPersonaId) ? currentPersonaId : 'M1001')
    get().triggerTransfer()
    get().verifySenderNow()
  },

  showWordTapping: () => {
    const { currentPersonaId, selectPersona } = get()
    selectPersona(TWO_SIDED.includes(currentPersonaId) ? currentPersonaId : 'M1001')
    get().triggerTransfer()
    get().enableAccessibilityMode()
  },

  // Play the selected member's story. Stops if the visitor takes over.
  autoPlayDemo: () => {
    const { currentPersonaId, selectPersona } = get()
    selectPersona(currentPersonaId)
    set({ isAutoPlaying: true, isExternalSpeakerAttack: false, timeOfFlightDistance: 13.8 })
    const story = STORIES[currentPersonaId]
    const play = (i) => {
      if (i === story.length || get().scenarioStep !== story[i][0]) {
        set({ isAutoPlaying: false })
        return
      }
      get()[story[i][1]](story[i][2])
      storyTimer = setTimeout(() => play(i + 1), STORY_STEP_MS)
    }
    storyTimer = setTimeout(() => play(0), 800)
  },

  // Reset
  resetDemo: () => {
    const { currentPersonaId, selectPersona } = get()
    selectPersona(currentPersonaId)
  },
}))
