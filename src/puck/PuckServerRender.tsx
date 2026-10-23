import { Render } from "@measured/puck/rsc";
import type { Data } from "@measured/puck";
import { serverConfig } from "./serverConfig";
import type { PuckComponentMap } from "./blockDefs";

export function PuckServerRender({ data }: { data: Data }) {
  return (
    <Render
      config={serverConfig}
      data={data as Data<PuckComponentMap>}
    />
  );
}
