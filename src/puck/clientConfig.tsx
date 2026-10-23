"use client";

import type { Config } from "@measured/puck";
import { puckCategories, puckRoot, type PuckComponentMap } from "./blockDefs";
import { clientRenders } from "./clientRenders";

export const clientConfig: Config<PuckComponentMap> = {
  categories: puckCategories,
  root: puckRoot,
  components: clientRenders as Config<PuckComponentMap>["components"],
};

export default clientConfig;
