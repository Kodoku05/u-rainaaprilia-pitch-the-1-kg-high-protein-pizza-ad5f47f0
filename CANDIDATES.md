# Pitch candidates

All text below is original to this build. Scores are editorial estimates, not judge-model results, on a 1–5 scale. Criteria are evaluated in the published priority order: subject, concrete believable protein, appetite, practicality, voice.

## Candidate 1 — selected

1 kg high-protein pizza, weighed before baking: mix 200g bread flour, 180g 0% Greek yogurt, 4g baking powder, 4g oil, 2g salt; knead briefly, roll thin. Add 90g tomato-garlic sauce, 200g mozzarella, 30g parmesan, 250g cooked chicken breast and 40g peppers. Flour/yogurt/cheese/chicken supply 24/18/54.5/77.5g protein: ~176g total, ~22g per eighth. Bake on a preheated tray at 250°C for 14-18 min until the rim is crisp, cheese bubbles and chicken edges sizzle. Bright sauce, stretchy mozzarella, golden parmesan: dinner tonight, lunch tomorrow.

Scores in order: 5, 4.5, 5, 4.5, 4.5. Exact ingredient mass, honest pre-bake qualification, and traceable protein contributions. The dense slash-separated protein list takes a little effort to read. Tray size and thickness remain cook-dependent; thin rolling and visual doneness cues help.

## Candidate 2 — runner-up

Bake this 1 kg high-protein pizza tonight: 200g bread flour + 180g 0% Greek yogurt + 4g baking powder + 4g oil + 2g salt; knead, roll thin. Top with 90g tomato-garlic sauce, 200g mozzarella, 30g parmesan, 250g cooked chicken breast, 40g peppers. That's 1,000g before baking and ~176g protein (~22g per eighth): flour 24g, yogurt 18g, cheeses 54.5g, chicken 77.5g, sauce/peppers ~2g. A hot tray, 250°C, 14-18 min: crisp rim, molten cheese, juicy chicken. Eight hefty slices; tomorrow's lunch is already sorted.

Scores in order: 5, 4.5, 4, 4.5, 4.5. Explicit minor protein sources and readable arithmetic. Less sensory detail than candidate 1; plus signs make the opening read like a formula.

## Candidate 3

A 1 kg high-protein pizza with a crisp rim and a proper cheese pull. Mix 200g bread flour, 180g 0% Greek yogurt, 4g baking powder, 4g oil, 2g salt; knead and roll thin. Spread 90g tomato-garlic sauce; add 200g mozzarella, 30g parmesan, 250g cooked chicken breast, 40g peppers. Total: 1,000g before baking, ~176g protein, ~22g per eighth. Flour gives 24g, yogurt 18g, cheeses 54.5g, chicken 77.5g. Bake on a hot tray at 250°C, 14-18 min, until golden and bubbling. Big pizza energy. Dinner and tomorrow's lunch, handled.

Scores in order: 5, 4.5, 4, 4.5, 4. Less specific eating appeal than candidate 1. “Big pizza energy” spends characters without adding recipe information.

## Node arithmetic and exact counts

Executed with Node, counting Unicode code points with `[...text].length` and UTF-8 bytes with `Buffer.byteLength(text)`. Real outputs (text field omitted here for readability):

```json
{"candidate":1,"chars":544,"bytes":545,"grams":1000,"protein":175.75,"proteinPerEighth":21.96875}
{"candidate":2,"chars":509,"bytes":510,"grams":1000,"protein":175.75,"proteinPerEighth":21.96875}
{"candidate":3,"chars":519,"bytes":520,"grams":1000,"protein":175.75,"proteinPerEighth":21.96875}
```

All three share this ingredient calculation:

| Ingredient | Mass (g) | Assumed protein per 100 g | Protein (g) |
| --- | ---: | ---: | ---: |
| Bread flour | 200 | 12 | 24 |
| 0% Greek yogurt | 180 | 10 | 18 |
| Baking powder | 4 | 0 | 0 |
| Oil | 4 | 0 | 0 |
| Salt | 2 | 0 | 0 |
| Tomato-garlic sauce | 90 | 1.5 | 1.35 |
| Low-moisture mozzarella | 200 | 22 | 44 |
| Parmesan | 30 | 35 | 10.5 |
| Cooked chicken breast | 250 | 31 | 77.5 |
| Peppers | 40 | 1 | 0.4 |
| Total | 1,000 | | 175.75 |

Crust = 390 g; sauce = 90 g; cheeses = 230 g; toppings = 290 g. The four major protein groups sum to 174 g; sauce and peppers add 1.75 g. Total rounds to 176 g and each of eight equal slices to 22 g. These are plausible label-based estimates; brands vary. The kilo is assembled ingredient mass, not a guarantee of cooked weight after water evaporates.

Selection: candidates 1 and 2 tie on subject and protein specificity; candidate 1 wins on criterion 3 through sizzling chicken edges, bright sauce, stretchy mozzarella and golden parmesan. Its visual baking cues also help an ordinary cook.

## Second pass after the first successful run

Re-read the published judge brief. Changed exactly one ingredient phrase in the selected pitch: `200g mozzarella` became `200g low-moisture mozzarella`. This specifies the cheese style behind the 22 g/100 g protein assumption and gives a more reliable melt without excess water. The final selection now has an edge over the runner-up on criterion 2: a more precise protein-carrying ingredient. The appetite advantage on criterion 3 remains.

Final Node verification: 557 Unicode code points, 558 UTF-8 bytes, non-whitespace true, trailing newline false. Both executions exited 0 with no stdout or stderr. Both output SHA-256 hashes:

```text
8dd0f95775f754af01d6b098be634b4c93104b7f218dc2c761c50d66f9006cac
```

The first version was 544 code points, 545 bytes; both initial runs produced SHA-256 `5385dd5e9be7dcd8e4d95476bf3ca3a55859931180ff20cb7dbc2bae0ff7428d`. Ingredient masses and protein totals are unchanged by the second pass.
