export const potions = [
  {
    id: "healing",
    name: "Potion of Healing",
    effectShort: "Instant Health",
    effect: "Restores health by 4 ([HEART] [HEART]).",
    image: "https://minecraft.wiki/images/Invicon_Potion_of_Healing.png",
    effectType: "positive",
    extended: "",
    extendedShort: "",
    enhanced: "Restores health by 8 ([HEART] [HEART] [HEART] [HEART])",
    enhancedShort: "Instant Health II",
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
        ],
        jeOnly: false,
        beOnly: false,
      },
    ],
  },
  {
    id: "fire-resistance",
    name: "Potion of Fire Resistance",
    effectShort: "Fire Resistance (3:00)",
    effect:
      "Gives immunity to damage from fire, lava, magma blocks, campfires, and blazes' fireballs.",
    image:
      "https://minecraft.wiki/images/Invicon_Potion_of_Fire_Resistance.png",
    effectType: "positive",
  },
];
