import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `GOLDEN-CRUST FRIED RICE (serves 2)

RICE: 3 cups cold day-old jasmine rice.
SAUCE: 1 tbsp soy, 1 tbsp oyster sauce, 1 tsp white miso, 1 tsp honey, 1 tsp sesame oil.
PROTEIN: 150 g chicken thigh, diced. EGG: 2 eggs. VEG: 1 cup peas and carrots, 1/2 cup sweetcorn. AROMATICS: 3 garlic cloves; 1 thumb ginger; 2 spring onions, all chopped. OIL: 2 tbsp.

1. Fry eggs sunny-side up, 2 min, medium heat; set aside.
2. Wok on max heat until smoking; oil in, sear chicken 2 min.
3. Garlic and ginger, 30 sec; veg, 1 min.
4. Add rice, press flat, leave untouched 90 sec — a golden crust forms.
5. Break the crust, drizzle sauce around the edge, toss 1 min on high.
6. Fold in spring onions; top with the eggs and chilli oil.

VARIATIONS: Kimchi — 1 cup kimchi + 1 tsp gochujang instead of chicken. Veggie — smoked tofu and mushrooms.
TIPS: Cold day-old rice only — warm rice clumps. Wok screaming hot, never crowded. Sauce around the edge, never on the rice, so grains stay dry and smoky.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
