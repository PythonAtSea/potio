interface Ingredient {
  name: string;
  image: string;
}

interface Step {
  ingredient: Ingredient;
  result: Ingredient;
}

interface SimpleRecipe {
  ingredient: Ingredient;
  beOnly?: boolean;
  jeOnly?: boolean;
  educationOnly?: boolean;
}

interface ComplexRecipe {
  start: Ingredient;
  steps: Step[];
  jeOnly: boolean;
  beOnly: boolean;
  educationOnly?: boolean;
}

type Recipe = SimpleRecipe | ComplexRecipe;

type EditionSpecificString = string | { je?: string; be?: string };

interface Potion {
  id: string;
  name: string;
  effectShort: string;
  effect: string;
  image: string;
  effectType: "positive" | "negative" | "mixed" | "cure";
  extended?: string;
  extendedShort?: EditionSpecificString;
  enhanced?: string;
  enhancedShort?: EditionSpecificString;
  recipes: Recipe[];
}

export const potions: Potion[] = [
  {
    id: "healing",
    name: "Potion of Healing",
    effectShort: "Instant Health",
    effect: "Restores health by 4 ([HEART] [HEART]).",
    image: "https://minecraft.wiki/images/Invicon_Potion_of_Healing.png",
    effectType: "positive",
    enhanced: "Restores health by 8 ([HEART] [HEART] [HEART] [HEART])",
    enhancedShort: "Instant Health II",
    recipes: [
      {
        ingredient: {
          name: "Glistering Melon Slice",
          image:
            "https://minecraft.wiki/images/Invicon_Glistering_Melon_Slice.png",
        },
      },
    ],
  },
  {
    id: "fire-resistance",
    name: "Potion of Fire Resistance",
    effectShort: "Fire Resistance (3:00)",
    effect:
      "Gives immunity to damage from fire, lava, magma blocks, campfires, and blazes' fireballs.",
    extended:
      "Gives immunity to damage from fire, lava, magma blocks, campfires, and blazes' fireballs.",
    extendedShort: "Fire Resistance (8:00)",
    image:
      "https://minecraft.wiki/images/Invicon_Potion_of_Fire_Resistance.png",
    effectType: "positive",
    recipes: [
      {
        ingredient: {
          name: "Magma Cream",
          image: "https://minecraft.wiki/images/Invicon_Magma_Cream.png",
        },
      },
    ],
  },
  {
    id: "regeneration",
    name: "Potion of Regeneration",
    effectShort: "Regeneration (0:45)",
    effect: "Restores health by [HALFHEART] every 2.5 seconds.",
    extended: "Restores health by [HALFHEART] every 2.5 seconds.",
    extendedShort: "Regeneration (1:30)",
    enhanced: "Restores health by [HALFHEART] every 1.25 seconds.",
    enhancedShort: "Regeneration II (0:22)",
    image: "https://minecraft.wiki/images/Invicon_Potion_of_Regeneration.png",
    effectType: "positive",
    recipes: [
      {
        ingredient: {
          name: "Ghast Tear",
          image: "https://minecraft.wiki/images/Invicon_Ghast_Tear.png",
        },
      },
    ],
  },
  {
    id: "strength",
    name: "Potion of Strength",
    effectShort: "Strength (3:00)",
    effect: "Increases melee damage by 3 ([HEART] [HALFHEART]).",
    extended: "Increases melee damage by 3 ([HEART] [HALFHEART]).",
    extendedShort: "Strength (8:00)",
    enhanced: "Increases melee damage by 6 ([HEART] [HEART] [HEART]).",
    enhancedShort: "Strength II (1:30)",
    image: "https://minecraft.wiki/images/Invicon_Potion_of_Strength.png",
    effectType: "positive",
    recipes: [
      {
        ingredient: {
          name: "Blaze Powder",
          image: "https://minecraft.wiki/images/Invicon_Blaze_Powder.png",
        },
      },
    ],
  },
  {
    id: "swiftness",
    name: "Potion of Swiftness",
    effect:
      "Increases movement speed, sprinting speed, and jumping length by 20%.",
    effectShort: "Speed (3:00)",
    extended:
      "Increases movement speed, sprinting speed, and jumping length by 20%.",
    extendedShort: "Speed (8:00)",
    enhanced:
      "Increases movement speed, sprinting speed, and jumping length by 40%.",
    enhancedShort: "Speed II (1:30)",
    image: "https://minecraft.wiki/images/Invicon_Potion_of_Swiftness.png",
    effectType: "positive",
    recipes: [
      {
        ingredient: {
          name: "Sugar",
          image: "https://minecraft.wiki/images/Invicon_Sugar.png",
        },
      },
    ],
  },
  {
    id: "night-vision",
    name: "Potion of Night Vision",
    effectShort: "Night Vision (3:00)",
    effect:
      "Makes everything appear to be at the maximum light level, including underwater areas.",
    extended:
      "Makes everything appear to be at the maximum light level, including underwater areas.",
    extendedShort: "Night Vision (8:00)",
    image: "https://minecraft.wiki/images/Invicon_Potion_of_Night_Vision.png",
    effectType: "positive",
    recipes: [
      {
        ingredient: {
          name: "Golden Carrot",
          image: "https://minecraft.wiki/images/Invicon_Golden_Carrot.png",
        },
      },
    ],
  },
  {
    id: "invisibility",
    name: "Potion of Invisibility",
    effectShort: "Invisibility (3:00)",
    effect: "Renders the player invisible. Equipped items are still visible.",
    extendedShort: "Invisibility (8:00)",
    extended: "Renders the player invisible. Equipped items are still visible.",
    image: "https://minecraft.wiki/images/Invicon_Potion_of_Invisibility.png",
    effectType: "positive",
    recipes: [
      {
        start: {
          name: "Water Bottle",
          image: "https://minecraft.wiki/images/Invicon_Water_Bottle.png",
        },
        steps: [
          {
            ingredient: {
              name: "Nether Wart",
              image: "https://minecraft.wiki/images/Invicon_Nether_Wart.png",
            },
            result: {
              name: "Awkward Potion",
              image: "https://minecraft.wiki/images/Invicon_Water_Bottle.png",
            },
          },
          {
            ingredient: {
              name: "Golden Carrot",
              image: "https://minecraft.wiki/images/Invicon_Golden_Carrot.png",
            },
            result: {
              name: "Potion of Night Vision",
              image:
                "https://minecraft.wiki/images/Invicon_Potion_of_Night_Vision.png",
            },
          },
          {
            ingredient: {
              name: "Fermented Spider Eye",
              image:
                "https://minecraft.wiki/images/Invicon_Fermented_Spider_Eye.png",
            },
            result: {
              name: "Potion of Invisibility",
              image:
                "https://minecraft.wiki/images/Invicon_Potion_of_Invisibility.png",
            },
          },
        ],
        jeOnly: false,
        beOnly: false,
      },
    ],
  },
  {
    id: "water-breathing",
    name: "Potion of Water Breathing",
    effectShort: "Water Breathing (3:00)",
    effect: "Prevents the oxygen bar from depleting when underwater.",
    extended: "Prevents the oxygen bar from depleting when underwater.",
    extendedShort: "Water Breathing (8:00)",
    image:
      "https://minecraft.wiki/images/Invicon_Potion_of_Water_Breathing.png",
    effectType: "positive",
    recipes: [
      {
        ingredient: {
          name: "Pufferfish",
          image: "https://minecraft.wiki/images/Invicon_Pufferfish.png",
        },
      },
    ],
  },
  {
    id: "leaping",
    name: "Potion of Leaping",
    effectShort: "Jump Boost (3:00)",
    effect: "Increases jump height by 50%.",
    extended: "Increases jump height by 50%.",
    extendedShort: "Jump Boost (8:00)",
    enhanced: "Increases jump height by 150%.",
    enhancedShort: "Jump Boost II (1:30)",
    image: "https://minecraft.wiki/images/Invicon_Potion_of_Leaping.png",
    effectType: "positive",
    recipes: [
      {
        ingredient: {
          name: "Rabbit's Foot",
          image: "https://minecraft.wiki/images/Invicon_Rabbit%27s_Foot.png",
        },
      },
    ],
  },
  {
    id: "slow-falling",
    name: "Potion of Slow Falling",
    effectShort: "Slow Falling (1:30)",
    effect:
      "Significantly reduces fall speed and acceleration and negates all fall damage.",
    extendedShort: "Slow Falling (4:00)",
    extended:
      "Significantly reduces fall speed and acceleration and negates all fall damage.",
    image: "https://minecraft.wiki/images/Invicon_Potion_of_Slow_Falling.png",
    effectType: "positive",
    recipes: [
      {
        ingredient: {
          name: "Phantom Membrane",
          image: "https://minecraft.wiki/images/Invicon_Phantom_Membrane.png",
        },
      },
    ],
  },
  {
    id: "turtle-master",
    name: "Potion of the Turtle Master",
    effectShort: "Resistance IV & Slowness III (0:20)",
    effect: "Reduces movement speed by 60% and reduces incoming damage by 60%.",
    extendedShort: "Resistance IV & Slowness III (0:40)",
    extended:
      "Reduces movement speed by 60% and reduces incoming damage by 60%.",
    enhancedShort: "Resistance VI & Slowness IV (0:20)",
    enhanced:
      "Reduces movement speed by 90% and reduces incoming damage by 80%.",
    image:
      "https://minecraft.wiki/images/Invicon_Potion_of_the_Turtle_Master.png",
    effectType: "mixed",
    recipes: [
      {
        ingredient: {
          name: "Turtle Shell",
          image: "https://minecraft.wiki/images/Invicon_Turtle_Shell.png",
        },
      },
    ],
  },
  {
    id: "poison",
    name: "Potion of Poison",
    effectShort: "Poison (0:45)",
    effect: "Depletes health by 1 ([HALFHEART]) every 1.25 seconds.",
    extended: "Depletes health by 1 ([HALFHEART]) every 1.25 seconds.",
    extendedShort: "Poison (1:30)",
    enhanced: "Depletes health by 1 ([HALFHEART]) every 0.6 seconds.",
    enhancedShort: "Poison II (0:22)",
    image: "https://minecraft.wiki/images/Invicon_Potion_of_Poison.png",
    effectType: "negative",
    recipes: [
      {
        ingredient: {
          name: "Spider Eye",
          image: "https://minecraft.wiki/images/Invicon_Spider_Eye.png",
        },
      },
    ],
  },
  {
    id: "weakness",
    name: "Potion of Weakness",
    effectShort: "Weakness (1:30)",
    effect: "Reduces player's melee attack damage by 4 ([HEART] [HEART]).",
    extended: "Reduces player's melee attack damage by 4 ([HEART] [HEART]).",
    extendedShort: "Weakness (4:00)",
    image: "https://minecraft.wiki/images/Invicon_Potion_of_Weakness.png",
    effectType: "negative",
    recipes: [
      {
        start: {
          name: "Water Bottle",
          image: "https://minecraft.wiki/images/Invicon_Water_Bottle.png",
        },
        steps: [
          {
            ingredient: {
              name: "Fermented Spider Eye",
              image:
                "https://minecraft.wiki/images/Invicon_Fermented_Spider_Eye.png",
            },
            result: {
              name: "Potion of Weakness",
              image:
                "https://minecraft.wiki/images/Invicon_Potion_of_Weakness.png",
            },
          },
        ],
        jeOnly: false,
        beOnly: false,
      },
      {
        beOnly: true,
        ingredient: {
          name: "Fermented Spider Eye",
          image:
            "https://minecraft.wiki/images/Invicon_Fermented_Spider_Eye.png",
        },
      },
    ],
  },
  {
    id: "harming",
    name: "Potion of Harming",
    effectShort: "Instant Damage",
    effect: "Inflicts 6 ([HEART] [HEART] [HEART]) damage.",
    image: "https://minecraft.wiki/images/Invicon_Potion_of_Harming.png",
    effectType: "negative",
    enhanced:
      "Inflicts 12 ([HEART] [HEART] [HEART] [HEART] [HEART] [HEART]) damage.",
    enhancedShort: "Instant Damage II",
    recipes: [
      {
        start: {
          name: "Water Bottle",
          image: "https://minecraft.wiki/images/Invicon_Water_Bottle.png",
        },
        steps: [
          {
            ingredient: {
              name: "Nether Wart",
              image: "https://minecraft.wiki/images/Invicon_Nether_Wart.png",
            },
            result: {
              name: "Awkward Potion",
              image: "https://minecraft.wiki/images/Invicon_Water_Bottle.png",
            },
          },
          {
            ingredient: {
              name: "Glistering Melon Slice",
              image:
                "https://minecraft.wiki/images/Invicon_Glistering_Melon_Slice.png",
            },
            result: {
              name: "Potion of Healing",
              image:
                "https://minecraft.wiki/images/Invicon_Potion_of_Healing.png",
            },
          },
          {
            ingredient: {
              name: "Fermented Spider Eye",
              image:
                "https://minecraft.wiki/images/Invicon_Fermented_Spider_Eye.png",
            },
            result: {
              name: "Potion of Harming",
              image:
                "https://minecraft.wiki/images/Invicon_Potion_of_Harming.png",
            },
          },
        ],
        jeOnly: false,
        beOnly: false,
      },
      {
        start: {
          name: "Water Bottle",
          image: "https://minecraft.wiki/images/Invicon_Water_Bottle.png",
        },
        steps: [
          {
            ingredient: {
              name: "Nether Wart",
              image: "https://minecraft.wiki/images/Invicon_Nether_Wart.png",
            },
            result: {
              name: "Awkward Potion",
              image: "https://minecraft.wiki/images/Invicon_Water_Bottle.png",
            },
          },
          {
            ingredient: {
              name: "Spider Eye",
              image: "https://minecraft.wiki/images/Invicon_Spider_Eye.png",
            },
            result: {
              name: "Potion of Poison",
              image:
                "https://minecraft.wiki/images/Invicon_Potion_of_Poison.png",
            },
          },
          {
            ingredient: {
              name: "Fermented Spider Eye",
              image:
                "https://minecraft.wiki/images/Invicon_Fermented_Spider_Eye.png",
            },
            result: {
              name: "Potion of Harming",
              image:
                "https://minecraft.wiki/images/Invicon_Potion_of_Harming.png",
            },
          },
        ],
        jeOnly: false,
        beOnly: false,
      },
    ],
  },
  {
    id: "slowness",
    name: "Potion of Slowness",
    effectShort: "Slowness (1:30)",
    effect: "Reduces movement speed by 15%.",
    extended: "Reduces movement speed by 15%.",
    extendedShort: "Slowness (4:00)",
    enhancedShort: "Slowness IV (0:20)",
    enhanced: "Reduces movement speed by 60%.",
    image: "https://minecraft.wiki/images/Invicon_Potion_of_Slowness.png",
    effectType: "negative",
    recipes: [
      {
        start: {
          name: "Water Bottle",
          image: "https://minecraft.wiki/images/Invicon_Water_Bottle.png",
        },
        steps: [
          {
            ingredient: {
              name: "Nether Wart",
              image: "https://minecraft.wiki/images/Invicon_Nether_Wart.png",
            },
            result: {
              name: "Awkward Potion",
              image: "https://minecraft.wiki/images/Invicon_Water_Bottle.png",
            },
          },
          {
            ingredient: {
              name: "Sugar",
              image: "https://minecraft.wiki/images/Invicon_Sugar.png",
            },
            result: {
              name: "Potion of Swiftness",
              image:
                "https://minecraft.wiki/images/Invicon_Potion_of_Swiftness.png",
            },
          },
          {
            ingredient: {
              name: "Fermented Spider Eye",
              image:
                "https://minecraft.wiki/images/Invicon_Fermented_Spider_Eye.png",
            },
            result: {
              name: "Potion of Slowness",
              image:
                "https://minecraft.wiki/images/Invicon_Potion_of_Slowness.png",
            },
          },
        ],
        jeOnly: false,
        beOnly: false,
      },
      {
        start: {
          name: "Water Bottle",
          image: "https://minecraft.wiki/images/Invicon_Water_Bottle.png",
        },
        steps: [
          {
            ingredient: {
              name: "Nether Wart",
              image: "https://minecraft.wiki/images/Invicon_Nether_Wart.png",
            },
            result: {
              name: "Awkward Potion",
              image: "https://minecraft.wiki/images/Invicon_Water_Bottle.png",
            },
          },
          {
            ingredient: {
              name: "Rabbit's Foot",
              image:
                "https://minecraft.wiki/images/Invicon_Rabbit%27s_Foot.png",
            },
            result: {
              name: "Potion of Leaping",
              image:
                "https://minecraft.wiki/images/Invicon_Potion_of_Leaping.png",
            },
          },
          {
            ingredient: {
              name: "Fermented Spider Eye",
              image:
                "https://minecraft.wiki/images/Invicon_Fermented_Spider_Eye.png",
            },
            result: {
              name: "Potion of Slowness",
              image:
                "https://minecraft.wiki/images/Invicon_Potion_of_Slowness.png",
            },
          },
        ],
        jeOnly: false,
        beOnly: false,
      },
    ],
  },
  {
    id: "oozing",
    name: "Potion of Oozing",
    effectShort: "Oozing (3:00)",
    effect: "Spawns two size-2 slimes nearby when killed.",
    image: "https://minecraft.wiki/images/Invicon_Potion_of_Oozing.png",
    effectType: "negative",
    recipes: [
      {
        ingredient: {
          name: "Slime Block",
          image: "https://minecraft.wiki/images/Invicon_Slime_Block.png",
        },
      },
    ],
  },
  {
    id: "weaving",
    name: "Potion of Weaving",
    effectShort: "Weaving (3:00)",
    effect:
      "Spawns 2-3 cobwebs nearby when killed & Doubles walking speed through cobwebs (from 25% to 50%).",
    image: "https://minecraft.wiki/images/Invicon_Potion_of_Weaving.png",
    effectType: "negative",
    recipes: [
      {
        ingredient: {
          name: "Cobweb",
          image: "https://minecraft.wiki/images/Invicon_Cobweb.png",
        },
      },
    ],
  },
  {
    id: "infestation",
    name: "Potion of Infestation",
    effectShort: "Infested (3:00)",
    effect: "Has a 10% chance to spawn 1-2 silverfish nearby when hit.",
    image: "https://minecraft.wiki/images/Invicon_Potion_of_Infestation.png",
    effectType: "negative",
    recipes: [
      {
        ingredient: {
          name: "Stone",
          image: "https://minecraft.wiki/images/Invicon_Stone.png",
        },
      },
    ],
  },
  {
    id: "wind-charged",
    name: "Potion of Wind Charging",
    effectShort: "Wind Charged (3:00)",
    effect: "Emits a wind burst when killed.",
    image: "https://minecraft.wiki/images/Invicon_Potion_of_Wind_Charging.png",
    effectType: "negative",
    recipes: [
      {
        ingredient: {
          name: "Breeze Rod",
          image: "https://minecraft.wiki/images/Invicon_Breeze_Rod.png",
        },
      },
    ],
  },
  {
    id: "antidote",
    name: "Antidote",
    effectShort: "Cures Poison",
    effect: "Removes the Poison effect when consumed.",
    image: "https://minecraft.wiki/images/Invicon_Antidote.png",
    effectType: "cure",
    recipes: [
      {
        educationOnly: true,
        ingredient: {
          name: "Silver",
          image: "https://minecraft.wiki/images/Invicon_Argentum.png",
        },
      },
    ],
  },
  {
    id: "elixir",
    name: "Elixir",
    effectShort: "Cures Weakness",
    effect: "Removes the Weakness effect when consumed.",
    image: "https://minecraft.wiki/images/Invicon_Elixir.png",
    effectType: "cure",
    recipes: [
      {
        educationOnly: true,
        ingredient: {
          name: "Cobalt",
          image: "https://minecraft.wiki/images/Invicon_Cobalt.png",
        },
      },
    ],
  },
  {
    id: "eye-drops",
    name: "Eye Drops",
    effectShort: "Cures Blindness",
    effect: "Removes the Blindness effect when consumed.",
    image: "https://minecraft.wiki/images/Invicon_Eye_Drops.png",
    effectType: "cure",
    recipes: [
      {
        educationOnly: true,
        ingredient: {
          name: "Calcium",
          image: "https://minecraft.wiki/images/Invicon_Calcium.png",
        },
      },
    ],
  },
  {
    id: "tonic",
    name: "Tonic",
    effectShort: "Cures Nausea",
    effect: "Removes the Nausea effect when consumed.",
    image: "https://minecraft.wiki/images/Invicon_Tonic.png",
    effectType: "cure",
    recipes: [
      {
        educationOnly: true,
        ingredient: {
          name: "Bismuth",
          image: "https://minecraft.wiki/images/Invicon_Bismuth.png",
        },
      },
    ],
  },
];
