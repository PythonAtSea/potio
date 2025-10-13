"use client";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { potions } from "@/lib/potions";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export default function Page() {
  const [selectedPotion, setSelectedPotion] = useState<number | null>(null);
  const [guessedPotion, setGuessedPotion] = useState<number | null>(null);
  const [searchText, setSearchText] = useState("");

  const handleRoll = () => {
    const randomIndex = Math.floor(Math.random() * potions.length);
    setSelectedPotion(randomIndex);
    setGuessedPotion(null);
    setSearchText("");
  };
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Potion Identifying Game</h1>
      {/*<p>Selected: {selectedPotion}</p>
      <p>Guessed: {guessedPotion}</p>*/}
      {selectedPotion === null && (
        <Button onClick={handleRoll} className="w-full">
          Spin wheel
        </Button>
      )}
      {selectedPotion !== null && guessedPotion === null && (
        <>
          <div className="my-6 p-4 border-2 border-border bg-card text-center">
            <h2 className="text-2xl font-semibold mb-2">Potion Image:</h2>
            <Image
              src={potions[selectedPotion].image}
              alt=""
              width={200}
              height={200}
              className="mx-auto"
              style={{ imageRendering: "pixelated" }}
              unoptimized
            />
          </div>
          <div className="gap-4 flex flex-col">
            <h1 className="text-2xl font-semibold">What is this potion?</h1>
            <div>
              <Label htmlFor="guess" className="mb-2">
                Search:
              </Label>
              <Input
                id="guess"
                placeholder="Potion of Bouncing"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>
            {potions
              .filter((potion) => {
                return potion.name
                  .toLowerCase()
                  .includes(searchText.toLowerCase());
              })
              .map((potion, index) => (
                <Button
                  key={index}
                  variant="outline"
                  onClick={() => setGuessedPotion(index)}
                >
                  {potion.name}
                </Button>
              ))}
          </div>
        </>
      )}
      {selectedPotion === guessedPotion &&
        guessedPotion !== null &&
        selectedPotion !== null && (
          <div className="my-6 p-4 border-2 border-green-500 bg-card text-center">
            Yep! You got it right! It&apos;s {potions[selectedPotion].name}
            <Image
              src={potions[selectedPotion].image}
              alt=""
              width={200}
              height={200}
              className="mx-auto"
              style={{ imageRendering: "pixelated" }}
              unoptimized
            />
            <Link
              href={`/potion/${potions[selectedPotion].id}`}
              className="text-blue-500 hover:underline"
            >
              More info about this potion
            </Link>
          </div>
        )}
      {selectedPotion !== guessedPotion &&
        guessedPotion !== null &&
        selectedPotion !== null && (
          <div className="my-6 p-4 border-2 border-red-500 bg-card text-center">
            <p>Oof! The correct answer was {potions[selectedPotion].name}</p>
            <Image
              src={potions[selectedPotion].image}
              alt=""
              width={200}
              height={200}
              className="mx-auto"
              style={{ imageRendering: "pixelated" }}
              unoptimized
            />
            <Link
              href={`/potion/${potions[selectedPotion].id}`}
              className="text-blue-500 hover:underline"
            >
              More info about this potion
            </Link>
            <p>You chose the {potions[guessedPotion].name}.</p>
            <Image
              src={potions[guessedPotion].image}
              alt=""
              width={200}
              height={200}
              className="mx-auto"
              style={{ imageRendering: "pixelated" }}
              unoptimized
            />
            <Link
              href={`/potion/${potions[guessedPotion].id}`}
              className="text-blue-500 hover:underline"
            >
              More info about this potion
            </Link>
          </div>
        )}
      {selectedPotion !== null && guessedPotion !== null && (
        <Button onClick={handleRoll} className="w-full">
          Play Again
        </Button>
      )}
    </div>
  );
}
