import type { Config } from "@measured/puck";
import { puckCategories, puckRoot, type PuckComponentMap } from "./blockDefs";
import { serverRenders } from "./serverRenders";

export const serverConfig: Config<PuckComponentMap> = {
  categories: puckCategories,
  root: puckRoot,
  components: serverRenders as Config<PuckComponentMap>["components"],
};

export default serverConfig;
