# VoiceGuard: Security & Privacy Compliance Policy

> **Student design exercise from HuskyHacks 2026.** This describes an imagined product, not one that exists. Sound Credit Union did not write, approve or adopt it. Numbers, speeds and legal statements here are goals or assumptions that nobody has tested or reviewed. The [README](README.md) says what the demo really does.

**Project:** VoiceGuard  
**Repository:** [Aayush1259/VoiceGuard](https://github.com/Aayush1259/VoiceGuard)  
**Status:** Student concept, not built  
**Date:** October 2026  

---

## 1. Zero-Audio Retention Architecture

VoiceGuard is architected from first principles to operate without storing permanent voice recordings or creating biometric voiceprint templates:

1. **Volatile Memory Execution:** Microphone audio streams exclusively into temporary device RAM. No audio files (`.wav`, `.mp3`, `.m4a`) are written to flash storage or hard drives.
2. **Ephemeral Lifespan (<500ms):** Audio frames are processed for phoneme matching and immediately overwritten with zeros via cryptographic zeroization (`memset_s` / `SecureZeroMemory`).
3. **No Biometric Templates:** VoiceGuard does not enroll members in a voice biometric identification system. No voice vectors or voice embeddings are stored or transferred.
4. **State Privacy Compliance:** Designed with these laws in mind, not reviewed by a lawyer: **Washington Biometric Privacy Act (RCW 19.375)**, **Illinois BIPA (740 ILCS 14/)**, and **Texas CUBI**.

---

## 2. Cryptographic Attestation & Transport Security

- **mTLS 1.3:** Mutual authentication between mobile apps and the Sound Credit Union security gateway with certificate pinning.
- **DeepMark Ultrasonic Watermarking:** Physical acoustic loopback over inaudible ultrasound (18.5kHz–20kHz) eliminates virtual audio driver attacks and synthetic soundboard injections.
- **Audit Ledger Immutability:** Transactions log only a 350-byte HMAC-SHA256 audit receipt signed with the credit union's hardware security module (HSM) master key.

---

## 3. Vulnerability Reporting

This is a student demo with no accounts, server or real data. If you find a problem, open an issue on
[GitHub](https://github.com/Aayush1259/VoiceGuard/issues). Do not contact Sound Credit Union about it.
