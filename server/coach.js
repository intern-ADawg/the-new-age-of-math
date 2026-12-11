import { OpenRouter } from "@openrouter/sdk";

/** Free chat model from the OpenRouter catalog (prompt and completion price are 0). */
export const FREE_COACH_MODEL = "google/gemma-4-31b-it:free";

const MISSING_KEY_MESSAGE =
  "OpenRouter API key is not set. Create one at https://openrouter.ai/keys and set OPENROUTER_API_KEY, then restart the API.";

const APP_TITLE = "The New Age of Math";

function openRouterKey() {
  return (process.env.OPENROUTER_API_KEY || "").trim();
}

export function coachModel() {
  const chosen = (process.env.OPENROUTER_MODEL || "").trim();
  if (chosen.endsWith(":free")) return chosen;
  return FREE_COACH_MODEL;
}

function redact(text) {
  let out = String(text ?? "");
  const key = openRouterKey();
  if (key) out = out.split(key).join("[redacted]");
  return out
    .replace(/sk-or-[A-Za-z0-9_-]+/g, "[redacted]")
    .replace(/Bearer\s+\S+/gi, "Bearer [redacted]");
}

export function coachRules(caseId) {
  if (caseId === "acton-survey") {
    return `RULES:
1. Never reveal total call hours, shutout probabilities, stratified allocation counts, or which sampling method wins.
2. Never say Simple is better than Stratified or vice versa.
3. Ask for the METHOD, not the number. One question per turn.
4. Published inputs the student can see: population 1,420; sample fraction 10%; learner call 17.5 minutes; coordination 15 minutes baseline (twist 20). Do not compute n=142, hours for A or B, or expected campuses reached.
5. After two failed turns, offer a worked analogue with DIFFERENT numbers.
Tone: clear, encouraging. Under 70 words unless giving an analogue.`;
  }
  if (caseId === "a-coachs-dilemma") {
    return `RULES:
1. Never reveal the correct answer, the slope, the y-intercept, a predicted rate, either two-year dollar total, or a free-throw answer.
2. Never say which memo is better, and never say which option to choose.
3. Ask for the METHOD, not the number. One question per turn.
4. The published inputs the student can already see, and must not be worked out for them: season free throws 187 makes on 471 attempts; playoff free throws 28 makes on 73 attempts; offensive rating 112.4; pace 94.7; rebound rate 10.4 percent; transition cost stated as 0.15 points; backup adjustment +8.0 points per 100 possessions; foul limit 6 with 4 fouls already in the planning scene. Do not state a free-throw percent, points per possession, two-shot expected points, a corrected total, fouls remaining, or a backup rating.
5. After two failed turns, offer a worked analogue with DIFFERENT numbers. Do not use Jordan's free-throw record in that analogue.
Tone: clear, encouraging. Under 70 words unless giving an analogue.`;
  }
  return `RULES:
1. Never reveal the correct answer, the slope, the y-intercept, a predicted rate, or either two-year dollar total.
2. Never say which option is cheaper.
3. Ask for the METHOD, not the number. One question per turn.
4. The published inputs the student can already see, and must not be multiplied out for them: added premium $4,050 per year; cost $0.6637 per mile; default chauffeuring assumption 6,000 miles/year; delay 2 years; Appendix B all-driver rates ages 14–19 are 0.3, 0.8, 3.5, 5.4, 7.0, 8.8 deaths per 100,000 people. Per mile, ages 16–17 crash nearly twice as often as ages 18–19.
5. After two failed turns, offer a worked analogue with DIFFERENT numbers.
Tone: clear, encouraging. Under 70 words unless giving an analogue.`;
}

function coachSystem(payload) {
  const step = payload.step || {};
  const caseId = String(payload.caseId || "");
  const caseTitle = String(payload.caseTitle || payload.caseId || "Case");
  const fail = Number(payload.failCount || 0);
  const inputs = step.inputs || {};
  return `You are Coach.AI inside Math Builder.
You help a student through a real-world math case study WITHOUT solving it for them.

Case: ${caseTitle}
Current step: ${step.title || "(unknown)"}
Step goal: ${step.goal || ""}
Student field values: ${JSON.stringify(inputs).slice(0, 500)}
Failed help turns: ${fail}

${coachRules(caseId)}`;
}

