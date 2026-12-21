"use client";
import { useEffect, useRef, useState } from "react";
type Exhibit = ReturnType<(typeof import("@/studio/objects.mjs"))["exhibit"]>;
export default function ObjectViewer({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, set] = useState(false);
  const [error, fail] = useState(false);
  const viewer = useRef<Exhibit | null>(null);
  const [angle, rotate] = useState(0);
  useEffect(() => {
    if (!active) return;
    const el = canvas.current!;
    let closed = false;
    function lost() {
      if (!closed) {
        fail(true);
        set(false);
      }
    }
    el.addEventListener("webglcontextlost", lost);
    import("@/studio/objects.mjs")
      .then(({ exhibit }) => {
        if (closed) return;
        viewer.current = exhibit(el, slug);
        viewer.current.draw(0);
      })
      .catch(lost);
    return () => {
      closed = true;
      el.removeEventListener("webglcontextlost", lost);
      viewer.current?.dispose();
      viewer.current = null;
    };
  }, [active, slug]);
  return (
    <div className="object-viewer">
      <button
        onClick={() => {
          fail(false);
          rotate(0);
          set(!active);
        }}
        aria-expanded={active}
      >
        {active ? "Close 3D view" : "Inspect in 3D"}
      </button>
      {error && <p role="status">3D is unavailable. Try the example below.</p>}
      {active && (
        <div>
          <canvas
            aria-label={title + " sculpture"}
            ref={canvas}
            style={{
              display: "block",
              width: "min(100%,460px)",
              aspectRatio: 1,
              height: "auto",
              margin: "auto",
            }}
            width="480"
            height="480"
          />
          <label>
            Rotate{" "}
            <input
              type="range"
              value={angle}
              min="-120"
              max="120"
              onChange={(e) => {
                rotate(+e.target.value);
                viewer.current?.draw((+e.target.value * Math.PI) / 180);
              }}
            />
          </label>
        </div>
      )}
    </div>
  );
}
