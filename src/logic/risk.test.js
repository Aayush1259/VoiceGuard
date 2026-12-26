import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PERSONAS } from '../data/personas.js'
import { SIGNALS } from '../data/signals.js'
import { useVoiceGuardStore as store } from '../store/useVoiceGuardStore.js'
import { assess, THRESHOLDS } from './risk.js'

test('points add up, stop at 100, and ignore unknown signs', () => {
  assert.equal(assess(['firstTimeRecipient', 'amountAboveNormal']).score, 35)
  assert.equal(assess(SIGNALS.map((s) => s.id)).score, 100)
  assert.equal(assess(['made-up']).score, 0)
  assert.equal(THRESHOLDS.AMBER, 30)
})

test('each member gets the result their story needs', () => {
  const tiers = Object.fromEntries(PERSONAS.map((p) => [p.id, assess(p.signals).tier.id]))
  assert.deepEqual(tiers, { M1001: 'AMBER', M1002: 'AMBER', M1003: 'AMBER', M1004: 'RED', M1005: 'GREEN' })
})

test('only a payment with no hold is sent without a check', () => {
  for (const p of PERSONAS) {
    store.getState().selectPersona(p.id)
    store.getState().triggerTransfer()
    const sentAtOnce = store.getState().scenarioStep === 'OUTCOME_APPROVED'
    assert.equal(sentAtOnce, assess(p.signals).tier.id === 'GREEN', p.id)
  }
})

test('words tapped in the wrong order do not pass the check', () => {
  const s = store.getState()
  s.showWordTapping()
  s.tapVisualWord('violet')
  assert.equal(store.getState().visualWordError, true)
  assert.equal(store.getState().senderVerified, false)
})
