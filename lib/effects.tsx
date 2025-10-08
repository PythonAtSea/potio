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
    trigger: "[FIRESHIELD]",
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
];

export const renderEffect = (effect: string) => {
  const parts = effect.split(/(\[[A-Z]+\])/g);

  return parts.map((part, index) => {
    const icon = effectIcons.find((i) => i.trigger === part);

    if (icon) {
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

    // Otherwise, return the text as-is
    return <Fragment key={index}>{part}</Fragment>;
  });
};
