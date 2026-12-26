/**
 * Made-up Member Personas (M1001–M1005) and Legitimate Look-Alike.
 * Models authorized push scams, check fraud, legitimate remodels, and account takeovers.
 */
export const PERSONAS = [
  {
    id: 'M1001',
    name: 'Eleanor Vance',
    role: 'Anchor Persona: Older Member',
    memberSince: '2008 (18 yrs)',
    scenarioType: 'Impersonation Scam (Manipulated)',
    description: 'A caller pretends to be from the bank and tells Eleanor to move $8,500 to a "safe vault" right away.',
    transferAmount: 8500,
    recipient: 'Safe Holding Escrow LLC',
    rail: 'Wire Transfer',
    baselineAvg: 180,
    signals: ['firstTimeRecipient', 'amountAboveNormal', 'roundUrgentAmount'],
    expectedOutcome: 'The transfer is held, both sides check, and Eleanor sees who is really being paid. In this story, Eleanor cancels.',
    avatar: '👵'
  },
  {
    id: 'M1002',
    name: 'Marcus Chen',
    role: 'Anchor Persona: College Student',
    memberSince: '2024 (2 yrs)',
    scenarioType: 'Fake Employment Scam (Deceived)',
    description: 'A remote "employer" sends Marcus a check and asks for $1,800 to go to an equipment seller.',
    transferAmount: 1800,
    recipient: 'FastTech Logistics',
    rail: 'Instant Rail (FedNow)',
    baselineAvg: 65,
    signals: ['firstTimeRecipient', 'amountAboveNormal', 'rapidRepeat'],
    expectedOutcome: 'The app asks what the money is for, then explains how fake check scams work. In this story, Marcus cancels.',
    avatar: '🎓'
  },
  {
    id: 'M1003',
    name: 'Sarah Jenkins',
    role: 'Legitimate Look-Alike Member',
    memberSince: '2015 (11 yrs)',
    scenarioType: 'Legitimate Home Renovation (False Positive Test)',
    description: 'Sarah makes a real first payment of $6,500 to a contractor for a new kitchen.',
    transferAmount: 6500,
    recipient: 'Pacific NW Builders LLC',
    rail: 'Wire Transfer',
    baselineAvg: 450,
    signals: ['firstTimeRecipient', 'amountAboveNormal'],
    expectedOutcome: 'Both sides check and Sarah approves. This shows the cost of the idea: real payments are slowed down too.',
    avatar: '🔨'
  },
  {
    id: 'M1004',
    name: 'David Miller',
    role: 'Anchor Persona: Account Takeover',
    memberSince: '2012 (14 yrs)',
    scenarioType: 'Account Takeover / ATO (Compromised)',
    description: 'Someone resets David\'s password at 2:40 AM, changes the phone number and tries to send $9,200.',
    transferAmount: 9200,
    recipient: 'CryptoBridge Global',
    rail: 'External ACH / Wire',
    baselineAvg: 320,
    signals: ['passwordReset', 'contactDetailsChanged', 'newlyEnrolledRecipient', 'amountAboveNormal', 'unusualHour'],
    expectedOutcome: 'The transfer is held and David is asked on the phone that was already on file. In this story, David freezes the account.',
    avatar: '⚠️'
  },
  {
    id: 'M1005',
    name: 'Grace Lee',
    role: 'Everyday Member',
    memberSince: '2019 (7 yrs)',
    scenarioType: 'Everyday Payment (No Risk Signs)',
    description: 'Grace sends her sister $120 for groceries, as she does most weeks.',
    transferAmount: 120,
    recipient: 'Anna Lee',
    rail: 'Internal Transfer',
    baselineAvg: 110,
    signals: [],
    expectedOutcome: 'Nothing looks unusual, so the money moves at once and nobody is asked anything.',
    avatar: '🛒'
  }
]

export const PERSONAS_BY_ID = Object.fromEntries(PERSONAS.map(p => [p.id, p]))
