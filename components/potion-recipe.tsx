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

interface Recipe {
  start: {
    name: string;
    image: string;
  };
  steps: RecipeStep[];
  jeOnly: boolean;
  beOnly: boolean;
}

interface PotionRecipeProps {
  recipes: Recipe[];
}

export function PotionRecipe({ recipes }: PotionRecipeProps) {
  if (!recipes || recipes.length === 0) {
    return null;
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">
        Brewing Recipe{recipes.length > 1 ? "s" : ""}
      </h2>
      <div className="space-y-6">
        {recipes.map((recipe, recipeIndex) => (
          <div key={recipeIndex} className="space-y-3 flex flex-col">
            {recipes.length > 1 && (
              <p className="text-sm text-gray-500 italic">
                {recipeIndex === 0
                  ? "Main Recipe:"
                  : recipes.length > 2
                  ? `Alternative Recipe ${recipeIndex}:`
                  : "Alternative Recipe:"}
              </p>
            )}
            {recipe.jeOnly && (
              <span className="text-red-500 text-sm italic">
                Java Edition Only!
              </span>
            )}
            {recipe.beOnly && (
              <span className="text-red-500 text-sm italic">
                Bedrock Edition Only!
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
