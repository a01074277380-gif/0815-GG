// Helper to generate SVG paths parametrically based on CSV metadata
const generateShell = (l, w, h, shape, hump, flare, side) => {
  const scaledL = (l / 130) * 85;
  const scaledH = (h / 50) * 85;
  const scaledW = (w / 70) * 85;

  const cx = 50;
  const cy = 50;
  const bottom = 85;

  const mtX = (nx) => cx + nx * scaledW;
  const mtY = (ny) => cy - scaledL / 2 + ny * scaledL;
  const msX = (nx) => cx - scaledL / 2 + nx * scaledL;
  const msY = (ny) => bottom - ny * scaledH;

  const isErgo = shape === 'Ergonomic';

  let humpPeakX = 0.52;
  if (hump.includes('Back')) humpPeakX = 0.7;

  let flareMod = 0;
  if (flare.includes('Flat')) flareMod = -0.02;
  if (flare.includes('Inward')) flareMod = -0.05;
  if (flare.includes('moderate') && flare.includes('Outward')) flareMod = 0.03;

  let waistMod = 0;
  if (side.includes('Inward')) waistMod = -0.03;
  if (side.includes('aggressive')) waistMod = -0.06;

  let tr_waist = 0.46 + waistMod;
  let tr_flare = 0.48 + flareMod;
  let tr_back = 0.5;
  if (isErgo) {
    tr_waist += 0.04;
    tr_back += 0.05;
  }

  let tl_waist = -0.46 - waistMod;
  let tl_flare = -0.48 - flareMod;
  let tl_back = -0.5;
  if (isErgo) {
    tl_waist += 0.02;
    tl_back -= 0.03;
  }

  const topPath = `
    M ${mtX(-0.02)} ${mtY(0)}
    L ${mtX(-0.02)} ${mtY(0.02)} L ${mtX(0.02)} ${mtY(0.02)} L ${mtX(0.02)} ${mtY(0)}
    
    C ${mtX(0.2)} ${mtY(0)}, ${mtX(0.35)} ${mtY(0.01)}, ${mtX(tr_flare - 0.08)} ${mtY(0.03)}
    C ${mtX(tr_waist)} ${mtY(0.05)}, ${mtX(tr_flare)} ${mtY(0.08)}, ${mtX(tr_flare)} ${mtY(0.15)}
    L ${mtX(tr_waist)} ${mtY(0.16)}
    C ${mtX(tr_waist + 0.01)} ${mtY(0.25)}, ${mtX(tr_waist + 0.02)} ${mtY(0.35)}, ${mtX(tr_waist)} ${mtY(0.5)}
    C ${mtX(tr_waist - 0.01)} ${mtY(0.6)}, ${mtX(tr_back)} ${mtY(0.7)}, ${mtX(tr_back)} ${mtY(0.85)}
    C ${mtX(tr_back)} ${mtY(0.95)}, ${mtX(0.3)} ${mtY(1.0)}, ${mtX(0.02)} ${mtY(1.0)}

    L ${mtX(0.02)} ${mtY(0.98)} L ${mtX(-0.02)} ${mtY(0.98)} L ${mtX(-0.02)} ${mtY(1.0)}

    C ${mtX(-0.3)} ${mtY(1.0)}, ${mtX(tl_back)} ${mtY(0.95)}, ${mtX(tl_back)} ${mtY(0.85)}
    C ${mtX(tl_back)} ${mtY(0.7)}, ${mtX(tl_waist - 0.01)} ${mtY(0.6)}, ${mtX(tl_waist)} ${mtY(0.5)}
    
    L ${mtX(tl_waist)} ${mtY(0.45)} L ${mtX(tl_waist - 0.02)} ${mtY(0.44)} L ${mtX(tl_waist - 0.02)} ${mtY(0.38)} L ${mtX(tl_waist)} ${mtY(0.37)}
    L ${mtX(tl_waist)} ${mtY(0.35)} L ${mtX(tl_waist - 0.02)} ${mtY(0.34)} L ${mtX(tl_waist - 0.02)} ${mtY(0.28)} L ${mtX(tl_waist)} ${mtY(0.27)}

    C ${mtX(tl_waist - 0.01)} ${mtY(0.22)}, ${mtX(tl_flare)} ${mtY(0.18)}, ${mtX(tl_waist)} ${mtY(0.16)}
    L ${mtX(tl_flare)} ${mtY(0.15)}
    C ${mtX(tl_flare)} ${mtY(0.08)}, ${mtX(tl_waist)} ${mtY(0.05)}, ${mtX(tl_flare + 0.08)} ${mtY(0.03)}
    C ${mtX(-0.35)} ${mtY(0.01)}, ${mtX(-0.2)} ${mtY(0)}, ${mtX(-0.02)} ${mtY(0)}
    Z
  `;

  let hp = humpPeakX;

  const sidePath = `
    M ${msX(0.08)} ${msY(0)}
    L ${msX(0.49)} ${msY(0)} L ${msX(0.49)} ${msY(-0.02)} L ${msX(0.51)} ${msY(-0.02)} L ${msX(0.51)} ${msY(0)}
    L ${msX(0.96)} ${msY(0)}
    C ${msX(0.99)} ${msY(0)}, ${msX(1.0)} ${msY(0.02)}, ${msX(1.0)} ${msY(0.1)}
    C ${msX(1.0)} ${msY(0.4)}, ${msX(0.85 + (hp - 0.52))} ${msY(0.95)}, ${msX(hp)} ${msY(1.0)}
    L ${msX(hp)} ${msY(1.03)} L ${msX(hp - 0.02)} ${msY(1.03)} L ${msX(hp - 0.02)} ${msY(1.0)}
    C ${msX(hp - 0.17)} ${msY(1.0)}, ${msX(0.25)} ${msY(0.85)}, ${msX(0.18)} ${msY(0.68)}
    C ${msX(0.15)} ${msY(0.72)}, ${msX(0.11)} ${msY(0.72)}, ${msX(0.09)} ${msY(0.65)}
    C ${msX(0.05)} ${msY(0.5)}, ${msX(-0.01)} ${msY(0.35)}, ${msX(-0.02)} ${msY(0.3)}
    C ${msX(-0.03)} ${msY(0.26)}, ${msX(-0.01)} ${msY(0.24)}, ${msX(0.01)} ${msY(0.25)}
    L ${msX(0.02)} ${msY(0.22)}
    C ${msX(0.02)} ${msY(0.15)}, ${msX(0.05)} ${msY(0.05)}, ${msX(0.08)} ${msY(0)}
    Z
  `;

  const frontPath = `M ${cx - scaledW / 2} ${bottom}
                     L ${cx + scaledW / 2} ${bottom}
                     C ${cx + scaledW / 2} ${bottom - scaledH * 0.8},
                       ${cx + scaledW * 0.2} ${bottom - scaledH},
                       ${cx} ${bottom - scaledH}
                     C ${cx - scaledW * 0.2} ${bottom - scaledH},
                       ${cx - scaledW / 2} ${bottom - scaledH * 0.8},
                       ${cx - scaledW / 2} ${bottom} Z`;

  return {
    side_path: sidePath,
    top_path: topPath,
    front_path: frontPath,
    length_mm: l,
    width_mm: w,
    height_mm: h
  };
};

