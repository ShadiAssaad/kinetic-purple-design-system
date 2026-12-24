import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Register the type scale, otherwise tailwind-merge reads text-label as a
// colour and drops it when it meets text-white.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-l",
            "display-m",
            "heading-1",
            "heading-2",
            "heading-3",
            "heading-4",
            "metric-l",
            "metric-m",
            "body-l",
            "body",
            "body-s",
            "label",
            "label-s",
            "caption",
            "overline",
            "micro",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
