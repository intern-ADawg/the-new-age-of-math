/** Overview and twist copy from the published Codebreaker case (read-only corpus). */

export const CODEBREAKER_STORY = [
  "3:14 AM. James Charmichael circles Rieterpark for the third time, breath fogging in the cold, before he lets himself sit. The bench is empty except for a man in a dark coat who adjusts his hat and sets a book on his lap — the two signals, both correct. Klaus Muller, in person, for the first time in six months of dead drops and forum handles.",
  "Here are the photographs, Klaus says, sliding a manila envelope down the bench without looking at him. Charmichael tucks it into his coat. We cannot be too careful — we are being watched. From now on, handwritten only. When you have something, leave it in a coffee cup with the man who sleeps near the tram stop on Bahnhofstrasse.",
  "Klaus's hand is shaking slightly. He is not a professional spy — he is a name in a terror cell's back office who decided six months ago to talk to a stranger on the dark web, and every message since has been a bet that no one is reading over his shoulder.",
  "Charmichael stands to leave. We need to write in code. What code? He does not answer yet. He has two ciphers on the table, and only one of them is right for a man like Klaus.",
  "Agent 008 has spent four years dismantling a Berlin cell. London was explicit in the cable: the failure mode that ends this operation is a message that arrives wrong, not a message that is eventually guessed. What London asked him to optimize is the probability that Klaus's handwritten cipher text reaches him with zero transcription errors.",
  "Two ciphers are on the table. The Alphanumeric Cipher multiplies letter values and writes digits separated by zeros. The Circle Shift Cipher rewrites the message from the first vowel, every third letter, wrapping until every letter is used. Both must encode the same two Appendix C messages — and Convention 4 fixes how you count handwriting load and error risk.",
];

export const CODEBREAKER_TWIST = [
  "A few months later you are inside the terror cell. In Klaus's coat you find a note: an associate has been collecting every message Klaus sent for six months — same cipher, same key. They did not brute-force the astronomical keyspace from D1. They ran frequency analysis on the pile of intercepted ciphertext instead — counting which symbols appear most often and matching patterns to ordinary English.",
  "That is a real mechanism, not a plot device: a monoalphabetic substitution cipher preserves plaintext letter-frequency in its ciphertext no matter how large the one-time keyspace is. Sixty seconds — does this change your recommendation, or not?",
];