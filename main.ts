// Pitch: 557 Unicode code points; gate allows 1–600.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "1 kg high-protein pizza, weighed before baking: mix 200g bread flour, 180g 0% Greek yogurt, 4g baking powder, 4g oil, 2g salt; knead briefly, roll thin. Add 90g tomato-garlic sauce, 200g low-moisture mozzarella, 30g parmesan, 250g cooked chicken breast and 40g peppers. Flour/yogurt/cheese/chicken supply 24/18/54.5/77.5g protein: ~176g total, ~22g per eighth. Bake on a preheated tray at 250°C for 14-18 min until the rim is crisp, cheese bubbles and chicken edges sizzle. Bright sauce, stretchy mozzarella, golden parmesan: dinner tonight, lunch tomorrow.";

try {
  const count = [...TEXT].length;
  if (count < 1 || count > 600 || !TEXT.trim()) {
    throw new Error(`Pitch fails the 1–600 character gate (${count}).`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
} catch (error) {
  console.error("Unable to write entry:", error);
  process.exitCode = 1;
}