export const mockDatabase = [
  {
    id: 1,
    model_name: "로지텍 G PRO X SUPERLIGHT",
    brand: "Logitech",
    price: 180000,
    connection: "wireless",
    grip_type: ["claw", "fingertip", "palm"],
    weight: 63,
    shell: generateShell(125.0, 63.5, 40.0, 'Symmetrical', 'Center', 'Outward - slight', 'Flat'),
    link: "https://www.logitechg.com",
    thumbnail_url: "https://via.placeholder.com/300x200/1e293b/ffffff?text=G+PRO+X+SUPERLIGHT",
  },
  {
    id: 2,
    model_name: "Razer DeathAdder V3 Pro",
    brand: "Razer",
    price: 230000,
    connection: "wireless",
    grip_type: ["palm"],
    weight: 63,
    shell: generateShell(128.0, 68.0, 44.0, 'Ergonomic', 'Center', 'Outward - slight', 'Inward'),
    link: "https://www.razer.com",
    thumbnail_url: "https://via.placeholder.com/300x200/1e293b/ffffff?text=DeathAdder+V3+Pro",
  },
  {
    id: 3,
    model_name: "Zowie EC2-CW",
    brand: "Zowie",
    price: 219000,
    connection: "wireless",
    grip_type: ["palm", "claw"],
    weight: 77,
    shell: generateShell(123.0, 65.0, 42.0, 'Ergonomic', 'Center', 'Outward - moderate', 'Inward'),
    link: "https://zowie.benq.com",
    thumbnail_url: "https://via.placeholder.com/300x200/1e293b/ffffff?text=EC2-CW",
  },
  {
    id: 4,
    model_name: "Lamzu Atlantis Mini",
    brand: "Lamzu",
    price: 130000,
    connection: "wireless",
    grip_type: ["claw", "fingertip"],
    weight: 49,
    shell: generateShell(116.9, 63.1, 37.0, 'Symmetrical', 'Back - moderate', 'Outward - slight', 'Inward - aggressive'),
    link: "https://lamzu.com",
    thumbnail_url: "https://via.placeholder.com/300x200/1e293b/ffffff?text=Atlantis+Mini",
  },
  {
    id: 5,
    model_name: "Pulsar X2V2",
    brand: "Pulsar",
    price: 120000,
    connection: "wireless",
    grip_type: ["claw", "fingertip"],
    weight: 53,
    shell: generateShell(120.0, 63.0, 38.0, 'Symmetrical', 'Back - moderate', 'Flat', 'Flat'),
    link: "https://pulsargg.kr",
    thumbnail_url: "https://via.placeholder.com/300x200/1e293b/ffffff?text=Pulsar+X2V2",
  },
  {
    id: 6,
    model_name: "Razer Viper V2 Pro",
    brand: "Razer",
    price: 190000,
    connection: "wireless",
    grip_type: ["claw", "fingertip"],
    weight: 58,
    shell: generateShell(126.7, 66.0, 37.8, 'Symmetrical', 'Center', 'Outward - moderate', 'Inward'),
    link: "https://www.razer.com",
    thumbnail_url: "https://via.placeholder.com/300x200/1e293b/ffffff?text=Viper+V2+Pro",
  },
  {
    id: 7,
    model_name: "Logitech G304",
    brand: "Logitech",
    price: 45000,
    connection: "wireless",
    grip_type: ["claw", "fingertip"],
    weight: 99,
    shell: generateShell(116.6, 62.2, 38.2, 'Symmetrical', 'Back - moderate', 'Inward - moderate', 'Flat'),
    link: "https://www.logitechg.com",
    thumbnail_url: "https://via.placeholder.com/300x200/1e293b/ffffff?text=G304",
  },
  {
    id: 8,
    model_name: "Zowie S2-C",
    brand: "Zowie",
    price: 99000,
    connection: "wired",
    grip_type: ["claw", "palm"],
    weight: 69,
    shell: generateShell(120.0, 64.2, 38.1, 'Symmetrical', 'Back - moderate', 'Outward - slight', 'Inward'),
    link: "https://zowie.benq.com",
    thumbnail_url: "https://via.placeholder.com/300x200/1e293b/ffffff?text=S2-C",
  }
];
