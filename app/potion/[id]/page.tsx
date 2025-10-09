import Image from "next/image";
import Link from "next/link";
import { potions } from "../../../lib/potions";
import { renderEffect } from "../../../lib/effects";
import { notFound } from "next/navigation";
import { PotionRecipe } from "../../../components/potion-recipe";

interface PageProps {
  params: Promise<{ id: string }>;
}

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
        ← Back to Potions
      </Link>
      <div className="bg-card border border-border p-8 relative">
        <span
          className={`absolute top-0 left-1 ${
            potion.effectType === "positive"
              ? "text-green-500"
              : potion.effectType === "negative"
              ? "text-red-500"
              : "text-yellow-500"
          }`}
        >
          {potion.effectType === "positive"
            ? "✔ Positive Effect"
            : potion.effectType === "negative"
            ? "✖ Negative Effect"
            : "◆ Mixed Effect"}
        </span>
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
              <h2 className="text-xl font-semibold mb-2">Effect</h2>
              <div className="flex flex-row space-x-2">
                <p className="text-amber-500 leading-relaxed">
                  {renderEffect(potion.effectShort)}:
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {renderEffect(potion.effect)}
                </p>
              </div>

              {potion.extended && potion.extendedShort && (
                <div>
                  <h2 className="text-xl font-semibold mb-2">
                    {renderEffect("[EXTENDED] Extended Version")}
                  </h2>
                  <div className="flex flex-row space-x-2">
                    <p className="text-amber-500 leading-relaxed">
                      {renderEffect(potion.extendedShort)}:
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      {renderEffect(potion.extended)}
                    </p>
                  </div>
                </div>
              )}

              {potion.enhanced && potion.enhancedShort && (
                <div>
                  <h2 className="text-xl font-semibold mb-2">
                    {renderEffect("[ENHANCED] Enhanced Version")}
                  </h2>
                  <div className="flex flex-row space-x-2">
                    <p className="text-amber-500 leading-relaxed">
                      {renderEffect(potion.enhancedShort)}:
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      {renderEffect(potion.enhanced)}
                    </p>
                  </div>
                </div>
              )}

              {potion.recipes && <PotionRecipe recipes={potion.recipes} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
