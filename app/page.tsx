import Image from "next/image";
import Link from "next/link";
import { potions } from "../lib/potions";
import { renderEffect } from "../lib/effects";

export default function Home() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {potions.map((potion) => (
        <Link key={potion.id} href={"/potion/" + potion.id}>
          <div
            key={potion.id}
            className="border border-border rounded-lg p-4 flex flex-col items-center h-full relative bg-card"
          >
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
            <Image
              src={potion.image}
              alt={potion.name}
              width={64}
              height={64}
              className="mb-4 w-16 h-16"
              style={{ imageRendering: "pixelated" }}
              unoptimized
            />
            <h2 className="text-center text-lg font-bold">
              {renderEffect(potion.name)}
            </h2>
            <h2 className="text-center text-amber-500 mb-2">
              {renderEffect(potion.effectShort)}
            </h2>
            <p className="text-center mb-4">{renderEffect(potion.effect)}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