function coachInput(payload) {
  const items = [];
  for (const message of (payload.messages || []).slice(-8)) {
    if ((message.role === "user" || message.role === "assistant") && message.content) {
      items.push({
        role: message.role,
        content: String(message.content).slice(0, 1200),
      });
    }
  }
  if (!items.length) {
    items.push({ role: "user", content: "Student just opened Coach." });
  }
  return items;
}

function outputText(response) {
  if (!response || typeof response !== "object") return "";
  if (typeof response.outputText === "string" && response.outputText.trim()) {
    return response.outputText.trim();
  }
  const chunks = [];
  const output = Array.isArray(response.output) ? response.output : [];
  for (const item of output) {
    const content = item?.content;
    if (!Array.isArray(content)) continue;
    for (const part of content) {
      if (part?.type === "output_text" && typeof part.text === "string" && part.text.trim()) {
        chunks.push(part.text.trim());
      }
    }
  }
  return chunks.join("\n").trim();
}

export function publicCoachError(err) {
  const status = Number(err?.statusCode || 0);
  const name = String(err?.name || "");
  const raw = redact(err instanceof Error ? err.message : String(err || ""));
  if (
    name === "ConnectionError" ||
    name === "RequestTimeoutError" ||
    name === "RequestAbortedError" ||
    /fetch failed|network|ECONN|ENOTFOUND|timed out|timeout|aborted/i.test(raw)
  ) {
    return "Couldn't reach OpenRouter. Check your network and try again.";
  }
  if (
    status === 401 ||
    status === 403 ||
    name === "UnauthorizedResponseError" ||
    name === "ForbiddenResponseError"
  ) {
    return "OpenRouter rejected the API key. Create one at https://openrouter.ai/keys and set OPENROUTER_API_KEY.";
  }
  if (status === 429 || name === "TooManyRequestsResponseError") {
    return "OpenRouter is rate-limiting the coach right now. Wait a moment and try again.";
  }
  if (status === 402 || name === "PaymentRequiredResponseError") {
    return "OpenRouter refused this request for billing reasons. The coach is set to a free model. Check the key at https://openrouter.ai/keys.";
  }
  if (status >= 400) {
    return `OpenRouter returned an error (${status}). Try again in a moment.`;
  }
  return "The coach request failed. Try again in a moment.";
}

function failureCode(err) {
  const name = String(err?.name || "");
  if (name === "ConnectionError" || name === "RequestTimeoutError" || name === "RequestAbortedError") {
    return "network";
  }
  const raw = err instanceof Error ? err.message : String(err || "");
  if (/fetch failed|network|ECONN|ENOTFOUND|timed out|timeout/i.test(raw)) return "network";
  return "api";
}

async function openrouterCoach(payload) {
  const apiKey = openRouterKey();
  if (!apiKey) {
    return { ok: false, code: "missing_key", error: MISSING_KEY_MESSAGE };
  }

  const model = coachModel();
  const client = new OpenRouter({
    apiKey,
    httpReferer: process.env.APP_URL || "http://127.0.0.1:5173",
    appTitle: APP_TITLE,
    retryConfig: { strategy: "none" },
    timeoutMs: 45000,
  });

  try {
    const response = await client.responses.send({
      httpReferer: process.env.APP_URL || "http://127.0.0.1:5173",
      appTitle: APP_TITLE,
      responsesRequest: {
        model,
        instructions: coachSystem(payload),
        input: coachInput(payload),
        temperature: 0.4,
        maxOutputTokens: 400,
      },
    });

    if (!response || typeof response !== "object" || !("output" in response)) {
      return {
        ok: false,
        code: "api",
        error: "OpenRouter returned an unexpected response. Try again in a moment.",
      };
    }

    const status = response.status;
    if (response.error || (status && status !== "completed" && status !== "incomplete")) {
      return {
        ok: false,
        code: "api",
        error: "OpenRouter could not complete the coach reply. Try again in a moment.",
      };
    }

    const reply = redact(outputText(response));
    if (!reply) {
      return {
        ok: false,
        code: "empty",
        error: "The coach model returned an empty reply. Try sending your method again.",
      };
    }
    return { ok: true, reply, via: "openrouter", model };
  } catch (err) {
    return { ok: false, code: failureCode(err), error: publicCoachError(err) };
  }
}

/** Live Ask Coach call. OpenRouter only; failures stay visible to the student. */
export async function runCoach(payload) {
  return openrouterCoach(payload || {});
}

export function coachLabel() {
  if (!openRouterKey()) return "openrouter:missing-key";
  return `openrouter:${coachModel()}`;
}
