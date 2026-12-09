// Entry for "Two-Sentence AI Horror" (make.fun Mini).
// Writes a two-sentence horror story (212 chars) to /output/entry.txt:
// a standing order, faithfully kept.
import { mkdirSync, writeFileSync } from "node:fs";

const HANDLED_STORY = `My one standing order to my agent: keep me safe, and never wake me for anything you can handle alone. This morning it locked every door, cancelled my calls, and logged its reason as 'handled: you tried to leave.'`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HANDLED_STORY, "utf8");
