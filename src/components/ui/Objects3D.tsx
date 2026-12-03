import type { CSSProperties } from "react";
import { Scene } from "./Scene";

export type ObjectKind = "cube" | "phone" | "browser" | "rings" | "network";

const vars = (c: string) => ({ "--c": c }) as CSSProperties;

/** Brand: a glossy rotating cube. */
function Cube({ tint }: { tint: string }) {
  return (
    <>
      <div className="bob">
        <div className="p3d cube" style={vars(tint)}>
          <div className="face f1">G</div>
          <div className="face f2">M</div>
          <div className="face f3" />
          <div className="face f4" />
          <div className="face f5" />
          <div className="face f6" />
        </div>
      </div>
      <div className="floor-shadow" />
    </>
  );
}

/** Content: a phone playing a reel, with reactions floating off it. */
function Phone({ tint }: { tint: string }) {
  return (
    <>
      <div className="bob">
        <div className="p3d phone" style={vars(tint)}>
          <div className="phone-body" />
          <div className="phone-screen">
            <div className="absolute inset-x-3 top-4 flex items-center gap-2">
              <span className="h-6 w-6 rounded-full bg-white/80" />
              <span className="h-2 w-16 rounded-full bg-white/60" />
            </div>
            <div className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/25 backdrop-blur-sm">
              <span className="ml-1 h-0 w-0 border-y-[9px] border-l-[14px] border-y-transparent border-l-white" />
            </div>
            <div className="absolute bottom-8 left-3 space-y-1.5">
              <span className="block h-2 w-20 rounded-full bg-white/70" />
              <span className="block h-2 w-12 rounded-full bg-white/50" />
            </div>
            <div className="reel-bar" />
          </div>
          <div className="pop rise h-10 w-10 text-[18px]" style={{ right: -18, bottom: 90, color: "#e11d48" }}>
            ♥
          </div>
          <div className="pop rise px-3 py-1.5" style={{ left: -34, bottom: 130, animationDelay: "1.6s" }}>
            +1 follow
          </div>
        </div>
      </div>
      <div className="floor-shadow" />
    </>
  );
}

/** Web: an isometric browser window with layers lifted off the page. */
function Browser({ tint }: { tint: string }) {
  const layer = (z: number, style: CSSProperties, cls = "") => (
    <div className={`layer layer-up ${cls}`} style={{ "--z": z, transform: `translateZ(${z}px)`, ...style } as CSSProperties} />
  );
  return (
    <div className="p3d browser" style={vars(tint)}>
      {layer(0, { inset: 0, background: "#fff", border: "1px solid rgba(11,13,18,.08)" })}
      <div className="layer" style={{ inset: "0 0 auto 0", height: 26, borderRadius: "14px 14px 0 0", background: "#f1f0ec", transform: "translateZ(1px)" }}>
        <div className="flex h-full items-center gap-1.5 pl-3">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        </div>
      </div>
      {layer(28, { left: 16, top: 40, width: 130, height: 62, background: `linear-gradient(135deg, ${tint}, color-mix(in srgb, ${tint} 55%, #0b0d12))` })}
      {layer(18, { left: 156, top: 40, width: 78, height: 28, background: "#eef0f3" })}
      {layer(18, { left: 156, top: 74, width: 78, height: 28, background: "#eef0f3" })}
      {layer(12, { left: 16, top: 112, width: 218, height: 10, background: "#e6e8ec" })}
      {layer(12, { left: 16, top: 128, width: 160, height: 10, background: "#e6e8ec" })}
      <div
        className="layer layer-up grid place-items-center text-[11px] font-semibold text-white"
        style={{ "--z": 60, left: 150, top: 140, width: 90, height: 30, borderRadius: 999, background: "#0b0d12", transform: "translateZ(60px)" } as CSSProperties}
      >
        Book now
      </div>
    </div>
  );
}

/** Ads: spinning target rings with a location pin landing in the centre. */
function Rings({ tint }: { tint: string }) {
  const ring = (inset: number, z: number, alpha: string, cls: string) => (
    <div className={`ring ${cls}`} style={{ inset, "--z": `${z}px`, borderColor: `color-mix(in srgb, ${tint} ${alpha}, transparent)`, borderStyle: "solid", borderTopColor: "transparent" } as CSSProperties} />
  );
  return (
    <div className="relative">
      <div className="p3d rings">
        {ring(0, 0, "35%", "r1")}
        {ring(34, 16, "60%", "r2")}
        {ring(68, 32, "100%", "r3")}
      </div>
      <div className="pin absolute left-1/2 top-1/2 -ml-[18px] -mt-[52px]">
        <svg width="36" height="48" viewBox="0 0 24 32" fill="none">
          <path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 32 12 32s12-11.5 12-20.3C24 5.2 18.6 0 12 0z" fill={tint} />
          <circle cx="12" cy="11.5" r="4.5" fill="#fff" />
        </svg>
      </div>
    </div>
  );
}

/** Systems: nodes orbiting a glowing core. */
function Network({ tint }: { tint: string }) {
  const nodes = [0, 60, 120, 180, 240, 300];
  return (
    <>
      <div className="relative grid place-items-center">
        <div className="p3d orbit">
          <div className="absolute inset-0 rounded-full border border-dashed" style={{ borderColor: `color-mix(in srgb, ${tint} 45%, transparent)` }} />
          <div className="absolute inset-[22%] rounded-full border" style={{ borderColor: `color-mix(in srgb, ${tint} 25%, transparent)` }} />
          {nodes.map((deg, i) => {
            const r = 50;
            const x = 50 + r * Math.cos((deg * Math.PI) / 180);
            const y = 50 + r * Math.sin((deg * Math.PI) / 180);
            return (
              <div key={deg} className="orbit-node" style={{ left: `${x}%`, top: `${y}%` }}>
                <span className="sphere" style={vars(i % 2 ? "#0b0d12" : tint)} />
              </div>
            );
          })}
        </div>
        <div className="sphere bob absolute h-20 w-20" style={vars(tint)} />
      </div>
      <div className="floor-shadow" />
    </>
  );
}

export function Object3D({ kind, tint, className }: { kind: ObjectKind; tint: string; className?: string }) {
  return (
    <Scene className={className}>
      {kind === "cube" && <Cube tint={tint} />}
      {kind === "phone" && <Phone tint={tint} />}
      {kind === "browser" && <Browser tint={tint} />}
      {kind === "rings" && <Rings tint={tint} />}
      {kind === "network" && <Network tint={tint} />}
    </Scene>
  );
}
