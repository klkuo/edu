/**
 * 多角色男女分聲英文聽力語音引擎（Web Speech API）
 * 支援 voiceschanged 快取、停止播放、與單句/對話回呼通知
 */

type SpeakerRole = "male" | "female" | "narrator";

interface DialogueTurn {
  role: SpeakerRole;
  text: string;
}

const ROLE_PATTERN = /\b(Man|Woman|Boy|Girl|Question|Announcement)\s*:\s*/gi;

let cachedVoices: SpeechSynthesisVoice[] = [];
let listenerAttached = false;

function getAvailableVoices(): SpeechSynthesisVoice[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  const synth = window.speechSynthesis;
  if (!listenerAttached) {
    listenerAttached = true;
    const refresh = () => {
      cachedVoices = synth.getVoices();
    };
    if (typeof synth.addEventListener === "function") {
      synth.addEventListener("voiceschanged", refresh);
    } else {
      synth.onvoiceschanged = refresh;
    }
  }
  const latest = synth.getVoices();
  if (latest.length > 0) cachedVoices = latest;
  return cachedVoices;
}

export function parseDialogueTurns(transcript: string): DialogueTurn[] {
  const matches = Array.from(transcript.matchAll(ROLE_PATTERN));
  if (matches.length === 0) {
    return [{ role: "narrator", text: transcript.trim() }];
  }
  const turns: DialogueTurn[] = [];
  for (let i = 0; i < matches.length; i++) {
    const label = matches[i][1].toLowerCase();
    const start = (matches[i].index ?? 0) + matches[i][0].length;
    const end = i + 1 < matches.length ? (matches[i + 1].index ?? transcript.length) : transcript.length;
    const text = transcript.slice(start, end).trim();
    if (!text) continue;
    const role: SpeakerRole =
      label === "man" || label === "boy"
        ? "male"
        : label === "woman" || label === "girl"
        ? "female"
        : "narrator";
    turns.push({ role, text });
  }
  return turns.length > 0 ? turns : [{ role: "narrator", text: transcript.trim() }];
}

function pickVoice(voices: SpeechSynthesisVoice[], role: SpeakerRole): SpeechSynthesisVoice | null {
  const enVoices = voices.filter((v) => v.lang.toLowerCase().startsWith("en"));
  if (enVoices.length === 0) return null;

  const femaleHints = ["samantha", "victoria", "karen", "moira", "tessa", "zira", "jenny", "aria", "female", "google us english"];
  const maleHints = ["alex", "daniel", "fred", "david", "mark", "guy", "male", "aaron", "arthur"];

  if (role === "female") {
    const found = enVoices.find((v) => femaleHints.some((h) => v.name.toLowerCase().includes(h)));
    if (found) return found;
  } else if (role === "male") {
    const found = enVoices.find((v) => maleHints.some((h) => v.name.toLowerCase().includes(h)));
    if (found) return found;
  }
  return enVoices[0];
}

export function stopSpeaking(): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
}

export function speakText(text: string, rate = 0.9, onEnd?: () => void): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const voices = getAvailableVoices();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = rate;
  const voice = pickVoice(voices, "female");
  if (voice) u.voice = voice;
  if (onEnd) {
    u.onend = onEnd;
    u.onerror = onEnd;
  }
  synth.speak(u);
}

export function speakDialogue(
  transcript: string,
  rate = 0.92,
  callbacks?: { onStart?: () => void; onEnd?: () => void }
): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const synth = window.speechSynthesis;
  synth.cancel();

  const voices = getAvailableVoices();
  const turns = parseDialogueTurns(transcript);
  if (turns.length === 0) return;

  callbacks?.onStart?.();
  turns.forEach((turn, idx) => {
    const u = new SpeechSynthesisUtterance(turn.text);
    u.lang = "en-US";
    u.rate = rate;
    const voice = pickVoice(voices, turn.role);
    if (voice) u.voice = voice;
    u.pitch = turn.role === "female" ? 1.12 : turn.role === "male" ? 0.86 : 1.0;
    if (idx === turns.length - 1 && callbacks?.onEnd) {
      u.onend = callbacks.onEnd;
      u.onerror = callbacks.onEnd;
    }
    synth.speak(u);
  });
}
