import Image from "next/image";

interface RecipeStep {
  ingredient: {
    name: string;
    image: string;
  };
  result: {
    name: string;
    image: string;
  };
}

interface FullRecipe {
  start: {
    name: string;
    image: string;
  };
  steps: RecipeStep[];
  jeOnly: boolean;
  beOnly: boolean;
  educationOnly?: boolean;
}

interface SimpleRecipe {
  ingredient: {
    name: string;
    image: string;
  };
  jeOnly?: boolean;
  beOnly?: boolean;
  educationOnly?: boolean;
}

type Recipe = FullRecipe | SimpleRecipe;

interface PotionRecipeProps {
  recipes: Recipe[];
  potionName: string;
  potionImage: string;
}

function isSimpleRecipe(recipe: Recipe): recipe is SimpleRecipe {
  return "ingredient" in recipe && !("start" in recipe);
}

function expandSimpleRecipe(
  recipe: SimpleRecipe,
  potionName: string,
  potionImage: string
): FullRecipe {
  return {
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
        ingredient: recipe.ingredient,
        result: {
          name: potionName,
          image: potionImage,
        },
      },
    ],
    jeOnly: recipe.jeOnly ?? false,
    beOnly: recipe.beOnly ?? false,
    educationOnly: recipe.educationOnly ?? false,
  };
}

export function PotionRecipe({
  recipes,
  potionName,
  potionImage,
}: PotionRecipeProps) {
  if (!recipes || recipes.length === 0) {
    return null;
  }

  const expandedRecipes = recipes.map((recipe) =>
    isSimpleRecipe(recipe)
      ? expandSimpleRecipe(recipe, potionName, potionImage)
      : recipe
  );

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">
        Brewing Recipe{expandedRecipes.length > 1 ? "s" : ""}
      </h2>
      <div className="space-y-6">
        {expandedRecipes.map((recipe, recipeIndex) => (
          <div key={recipeIndex} className="space-y-3 flex flex-col">
            {expandedRecipes.length > 1 && (
              <p className="text-sm text-gray-500 italic">
                {recipeIndex === 0
                  ? "Main Recipe:"
                  : expandedRecipes.length > 2
                  ? `Alternative Recipe ${recipeIndex}:`
                  : "Alternative Recipe:"}
              </p>
            )}
            {recipe.jeOnly && (
              <span className="text-red-200 text-sm bg-red-800 font-bold w-fit px-2 py-1">
                Java Edition Only!
              </span>
            )}
            {recipe.beOnly && (
              <span className="text-red-200 text-sm bg-red-800 font-bold w-fit px-2 py-1">
                Bedrock Edition Only!
              </span>
            )}
            {recipe.educationOnly && (
              <span className="text-red-200 text-sm bg-red-800 font-bold w-fit px-2 py-1">
                Education Edition Only!
              </span>
            )}
            <div className="flex items-center gap-3">
              <div className="flex flex-row items-center gap-3">
                <Image
                  src={recipe.start.image}
                  alt={recipe.start.name}
                  width={32}
                  height={32}
                  className="w-8 h-8"
                  style={{ imageRendering: "pixelated" }}
                  unoptimized
                />
                <span className="text-xs text-gray-500 mt-1">
                  {recipe.start.name}
                </span>
              </div>
            </div>
            {recipe.steps.map((step, stepIndex) => (
              <div key={stepIndex}>
                <div className="flex items-center gap-3 ml-3">
                  <span className="text-gray-500">↓</span>
                  <div className="flex items-center gap-2 bg-secondary/50 px-3 py-2">
                    <span className="text-sm">Add:</span>
                    <Image
                      src={step.ingredient.image}
                      alt={step.ingredient.name}
                      width={24}
                      height={24}
                      className="w-6 h-6"
                      style={{ imageRendering: "pixelated" }}
                      unoptimized
                    />
                    <span className="text-sm font-medium">
                      {step.ingredient.name}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex flex-row items-center gap-3">
                    <Image
                      src={step.result.image}
                      alt={step.result.name}
                      width={32}
                      height={32}
                      className="w-8 h-8"
                      style={{ imageRendering: "pixelated" }}
                      unoptimized
                    />
                    <span className="text-xs text-gray-500 mt-1">
                      {step.result.name}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
