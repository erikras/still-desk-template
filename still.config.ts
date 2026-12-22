import { defineConfig } from "@still-react/cli";

// For the preview on your computer. Still Cloud finds the layouts by name.
export default defineConfig({
  entry: "src/Dashboard.tsx",
  layouts: {
    "half-horizontal": "src/HalfHorizontal.tsx",
    "half-vertical": "src/HalfVertical.tsx",
    quadrant: "src/Quadrant.tsx",
  },
});
