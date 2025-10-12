import Image from "next/image";
import { Fragment } from "react";

export const effectIcons = [
  {
    trigger: "[HEART]",
    src: "https://minecraft.wiki/images/Heart_%28icon%29.png",
    alt: "Heart",
    size: 20,
  },
  {
    trigger: "[FIRE-RESISTANCE]",
    src: "https://minecraft.wiki/images/EffectSprite_fire-resistance.png",
    alt: "Fire Resistance",
    size: 24,
  },
  {
    trigger: "[EXTENDED]",
    src: "https://minecraft.wiki/images/ItemSprite_redstone-dust.png",
    alt: "Extended version",
    size: 24,
  },
  {
    trigger: "[ENHANCED]",
    src: "https://minecraft.wiki/images/ItemSprite_glowstone-dust.png",
    alt: "Enhanced version",
    size: 24,
  },
  {
    trigger: "[HALFHEART]",
    src: "https://minecraft.wiki/images/Half_Heart_%28icon%29.png",
    alt: "Half Heart",
    size: 20,
  },
  {
    trigger: "[REGENERATION]",
    src: "https://minecraft.wiki/images/EffectSprite_regeneration.png",
    alt: "Regeneration",
    size: 24,
  },
  {
    trigger: "[HEALING]",
    src: "https://minecraft.wiki/images/EffectSprite_instant-health.png",
    alt: "Instant Health",
    size: 24,
  },
  {
    trigger: "[STRENGTH]",
    src: "https://minecraft.wiki/images/EffectSprite_strength.png",
    alt: "Strength",
    size: 24,
  },
  {
    trigger: "[SWIFTNESS]",
    src: "https://minecraft.wiki/images/EffectSprite_speed.png",
    alt: "Speed",
    size: 24,
  },
  {
    trigger: "[NIGHT-VISION]",
    src: "https://minecraft.wiki/images/EffectSprite_night-vision.png",
    alt: "Night Vision",
    size: 24,
  },
  {
    trigger: "[INVISIBILITY]",
    src: "https://minecraft.wiki/images/EffectSprite_invisibility.png",
    alt: "Invisibility",
    size: 24,
  },
  {
    trigger: "[WATER-BREATHING]",
    src: "https://minecraft.wiki/images/EffectSprite_water-breathing.png",
    alt: "Water Breathing",
    size: 24,
  },
  {
    trigger: "[LEAPING]",
    src: "https://minecraft.wiki/images/EffectSprite_jump-boost.png",
    alt: "Jump Boost",
    size: 24,
  },
  {
    trigger: "[SLOW-FALLING]",
    src: "https://minecraft.wiki/images/EffectSprite_slow-falling.png",
    alt: "Slow Falling",
    size: 24,
  },
  {
    trigger: "[TURTLE-MASTER]",
    src: "https://minecraft.wiki/images/EffectSprite_slowness.png",
    src2: "https://minecraft.wiki/images/EffectSprite_resistance.png",
    alt: "Turtle Master Slowness",
    alt2: "Turtle Master Resistance",
    size: 24,
  },
  {
    trigger: "[POISON]",
    src: "https://minecraft.wiki/images/EffectSprite_fatal-poison.png",
    alt: "Poison",
    size: 24,
  },
  {
    trigger: "[WEAKNESS]",
    src: "https://minecraft.wiki/images/EffectSprite_weakness.png",
    alt: "Weakness",
    size: 24,
  },
  {
    trigger: "[HARMING]",
    src: "https://minecraft.wiki/images/EffectSprite_instant-damage.png",
    alt: "Instant Damage",
    size: 24,
  },
  {
    trigger: "[SLOWNESS]",
    src: "https://minecraft.wiki/images/EffectSprite_slowness.png",
    alt: "Slowness",
    size: 24,
  },
  {
    trigger: "[OOZING]",
    src: "https://minecraft.wiki/images/EffectSprite_oozing.png",
    alt: "Oozing",
    size: 24,
  },
  {
    trigger: "[WEAVING]",
    src: "https://minecraft.wiki/images/EffectSprite_weaving.png",
    alt: "Weaving",
    size: 24,
  },
  {
    trigger: "[INFESTATION]",
    src: "https://minecraft.wiki/images/EffectSprite_infested.png",
    alt: "Infested",
    size: 24,
  },
  {
    trigger: "[WIND-CHARGED]",
    src: "https://minecraft.wiki/images/EffectSprite_wind-charged.png",
    alt: "Wind Charged",
    size: 24,
  },
  {
    trigger: "[SPLASH-POTION]",
    src: "https://minecraft.wiki/images/Invicon_Splash_Water_Bottle.png",
    alt: "Splash Potion",
    size: 24,
  },
  {
    trigger: "[LINGERING-POTION]",
    src: "https://minecraft.wiki/images/Invicon_Lingering_Water_Bottle.png",
    alt: "Lingering Potion",
    size: 24,
  },
  {
    trigger: "[CORRUPTED]",
    src: "https://minecraft.wiki/images/Invicon_Fermented_Spider_Eye.png",
    alt: "Corrupted",
    size: 24,
  },
  {
    trigger: "[ANTIDOTE]",
    src: "https://minecraft.wiki/images/Invicon_Antidote.png",
    alt: "Antidote",
    size: 24,
  },
  {
    trigger: "[ELIXER]",
    src: "https://minecraft.wiki/images/Invicon_Elixir.png",
    alt: "Elixer",
    size: 24,
  },
  {
    trigger: "[EYE-DROPS]",
    src: "https://minecraft.wiki/images/Invicon_Eye_Drops.png",
    alt: "Eye Drops",
    size: 24,
  },
  {
    trigger: "[TONIC]",
    src: "https://minecraft.wiki/images/Invicon_Tonic.png",
    alt: "Tonic",
    size: 24,
  },
];

export const renderEffect = (effect: string) => {
  const parts = effect.split(/(\[[A-Z-]+\])/g);

  return parts.map((part, index) => {
    const icon = effectIcons.find((i) => i.trigger === part);

    if (icon) {
      if (icon.src2) {
        return (
          <Fragment key={index}>
            <Image
              src={icon.src}
              alt={icon.alt}
              width={icon.size}
              height={icon.size}
              className="inline -translate-y-0.5 -translate-x-[1px]"
              style={{ imageRendering: "pixelated" }}
              unoptimized
            />
            <Image
              src={icon.src2}
              alt={icon.alt2 || icon.alt}
              width={icon.size}
              height={icon.size}
              className="inline -translate-y-0.5 -translate-x-[1px]"
              style={{ imageRendering: "pixelated" }}
              unoptimized
            />
          </Fragment>
        );
      }

      return (
        <Image
          key={index}
          src={icon.src}
          alt={icon.alt}
          width={icon.size}
          height={icon.size}
          className="inline -translate-y-0.5 -translate-x-[1px]"
          style={{ imageRendering: "pixelated" }}
          unoptimized
        />
      );
    }

    return <Fragment key={index}>{part}</Fragment>;
  });
};
