import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1_048_576;
const __dirname = dirname(fileURLToPath(import.meta.url));
const inputPath = join(__dirname, 'entry.png');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outputPath = join(outputDir, 'entry.png');

if (!existsSync(inputPath)) {
  throw new Error(`Missing required asset: ${inputPath}`);
}

const { size } = statSync(inputPath);
if (size < 1 || size > MAX_BYTES) {
  throw new Error(`Invalid entry.png size (${size} bytes); expected 1..${MAX_BYTES} bytes.`);
}

const imageBytes = readFileSync(inputPath);
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, imageBytes);
