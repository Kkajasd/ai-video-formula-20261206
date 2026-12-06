// Best AI Video Formula for Animation — Lock Character, Sound & Quality.
// Writes a compact, repeatable AI-animation-video formula to /output/entry.txt.
// Deterministic: same bytes on every run. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "AI VIDEO FORMULA: LOCK CHARACTER, SOUND, QUALITY\n" +
  'TEMPLATE: "[CHAR] + [ACTION] + [SETTING], [STYLE], [CAMERA], seed 424242, ref milo_ref.png, 9:16, 24fps."\n' +
  'CHAR (paste verbatim every scene): "Milo, small orange tabby, big green eyes, blue knitted scarf, Pixar 3D."\n' +
  'TOOLS: Midjourney v6 stills (--seed 424242 --cref milo_ref.png --cw 100) > Runway Gen-4 video (motion 5/10, camera lock) > ElevenLabs Milo voice "Warm Kitten" (stability 0.6) > DaVinci (-14 LUFS).\n' +
  "WORKFLOW: 1 sheet+ref 2 stills 3 animate 4 voice+SFX 5 score 6 QC vs ref.\n" +
  "SOUND: rain -18dB, piano 60bpm C-major, Milo meow same voice each scene, no other voices.\n" +
  "QUALITY: 1080x1920, 24fps, Pixar 3D, soft warm light.\n" +
  "S1: Milo walks alone, gentle rain, lantern unlit, dolly-in. S2: lantern lights warm gold, rain turns to sparkles, push-in. S3: Milo shares light with friends under one big umbrella, wide shot.\n" +
  "CARRY-OVER: last frame = first frame of next; re-check seed/ref/voice/style each render; reject frames where scarf/eyes change.";

// Self-check against the kit gate: 1–1000 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} chars, outside the 1–1000 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
