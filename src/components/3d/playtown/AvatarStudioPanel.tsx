"use client";

import {
  DEFAULT_AVATAR_CUSTOMIZATION,
  saveAvatarCustomization,
  type AvatarCustomization,
} from "./types";

const JACKET_COLORS = [
  { label: "Slate Blue", hex: "#5B7FA8" },
  { label: "Coral", hex: "#E68A6B" },
  { label: "Meadow", hex: "#659E70" },
  { label: "Lavender", hex: "#9B85D6" },
  { label: "Charcoal", hex: "#30343B" },
];

const SHIRT_COLORS = [
  { label: "Cream", hex: "#F7F3EA" },
  { label: "Sky", hex: "#BBDCF1" },
  { label: "Butter", hex: "#F5D47C" },
  { label: "Blush", hex: "#F3B7D2" },
];

export default function AvatarStudioPanel({
  custom,
  onChange,
  onClose,
}: {
  custom: AvatarCustomization;
  onChange: (next: AvatarCustomization) => void;
  onClose: () => void;
}) {
  function update(patch: Partial<AvatarCustomization>) {
    const next = { ...custom, ...patch };
    onChange(next);
    saveAvatarCustomization(next);
  }

  return (
    <div className="glass w-full max-w-md rounded-3xl p-6 shadow-2xl">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="font-display text-[10px] font-bold tracking-[0.25em] text-lavenderDeep uppercase">
            Customization Area
          </span>
          <h2 className="font-display text-xl font-bold text-ink">Avatar Studio</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-xs font-bold text-ink hover:bg-peach/40 cursor-pointer"
          aria-label="Close Avatar Studio"
        >
          ✕
        </button>
      </div>

      <p className="mt-2 text-xs text-ash">
        Preview updates live on your 3D avatar and carries over to the main portfolio.
      </p>

      <div className="mt-4 space-y-4">
        {/* Jacket */}
        <div>
          <p className="mb-1.5 text-xs font-semibold text-ink">Jacket Colour</p>
          <div className="flex flex-wrap gap-2">
            {JACKET_COLORS.map((c) => (
              <button
                key={c.hex}
                type="button"
                onClick={() => update({ jacketColor: c.hex })}
                aria-label={c.label}
                className={`h-7 w-7 rounded-full border-2 transition-transform cursor-pointer ${
                  custom.jacketColor === c.hex ? "scale-110 border-ink" : "border-white"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        {/* Shirt */}
        <div>
          <p className="mb-1.5 text-xs font-semibold text-ink">Shirt Colour</p>
          <div className="flex flex-wrap gap-2">
            {SHIRT_COLORS.map((c) => (
              <button
                key={c.hex}
                type="button"
                onClick={() => update({ shirtColor: c.hex })}
                aria-label={c.label}
                className={`h-7 w-7 rounded-full border-2 transition-transform cursor-pointer ${
                  custom.shirtColor === c.hex ? "scale-110 border-ink" : "border-ink/15"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        {/* Hat */}
        <div>
          <p className="mb-1.5 text-xs font-semibold text-ink">Hat</p>
          <div className="flex gap-2">
            {(["none", "cap", "beanie"] as const).map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => update({ hat: h })}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                  custom.hat === h ? "bg-ink text-white" : "bg-white text-ink"
                }`}
              >
                {h}
              </button>
            ))}
          </div>
        </div>

        {/* Glasses */}
        <div>
          <p className="mb-1.5 text-xs font-semibold text-ink">Glasses</p>
          <div className="flex gap-2">
            {(["none", "round", "square"] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => update({ glasses: g })}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                  custom.glasses === g ? "bg-ink text-white" : "bg-white text-ink"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Accessory */}
        <div>
          <p className="mb-1.5 text-xs font-semibold text-ink">Accessory</p>
          <div className="flex gap-2">
            {(["none", "backpack", "scarf"] as const).map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => update({ accessory: a })}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                  custom.accessory === a ? "bg-ink text-white" : "bg-white text-ink"
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4">
        <button
          type="button"
          onClick={() => update(DEFAULT_AVATAR_CUSTOMIZATION)}
          className="text-xs font-semibold text-ash hover:text-ink cursor-pointer"
        >
          Reset Default
        </button>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-ink px-5 py-2 text-xs font-semibold text-white hover:bg-ink/85 cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
}
