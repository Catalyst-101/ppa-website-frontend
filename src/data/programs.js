import { homePrograms } from "./homePrograms.js";

export const programs = Object.fromEntries(
  ["preschool", "primary", "middle", "high"].map((id, index) => [
    id,
    {
      title: homePrograms[index].title,
      age: homePrograms[index].grades,
      description: homePrograms[index].description,
    },
  ]),
);
