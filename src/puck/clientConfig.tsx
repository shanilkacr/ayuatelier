"use client";

import type { Config } from "@measured/puck";
import { puckCategories, puckRoot, type PuckComponentMap } from "./blockDefs";
import { clientRenders } from "./clientRenders";
import { withImagePickers } from "./editor/withImagePickers";

const baseConfig: Config<PuckComponentMap> = {
  categories: puckCategories,
  root: puckRoot,
  components: clientRenders as Config<PuckComponentMap>["components"],
};

export const clientConfig = withImagePickers(baseConfig);

export default clientConfig;
