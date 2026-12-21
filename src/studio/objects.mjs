import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export function exhibit(canvas, kind) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(29, 1, 0.1, 80);
  camera.position.set(2.6, 4.6, 9);
  camera.lookAt(0, 1.28, 0);
  const room = new RoomEnvironment(),
    pm = new T.PMREMGenerator(renderer),
    map = pm.fromScene(room);
  scene.environment = map.texture;
  pm.dispose();
  room.dispose();
  const steel = material(0xbcc4c8, 0.84),
    dark = material(0x17191d, 0.54),
    chalk = material(0xfff9e8, 0.1),
    jade = material(0x007950, 0.52),
    red = material(0xea3525, 0.15);
  function material(color, metalness) {
    return new T.MeshStandardMaterial({ color, metalness, roughness: 0.24 });
  }
  function add(geo, mat, x, y, z) {
    const mesh = new T.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  }
  function box(x, y, z, w, h, d, mat, r = 0.05) {
    return add(new RoundedBoxGeometry(w, h, d, 3, r), mat, x, y, z);
  }
  function label(text, x, y, z, size, color, flat = false) {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = color;
    ctx.font = "bold 206px Arial";
    ctx.textAlign = "center";
    ctx.fillText(text, 128, 201);
    const m = new T.MeshBasicMaterial({
      map: new T.CanvasTexture(c),
      transparent: true,
      depthWrite: false,
    });
    const o = add(new T.PlaneGeometry(size, size), m, x, y, z);
    if (flat) o.rotation.x = -Math.PI / 2;
  }
  if (kind === "64trace") {
    box(0, 0.12, 0, 3.93, 0.24, 3.93, dark);
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++)
        box(
          (i - 1.5) * 0.94,
          0.27,
          (j - 1.5) * 0.94,
          0.94,
          0.08,
          0.94,
          (i + j) % 2 ? jade : chalk,
          0.01,
        );
    const profile = [
      [0, 0],
      [0.82, 0],
      [0.87, 0.09],
      [0.84, 0.19],
      [0.68, 0.25],
      [0.74, 0.32],
      [0.7, 0.38],
      [0.61, 0.4],
      [0.44, 0.7],
      [0.58, 0.74],
      [0.58, 0.82],
      [0, 0.82],
    ];
    add(
      new T.LatheGeometry(
        profile.map(([x, y]) => new T.Vector2(x, y)),
        64,
      ),
      jade,
      0,
      0.32,
      0,
    );
    add(
      new T.TorusGeometry(0.716, 0.027, 10, 64),
      steel,
      0,
      0.62,
      0,
    ).rotation.x = Math.PI / 2;
    const outline = new T.Shape();
    outline.moveTo(-0.55, 0);
    outline.bezierCurveTo(-0.59, 0.47, 0.22, 0.57, -0.04, 1.13);
    outline.lineTo(-0.68, 0.8);
    outline.lineTo(-0.96, 0.94);
    outline.lineTo(-0.92, 1.18);
    outline.lineTo(-0.36, 1.71);
    outline.lineTo(-0.36, 2.05);
    outline.lineTo(-0.07, 1.84);
    outline.lineTo(0.18, 2.04);
    outline.lineTo(0.26, 1.75);
    outline.bezierCurveTo(0.88, 1.5, 0.77, 0.64, 0.57, 0);
    outline.closePath();
    add(
      new T.ExtrudeGeometry(outline, {
        depth: 0.43,
        bevelSegments: 5,
        bevelSize: 0.074,
        bevelThickness: 0.11,
      }),
      jade,
      0,
      1.12,
      -0.215,
    );
    for (const s of [-1, 1])
      add(new T.SphereGeometry(0.064, 16, 12), chalk, -0.18, 2.59, s * 0.324);
  } else if (kind === "kreate-typography") {
    for (const [i, c] of ["A", "a", "K"].entries()) {
      const x = [-0.87, 0.87, 0][i],
        y = i === 2 ? 2.52 : 0.84;
      box(x, y, 0, 1.67, 1.67, 1.67, [steel, dark, red][i], 0.14);
      label(c, x, y, 0.841, 1.39, i ? "white" : "#191919");
    }
  } else if (kind === "calculator-150-tools") {
    box(0, 0.48, 0, 2.86, 0.68, 4.05, steel, 0.21);
    box(0, 0.85, 0, 2.76, 0.2, 3.95, dark, 0.1);
    box(0, 1, -1.34, 2.34, 0.11, 0.68, jade);
    for (let i = 0; i < 12; i++) {
      const x = ((i % 3) - 1) * 0.82,
        z = Math.floor(i / 3) * 0.69 - 0.61;
      box(x, 1.06, z, 0.73, 0.24, 0.61, i === 11 ? red : chalk, 0.08);
      label(
        "789456123+0="[i],
        x,
        1.19,
        z,
        0.53,
        i === 11 ? "white" : "#101010",
        true,
      );
    }
    scene.rotation.x = 0.42;
  } else if (kind === "joe") {
    for (let i = -7; i <= 7; i++) {
      const height =
        0.25 + 2.46 * Math.abs(Math.cos(i * 0.81)) * Math.exp((-i * i) / 32);
      box(i * 0.238, 1.4, 0, 0.167, height, 0.32, i % 3 ? steel : red, 0.08);
    }
  } else {
    for (let i = 0; i < 3; i++) {
      box(
        (i - 1) * 0.29,
        1.44,
        i * 0.28,
        2.28,
        2.91,
        0.14,
        [dark, steel, chalk][i],
        0.06,
      );
    }
    for (let i = 0; i < 6; i++)
      box(
        0.13,
        2.49 - i * 0.32,
        0.647,
        i === 0 ? 1.45 : 1.69,
        0.084,
        0.035,
        i === 0 ? red : dark,
      );
    if (kind === "p-pointer-agent") {
      const arrow = new T.Shape();
      arrow.moveTo(0, 0);
      for (const [x, y] of [
        [0.11, -1.11],
        [0.39, -0.85],
        [0.7, -1.29],
        [0.91, -1.13],
        [0.6, -0.69],
        [1, -0.61],
      ])
        arrow.lineTo(x, y);
      arrow.closePath();
      add(
        new T.ExtrudeGeometry(arrow, {
          depth: 0.06,
          bevelSize: 0.028,
          bevelThickness: 0.025,
        }),
        red,
        0.3,
        1.5,
        0.87,
      );
    } else add(new T.TorusGeometry(0.51, 0.085, 12, 48), jade, 0.74, 1, 0.87);
  }
  function draw(angle) {
    const n = Math.max(
      1,
      Math.min(860, Math.round(canvas.clientWidth * devicePixelRatio)),
    );
    if (canvas.width !== n) renderer.setSize(n, n, false);
    scene.rotation.y = angle;
    renderer.render(scene, camera);
  }
  function dispose() {
    scene.traverse((o) => {
      o.material?.map?.dispose();
      o.material?.dispose();
      o.geometry?.dispose();
    });
    map.dispose();
    renderer.dispose();
  }
  return { draw, dispose };
}
