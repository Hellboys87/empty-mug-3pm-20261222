// Empty Mug, 3 PM: One Text, 160 Characters
// A single text message from an empty coffee mug on a desk,
// begging its owner for an afternoon refill.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARACTERS = 160;
const MIN_CHARACTERS = 1;

const line: string =
  "It's 3 PM, I'm empty, and I'm texting you from six inches away: refill me before your 4 PM brainstorm is just you blinking at a whiteboard with witnesses.";

function validateMessage(message: string): void {
  const characterCount = [...message].length;

  if (characterCount < MIN_CHARACTERS) {
    throw new Error("The mug has nothing to say: message is empty.");
  }

  if (characterCount > MAX_CHARACTERS) {
    throw new Error(
      `Message is ${characterCount} characters; the limit is ${MAX_CHARACTERS}.`,
    );
  }

  if (message.trim().length === 0) {
    throw new Error("Message must not be only whitespace.");
  }

  if (message.includes("\n")) {
    throw new Error("Message must be a single line.");
  }
}

function resolveOutputDirectory(): string {
  const fromEnvironment = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnvironment && fromEnvironment.trim().length > 0) {
    return fromEnvironment;
  }
  return "/output";
}

function main(): void {
  validateMessage(line);

  const outputDirectory = resolveOutputDirectory();
  mkdirSync(outputDirectory, { recursive: true });

  const outputPath = join(outputDirectory, "entry.txt");
  writeFileSync(outputPath, `${line}\n`, "utf8");

  console.log(`Wrote ${[...line].length} characters to ${outputPath}`);
  console.log(line);
}

main();
