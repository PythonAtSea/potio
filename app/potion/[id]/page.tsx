import Image from "next/image";
import Link from "next/link";
import { potions } from "../../../lib/potions";
import { renderEffect } from "../../../lib/effects";
import { notFound } from "next/navigation";
import { PotionRecipe } from "../../../components/potion-recipe";

interface PageProps {
  params: Promise<{ id: string }>;
}

type EditionSpecificString = string | { je?: string; be?: string };

const renderEditionShort = (
  short: EditionSpecificString | undefined,
  prefix: string,
  effect: string,
  effectType: string
) => {
  if (!short) return null;

  const className = `text-xl font-semibold mb-2 ${
    effectType === "positive"
      ? "text-green-500"
      : effectType === "negative"
      ? "text-red-500"
      : effectType === "cure"
      ? "text-purple-500"
      : "text-amber-500"
  }`;

  if (typeof short === "string") {
    return (
      <div>
        <h2 className={className}>{renderEffect(`${prefix} ${short}:`)}</h2>
        <p className="text-muted-foreground leading-relaxed">
          {renderEffect(effect)}
        </p>
      </div>
    );
  }

  const je = short.je;
  const be = short.be;

  if (je && be && je !== be) {
    return (
      <div>
        <h2 className={className}>{renderEffect(`${prefix} JE ${je}:`)}</h2>
        <p className="text-muted-foreground leading-relaxed">
          {renderEffect(effect)}
        </p>
        <h2 className={className}>{renderEffect(`${prefix} BE ${be}:`)}</h2>
        <p className="text-muted-foreground leading-relaxed">
          {renderEffect(effect)}
        </p>
      </div>
    );
  } else {
    const text = je || be || "";
    return (
      <div>
        <h2 className={className}>{renderEffect(`${prefix} ${text}:`)}</h2>
        <p className="text-muted-foreground leading-relaxed">
          {renderEffect(effect)}
        </p>
      </div>
    );
  }
};

export default async function PotionPage({ params }: PageProps) {
  const { id } = await params;
  const potion = potions.find((p) => p.id === id);

  if (!potion) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Link
        href="/"
        className="inline-flex items-center text-blue-600 hover:underline mb-6"
      >
        ← Back
      </Link>
      <div
        className={`bg-card border-2 p-8 relative ${
          potion.effectType === "positive"
            ? "border-green-500"
            : potion.effectType === "negative"
            ? "border-red-500"
            : potion.effectType === "cure"
            ? "border-purple-500"
            : "border-amber-500"
        }`}
      >
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 ">
          <div className="flex-shrink-0">
            <Image
              src={potion.image}
              alt={potion.name}
              width={128}
              height={128}
              className="w-32 h-32"
              style={{ imageRendering: "pixelated" }}
              unoptimized
            />
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold mb-4 flex flex-row items-center">
              {renderEffect(potion.name)}
            </h1>

            <div className="space-y-4">
              <h2
                className={`text-xl font-semibold mb-2 ${
                  potion.effectType === "positive"
                    ? "text-green-500"
                    : potion.effectType === "negative"
                    ? "text-red-500"
                    : potion.effectType === "cure"
                    ? "text-purple-500"
                    : "text-amber-500"
                }`}
              >
                {renderEffect(
                  "[" +
                    potion.id.toUpperCase() +
                    "] " +
                    potion.effectShort +
                    ":"
                )}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {renderEffect(potion.effect)}
              </p>

              {renderEditionShort(
                potion.extendedShort,
                "[EXTENDED]",
                potion.extended!,
                potion.effectType
              )}

              {renderEditionShort(
                potion.enhancedShort,
                "[ENHANCED]",
                potion.enhanced!,
                potion.effectType
              )}

              {potion.recipes && (
                <PotionRecipe
                  recipes={potion.recipes}
                  potionName={potion.name}
                  potionImage={potion.image}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
