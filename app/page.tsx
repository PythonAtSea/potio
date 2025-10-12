"use client";
import Image from "next/image";
import Link from "next/link";
import { potions } from "../lib/potions";
import { renderEffect } from "../lib/effects";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Home() {
  const [searchText, setSearchText] = useState("");
  const [effectFilter, setEffectFilter] = useState("ALL");
  const [sortMethod, setSortMethod] = useState("default");

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="border-2 border-border bg-card md:col-span-2 lg:col-span-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
        <h1 className="text-3xl font-bold col-span-1 md:col-span-2 lg:col-span-3">
          Filters
        </h1>
        <div>
          <Label htmlFor="search" className="mb-2">
            Search Potions:
          </Label>
          <Input
            id="search"
            placeholder="Potion of Bouncing"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="typeFilter" className="mb-2">
            Potion Effect:
          </Label>
          <Select value={effectFilter} onValueChange={setEffectFilter}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Effects</SelectItem>
              <SelectItem value="positive">Positive Effect</SelectItem>
              <SelectItem value="mixed">Mixed Effects</SelectItem>
              <SelectItem value="negative">Negative Effect</SelectItem>
              <SelectItem value="cure">Cures</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="mb-2">Sort</Label>
          <Select value={sortMethod} onValueChange={setSortMethod}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a sort method" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Name (A-Z)</SelectItem>
              <SelectItem value="name-reverse">Name (Z-A)</SelectItem>
              <SelectItem value="effect">Effect (A-Z)</SelectItem>
              <SelectItem value="effect-reverse">Effect (Z-A)</SelectItem>
              <SelectItem value="default">Effect Type (default)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      {potions
        .filter((potion) => {
          return effectFilter === "ALL" || potion.effectType === effectFilter;
        })
        .filter((potion) => {
          potion.name.toLowerCase();
          potion.effect.toLowerCase();
          potion.effectShort.toLowerCase();
          return (
            searchText === "" ||
            potion.name.toLowerCase().includes(searchText.toLowerCase()) ||
            potion.effect.toLowerCase().includes(searchText.toLowerCase()) ||
            potion.effectShort.toLowerCase().includes(searchText.toLowerCase())
          );
        })
        .sort((a, b) => {
          if (sortMethod === "name") {
            return a.name.localeCompare(b.name);
          } else if (sortMethod === "name-reverse") {
            return b.name.localeCompare(a.name);
          } else if (sortMethod === "effect") {
            return a.effectShort.localeCompare(b.effectShort);
          } else if (sortMethod === "effect-reverse") {
            return b.effectShort.localeCompare(a.effectShort);
          } else if (sortMethod === "default") {
            const effectOrder = {
              positive: 0,
              mixed: 1,
              negative: 2,
              cure: 3,
            };
            if (a.effectType === b.effectType) {
              return a.name.localeCompare(b.name);
            }
            return (
              effectOrder[a.effectType as keyof typeof effectOrder] -
              effectOrder[b.effectType as keyof typeof effectOrder]
            );
          } else {
            return 0;
          }
        })
        .map((potion) => (
          <Link key={potion.id} href={"/potion/" + potion.id}>
            <div
              key={potion.id}
              className={`border-2 p-4 flex flex-col items-center h-full relative bg-card ${
                potion.effectType === "positive"
                  ? "border-green-500"
                  : potion.effectType === "negative"
                  ? "border-red-500"
                  : potion.effectType === "cure"
                  ? "border-purple-500"
                  : "border-amber-500"
              }`}
            >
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
              <h2
                className={`text-center mb-2 ${
                  potion.effectType === "positive"
                    ? "text-green-500"
                    : potion.effectType === "negative"
                    ? "text-red-500"
                    : potion.effectType === "cure"
                    ? "text-purple-500"
                    : "text-amber-500"
                }`}
              >
                {renderEffect(potion.effectShort)}
              </h2>
              <p className="text-center mb-4">{renderEffect(potion.effect)}</p>
            </div>
          </Link>
        ))}
    </div>
  );
}
