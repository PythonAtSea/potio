export const potions = [
  {
    id: "healing",
    name: "Potion of Healing",
    effect: "Restores health by 4 ([HEART] [HEART]).",
    image: "https://minecraft.wiki/images/Invicon_Potion_of_Healing.png",
    effectType: "positive",
    extended: "",
    enhanced: "Restores health by 8 ([HEART] [HEART] [HEART] [HEART])",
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
      },
    ],
  },
  {
    id: "fire-resistance",
    name: "Potion of Fire Resistance ([FIRESHIELD] 3:00)",
    effect:
      "Gives immunity to damage from fire, lava, magma blocks, campfires, and blazes' fireballs.",
    image:
      "https://minecraft.wiki/images/Invicon_Potion_of_Fire_Resistance.png",
    effectType: "positive",
  },
];
