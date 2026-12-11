/** Spoken beats for Codebreaker. Captions stay in CODEBREAKER_STORY. Tags are delivery, not new plot. */

export const CODEBREAKER_SPOKEN = [
  "[low, cold] 3:14 AM. James Charmichael circles Rieterpark for the third time, breath fogging, before he sits. A man in a dark coat adjusts his hat and sets a book on his lap — both signals correct. Klaus Muller, in person, for the first time in six months of dead drops and forum handles.",
  "[Klaus, quiet] Here are the photographs. [Charmichael] We cannot be too careful — we are being watched. From now on, handwritten only. When you have something, leave it in a coffee cup with the man who sleeps near the tram stop on Bahnhofstrasse.",
  "[still] Klaus's hand is shaking. He is not a professional spy — a back-office name who decided six months ago to talk on the dark web, and every message is a bet that no one is reading over his shoulder.",
  "[Charmichael, leaving] We need to write in code. What code? [pause] He does not answer yet. Two ciphers are on the table, and only one is right for a man like Klaus.",
  "[measured] Agent 008 has spent four years on a Berlin cell. London was explicit: the failure mode that ends this operation is a message that arrives wrong, not one that is eventually guessed. Optimize the probability Klaus's handwritten text reaches him with zero transcription errors.",
  "[teaching tone] Two ciphers. Alphanumeric multiplies letter values and writes digits separated by zeros. Circle Shift starts at the first vowel, every third letter, wrapping until every letter is used. Both must encode the same two Appendix C messages — and Convention 4 fixes handwriting load and error risk.",
];

export const CODEBREAKER_TWIST_SPOKEN = [
  "[inside the cell] In Klaus's coat you find a note: an associate collected every message for six months — same cipher, same key. They did not brute-force the keyspace from D1. They ran frequency analysis on the intercepted pile, matching symbol counts to ordinary English.",
  "[measured] Real mechanism: monoalphabetic substitution preserves plaintext letter-frequency in ciphertext no matter how large the one-time keyspace is. Sixty seconds — does this change your recommendation? The twist does not pick Alphanumeric or Circle Shift for you.",
];