import { renderEffect } from "@/lib/effects";
import Link from "next/link";

export default function Page() {
  return (
    <div className="flex flex-col gap-4 max-w-4xl mx-auto p-6">
      <h1 className="font-semibold text-2xl">General Potion Brewing Info</h1>
      <h1 className="text-xl">
        {renderEffect("[CORRUPTED] Corrupted Potions")}
      </h1>
      <p>
        Some potions are made by adding a Fermented Spider Eye to a base potion,
        which generally corrupts the potion, reversing its effects. For example,
        a{" "}
        <Link href="/potion/harming" className="text-blue-500 hover:underline">
          Potion of Harming
        </Link>{" "}
        is a corrupted version of a{" "}
        <Link href="/potion/healing" className="text-blue-500 hover:underline">
          Potion of Healing
        </Link>
        . Generally, corrupted potions have negative effects, but there are some
        exceptions; for example, a{" "}
        <Link
          href="/potion/invisibility"
          className="text-blue-500 hover:underline"
        >
          Potion of Invisibility
        </Link>{" "}
        is a corrupted version of a{" "}
        <Link
          href="/potion/night-vision"
          className="text-blue-500 hover:underline"
        >
          Potion of Night Vision
        </Link>
        , and both have positive effects. Corrupted potions can be enhanced or
        extended, both before and after they have been corrupted. They can also
        be turned into Splash or Lingering potions.
      </p>
      <h1 className="text-xl">{renderEffect("[ENHANCED] Enhanced Potions")}</h1>
      <p>
        Enhancing a potion increases the potency of its effects, generally by
        100%. For example, a{" "}
        <Link href="/potion/healing" className="text-blue-500 hover:underline">
          Potion of Healing
        </Link>{" "}
        heals 4 hearts, while an Enhanced{" "}
        <Link href="/potion/healing" className="text-blue-500 hover:underline">
          Potion of Healing
        </Link>{" "}
        heals 8 hearts. Not all potions can be enhanced; for example, a{" "}
        <Link
          href="/potion/invisibility"
          className="text-blue-500 hover:underline"
        >
          Potion of Invisibility
        </Link>{" "}
        cannot be enhanced, because you can&apos;t be any more invisible than
        invisible! Additionally, some potions have a different scalar increase
        when enhanced; for example, a{" "}
        <Link href="/potion/slowness" className="text-blue-500 hover:underline">
          Potion of Slowness
        </Link>{" "}
        slows the player by 15%, but an Enhanced{" "}
        <Link href="/potion/slowness" className="text-blue-500 hover:underline">
          Potion of Slowness
        </Link>{" "}
        slows them by 60%. All enhanced Potions are brewed by adding Glowstone
        Dust to a base potion. Enhanced Potions can not be extended, and are
        generally around 50% the length of a normal potion.
      </p>
      <h1 className="text-xl">{renderEffect("[EXTENDED] Extended Potions")}</h1>
      <p>
        Extending a potion increases the duration of its effects, generally by
        ~100%. For example, a{" "}
        <Link
          href="/potion/night-vision"
          className="text-blue-500 hover:underline"
        >
          Potion of Night Vision
        </Link>{" "}
        lasts 3 minutes, while an Extended{" "}
        <Link
          href="/potion/night-vision"
          className="text-blue-500 hover:underline"
        >
          Potion of Night Vision
        </Link>{" "}
        lasts 8 minutes. Not all potions can be extended; for example, a{" "}
        <Link href="/potion/healing" className="text-blue-500 hover:underline">
          Potion of Healing
        </Link>{" "}
        cannot be extended, because it has an instant effect. All extended
        Potions are brewed by adding Redstone Dust to a base potion. Extended
        Potions cannot be enhanced.
      </p>
      <h1 className="text-xl">
        {renderEffect("[SPLASH-POTION] Splash Potions")}
      </h1>
      <p>
        Splash Potions are potions that can be thrown, affecting an area rather
        than a single player. Keep in mind that the further away you are from
        the splash point, the less length you will get. Splash potions can be
        crafted by adding Gunpowder to a base potion.
      </p>
      <h1 className="text-xl">
        {renderEffect("[LINGERING-POTION] Lingering Potions")}
      </h1>
      <p>
        Lingering Potions are potions that create a cloud of potion effect at
        the splash point, which lasts for a short duration. Players who enter
        the cloud will receive the potion effect. Lingering potions can be
        crafted by adding Dragon&apos;s Breath to a Splash Potion. Lingering
        potions shrink over time, and entities within the cloud cause it to
        shrink faster.
      </p>
    </div>
  );
}
