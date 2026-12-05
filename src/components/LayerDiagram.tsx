import { For, Show } from "solid-js";
import type { LayerBox, LayerLink, LayerZone } from "../data/noteLessonTypes";

const ZONE_LABEL: Record<LayerZone, string> = {
  http: "HTTP · JSON",
  dto: "DTO",
  entity: "Entity",
  sql: "SQL · 행",
};

type LayerDiagramProps = {
  layers: LayerBox[];
  links: LayerLink[];
};

/** 계층을 위에서 아래로 쌓고, 상자 사이에 내려가는 요청·올라오는 응답을 화살표로 보여 준다 */
export function LayerDiagram(props: LayerDiagramProps) {
  const usedZones = () => [...new Set(props.links.map((link) => link.zone))];

  return (
    <figure class="layerDiagram" data-testid="layer-diagram">
      <figcaption class="layerLegend">
        <span class="layerLegendItem">↓ 요청</span>
        <span class="layerLegendItem">↑ 응답</span>
        <For each={usedZones()}>
          {(zone) => (
            <span class={`layerLegendItem layerZone-${zone}`}>
              <i class="layerSwatch" />
              {ZONE_LABEL[zone]}
            </span>
          )}
        </For>
      </figcaption>
      <For each={props.layers}>
        {(layer, index) => (
          <>
            <div class={layer.outside ? "layerBox isOutside" : "layerBox"}>
              <div class="layerBoxHead">
                <strong class="layerName">{layer.name}</strong>
                <span class="layerLabel">{layer.label}</span>
              </div>
              <p class="layerRole">{layer.role}</p>
              <Show when={layer.code}>
                <code class="layerCode">{layer.code}</code>
              </Show>
            </div>
            <Show when={props.links[index()]}>
              {(link) => (
                <div class={`layerLink layerZone-${link().zone}`}>
                  <span class="layerLinkDown">↓ {link().down}</span>
                  <i class="layerLinkLine" />
                  <span class="layerLinkUp">{link().up} ↑</span>
                </div>
              )}
            </Show>
          </>
        )}
      </For>
    </figure>
  );
}
