export type BlackHolePresetId =
  | 'interstellar'
  | 'phoenix_a'
  | 'm87'
  | 'sgr_a'
  | 'ton_618'
  | 'cygnus_x1';

export type BlackHoleViewMode = 'visual' | 'grid' | 'split';
export type GridBodyMode = 'blackhole' | 'earth' | 'none';
export type GridVisualStyle = 'cyan' | 'classic';

export type PhysicsSimType =
  | 'blackhole'
  | 'solar_system'
  | 'orbit'
  | 'incline'
  | 'free_fall'
  | 'pulley'
  | 'newton_laws'
  | 'projectile'
  | 'collision'
  | 'ideal_gas'
  | 'pendulum'
  | 'spring'
  | 'wave'
  | 'electric_field'
  | 'magnetic_field'
  | 'electromagnetic_induction'
  | 'double_slit'
  | 'radioactive'
  | 'nuclear_fission'
  | 'nuclear_fusion'
  | 'quantum_tunneling'
  | 'bohr_atom'
  | 'time_dilation'
  | 'particle_accelerator';

export type PlanetaryPresetId = 'solar' | 'earth_moon' | 'binary';
export type PulleyMode = 'incline' | 'table' | 'atwood';
export type MagnetMode = 'bar' | 'earth' | 'solenoid';
export type InductionMode = 'brake' | 'faraday';
export type AtomPresetId = 'hydrogen' | 'uranium';
export type NewtonLawMode = 1 | 2 | 3;
export type AcceleratorMode = 'lhc' | 'cyclotron';

export interface PhysicsCatalogItem {
  id: PhysicsSimType;
  level:
    | 'Hố đen'
    | 'Hành tinh'
    | 'Vật lý 10'
    | 'Vật lý 11'
    | 'Vật lý 12'
    | 'Điện từ & Hạt nhân'
    | 'Lượng tử & Tương đối';
  label: string;
}

export const PHYSICS_CATALOG: PhysicsCatalogItem[] = [
  { id: 'blackhole', level: 'Hố đen', label: 'Hố đen & Lưới không-thời gian' },
  { id: 'solar_system', level: 'Hành tinh', label: 'Hệ Mặt Trời & Quỹ đạo hành tinh' },
  { id: 'orbit', level: 'Hành tinh', label: 'Hấp dẫn N-vật & Lưới trọng lực' },
  { id: 'incline', level: 'Vật lý 10', label: 'Trượt mặt phẳng nghiêng & Rơi sau dốc (Lý 10)' },
  { id: 'free_fall', level: 'Vật lý 10', label: 'Rơi tự do & Tăng tốc rơi / Lực cản (Lý 10)' },
  { id: 'pulley', level: 'Vật lý 10', label: 'Hệ ròng rọc & Lực căng dây (Lý 10)' },
  { id: 'newton_laws', level: 'Vật lý 10', label: '3 Định luật Newton (Quán tính · F=ma · Phản lực)' },
  { id: 'projectile', level: 'Vật lý 10', label: 'Ném xiên / Ném ngang từ độ cao h₀ (Lý 10)' },
  { id: 'collision', level: 'Vật lý 10', label: 'Va chạm & Bảo toàn động lượng (Lý 10)' },
  { id: 'ideal_gas', level: 'Vật lý 10', label: 'Khí lý tưởng PV=nRT & Brown (Lý 10)' },
  { id: 'pendulum', level: 'Vật lý 11', label: 'Con lắc đơn / Con lắc kép (Lý 11–ĐH)' },
  { id: 'spring', level: 'Vật lý 11', label: 'Con lắc lò xo & Tắt dần (Lý 11)' },
  { id: 'wave', level: 'Vật lý 11', label: 'Sóng cơ & Giao thoa 2 nguồn (Lý 11)' },
  { id: 'electric_field', level: 'Điện từ & Hạt nhân', label: 'Điện trường & Lực Lorentz (Lý 11)' },
  { id: 'magnetic_field', level: 'Điện từ & Hạt nhân', label: 'Từ trường Nam châm & Từ quyển Trái Đất' },
  { id: 'electromagnetic_induction', level: 'Điện từ & Hạt nhân', label: 'Cảm ứng Faraday & Phanh từ làm chậm vật' },
  { id: 'double_slit', level: 'Vật lý 12', label: 'Giao thoa Y-âng & Photon (Lý 12)' },
  { id: 'radioactive', level: 'Vật lý 12', label: 'Phân rã phóng xạ T₁/₂ (Lý 12)' },
  { id: 'nuclear_fission', level: 'Điện từ & Hạt nhân', label: 'Phân hạch hạt nhân U-235 & Dây chuyền' },
  { id: 'nuclear_fusion', level: 'Điện từ & Hạt nhân', label: 'Nhiệt hạch D–T & Buồng Plasma Tokamak' },
  { id: 'quantum_tunneling', level: 'Lượng tử & Tương đối', label: 'Đường hầm lượng tử & Hàm sóng ψ(x,t)' },
  { id: 'bohr_atom', level: 'Lượng tử & Tương đối', label: 'Nguyên tử Uranium U-235 & Bohr Hydro' },
  { id: 'time_dilation', level: 'Lượng tử & Tương đối', label: 'Giãn nở thời gian & Làm chậm tương đối (v/c)' },
  { id: 'particle_accelerator', level: 'Điện từ & Hạt nhân', label: 'Máy gia tốc hạt (LHC Collider & Cyclotron)' },
];

export interface BlackHolePreset {
  id: BlackHolePresetId;
  name: string;
  shortName: string;
  subtitle: string;
  massSolar: number;
  massLabel: string;
  spin: number;
  temperatureK: number;
  tiltRad: number;
  diskOuterRs: number;
  jetStrength: number;
  hotCol: [number, number, number];
  midCol: [number, number, number];
  coolCol: [number, number, number];
  photonCol: [number, number, number];
  jetCol: [number, number, number];
}

export const BLACK_HOLE_PRESETS: Record<BlackHolePresetId, BlackHolePreset> = {
  interstellar: {
    id: 'interstellar',
    name: 'Gargantua (Interstellar)',
    shortName: 'Interstellar',
    subtitle: 'Quay cực hạn · Đĩa bồi tụ vàng trắng',
    massSolar: 1e8,
    massLabel: '1.0 × 10⁸ M☉',
    spin: 0.998,
    temperatureK: 4500,
    tiltRad: -0.18,
    diskOuterRs: 8.5,
    jetStrength: 0.0,
    hotCol: [1.0, 0.96, 0.86],
    midCol: [1.0, 0.58, 0.22],
    coolCol: [0.65, 0.18, 0.05],
    photonCol: [1.0, 0.8, 0.54],
    jetCol: [1.0, 0.85, 0.6],
  },
  phoenix_a: {
    id: 'phoenix_a',
    name: 'Phoenix A*',
    shortName: 'Phoenix A*',
    subtitle: 'Siêu hố đen cực đại · Luồng phản lực tím lam',
    massSolar: 1e11,
    massLabel: '1.0 × 10¹¹ M☉',
    spin: 0.88,
    temperatureK: 14500,
    tiltRad: -0.24,
    diskOuterRs: 9.2,
    jetStrength: 0.78,
    hotCol: [0.95, 0.96, 1.0],
    midCol: [0.58, 0.52, 1.0],
    coolCol: [0.24, 0.16, 0.68],
    photonCol: [0.78, 0.74, 1.0],
    jetCol: [0.64, 0.68, 1.0],
  },
  m87: {
    id: 'm87',
    name: 'M87* (Messier 87)',
    shortName: 'M87*',
    subtitle: 'Vòng Doppler bất đối xứng · Tia cực relativistic',
    massSolar: 6.5e9,
    massLabel: '6.5 × 10⁹ M☉',
    spin: 0.9,
    temperatureK: 6800,
    tiltRad: -0.32,
    diskOuterRs: 7.8,
    jetStrength: 0.86,
    hotCol: [1.0, 0.88, 0.65],
    midCol: [0.96, 0.42, 0.1],
    coolCol: [0.48, 0.08, 0.02],
    photonCol: [1.0, 0.58, 0.24],
    jetCol: [0.72, 0.86, 1.0],
  },
  sgr_a: {
    id: 'sgr_a',
    name: 'Sagittarius A*',
    shortName: 'Sgr A*',
    subtitle: 'Tâm Ngân Hà · Đĩa plasma xoáy mạnh',
    massSolar: 4.3e6,
    massLabel: '4.3 × 10⁶ M☉',
    spin: 0.72,
    temperatureK: 5600,
    tiltRad: -0.22,
    diskOuterRs: 7.5,
    jetStrength: 0.08,
    hotCol: [1.0, 0.9, 0.72],
    midCol: [0.95, 0.48, 0.16],
    coolCol: [0.52, 0.12, 0.06],
    photonCol: [1.0, 0.72, 0.36],
    jetCol: [1.0, 0.76, 0.42],
  },
  ton_618: {
    id: 'ton_618',
    name: 'TON 618 (Hyperluminous Quasar)',
    shortName: 'TON 618',
    subtitle: 'Chuẩn tinh siêu sáng · Đĩa lam ngọc nhiệt độ cao',
    massSolar: 6.6e10,
    massLabel: '6.6 × 10¹⁰ M☉',
    spin: 0.95,
    temperatureK: 22000,
    tiltRad: -0.15,
    diskOuterRs: 9.5,
    jetStrength: 0.92,
    hotCol: [0.94, 0.99, 1.0],
    midCol: [0.35, 0.76, 1.0],
    coolCol: [0.1, 0.3, 0.8],
    photonCol: [0.65, 0.9, 1.0],
    jetCol: [0.48, 0.86, 1.0],
  },
  cygnus_x1: {
    id: 'cygnus_x1',
    name: 'Cygnus X-1',
    shortName: 'Cygnus X-1',
    subtitle: 'Hố đen khối lượng sao · Vành tia X xanh trắng',
    massSolar: 21.2,
    massLabel: '21.2 M☉',
    spin: 0.99,
    temperatureK: 32000,
    tiltRad: -0.2,
    diskOuterRs: 6.8,
    jetStrength: 0.45,
    hotCol: [0.9, 0.97, 1.0],
    midCol: [0.46, 0.82, 1.0],
    coolCol: [0.18, 0.45, 0.92],
    photonCol: [0.76, 0.94, 1.0],
    jetCol: [0.6, 0.9, 1.0],
  },
};

export const BLACK_HOLE_PRESET_LIST: BlackHolePreset[] = [
  BLACK_HOLE_PRESETS.interstellar,
  BLACK_HOLE_PRESETS.phoenix_a,
  BLACK_HOLE_PRESETS.m87,
  BLACK_HOLE_PRESETS.sgr_a,
  BLACK_HOLE_PRESETS.ton_618,
  BLACK_HOLE_PRESETS.cygnus_x1,
];

export interface PhysicsSimParams {
  v0: number;
  angleDeg: number;
  gravity: number;
  drag: number;
  length: number;
  mass: number;
  mass2: number;
  frictionMu: number;
  slopeLength: number;
  dropHeight: number;
  h0: number;
  stiffness: number;
  damping: number;
  restitution: number;
  frequency: number;
  amplitude: number;
  twoSource: boolean;
  spin: number;
  zoom: number;
  speed: number;
  wellDepth: number;
  gridExtent: number;
  gridOffsetX: number;
  gridOffsetY: number;
  bodyScale: number;
  bodyElevation: number;
  planetCount: number;
  temperatureK: number;
  volumeScale: number;
  magneticB: number;
  wavelengthNm: number;
  slitSepMm: number;
  halfLifeSec: number;
  controlRods: number;
  plasmaTempMK: number;
  quantumEnergyEv: number;
  barrierEv: number;
  barrierWidthNm: number;
  velocityBeta: number;
  coilTurns: number;
  appliedForceN: number;
  rfVoltageMV: number;
}

export interface PhysicsSimConfig {
  type: PhysicsSimType;
  title: string;
  preset: BlackHolePresetId;
  planetaryPreset: PlanetaryPresetId;
  pulleyMode: PulleyMode;
  magnetMode: MagnetMode;
  inductionMode: InductionMode;
  atomPreset: AtomPresetId;
  newtonLaw: NewtonLawMode;
  acceleratorMode: AcceleratorMode;
  showTheorems: boolean;
  viewMode: BlackHoleViewMode;
  gridBodyMode: GridBodyMode;
  gridStyle: GridVisualStyle;
  lightStretch: boolean;
  showGrid: boolean;
  doublePendulum: boolean;
  sourceImage?: string;
  params: PhysicsSimParams;
}

export const DEFAULT_PHYSICS_PARAMS: PhysicsSimParams = {
  v0: 26,
  angleDeg: 32,
  gravity: 9.81,
  drag: 0.02,
  length: 1.6,
  mass: 2.0,
  mass2: 3.0,
  frictionMu: 0.14,
  slopeLength: 9.0,
  dropHeight: 4.5,
  h0: 35,
  stiffness: 18,
  damping: 0.06,
  restitution: 0.55,
  frequency: 1.8,
  amplitude: 1.0,
  twoSource: true,
  spin: 0.998,
  zoom: 1.0,
  speed: 1.0,
  wellDepth: 1.65,
  gridExtent: 16.0,
  gridOffsetX: 0,
  gridOffsetY: 0,
  bodyScale: 0.62,
  bodyElevation: 0.75,
  planetCount: 4,
  temperatureK: 320,
  volumeScale: 1.0,
  magneticB: 0.85,
  wavelengthNm: 550,
  slitSepMm: 0.8,
  halfLifeSec: 4.0,
  controlRods: 0.25,
  plasmaTempMK: 150,
  quantumEnergyEv: 5.5,
  barrierEv: 7.0,
  barrierWidthNm: 0.45,
  velocityBeta: 0.82,
  coilTurns: 6,
  appliedForceN: 16,
  rfVoltageMV: 80,
};

export function resolveBlackHolePresetId(input?: string): BlackHolePresetId {
  const s = String(input || '').toLowerCase().trim();
  if (!s) return 'interstellar';
  if (/phoenix/.test(s)) return 'phoenix_a';
  if (/m[\s_-]*87|messier[\s_-]*87/.test(s)) return 'm87';
  if (/sgr[\s_-]*a|sagittarius[\s_-]*a/.test(s)) return 'sgr_a';
  if (/ton[\s_-]*618/.test(s)) return 'ton_618';
  if (/cygnus|cyg[\s_-]*x/.test(s)) return 'cygnus_x1';
  if (/interstellar|gargantua/.test(s)) return 'interstellar';
  return 'interstellar';
}

export function resolvePlanetaryPresetId(input?: string): PlanetaryPresetId {
  const s = String(input || '').toLowerCase();
  if (/earth[\s_-]*moon|trái\s*đất.*mặt\s*trăng|mặt\s*trăng/.test(s)) return 'earth_moon';
  if (/binary|sao\s*đôi|hai\s*ngôi\s*sao/.test(s)) return 'binary';
  return 'solar';
}

function matchExplicitSimType(rawType?: string): PhysicsSimType | null {
  const t = String(rawType || '').toLowerCase().trim();
  if (!t) return null;
  if (/^(black[\s_-]*hole|blackhole|hố[\s_-]*đen)$/.test(t)) return 'blackhole';
  if (/^(solar[\s_-]*system|planetary|planets|hệ[\s_-]*mặt[\s_-]*trời)$/.test(t)) return 'solar_system';
  if (/^(orbit|n[\s_-]*body|nbody)$/.test(t)) return 'orbit';
  if (/^(incline|inclined[\s_-]*plane|slope|ramp|slide|sliding|trượt|mặt[\s_-]*phẳng[\s_-]*nghiêng)$/.test(t)) return 'incline';
  if (/^(free[\s_-]*fall|freefall|drop|fall|rơi[\s_-]*tự[\s_-]*do)$/.test(t)) return 'free_fall';
  if (/^(pulley|atwood|ròng[\s_-]*rọc)$/.test(t)) return 'pulley';
  if (/^(newton[\s_-]*laws?|newton|định[\s_-]*luật[\s_-]*newton)$/.test(t)) return 'newton_laws';
  if (/^(projectile|throw|ném[\s_-]*xiên|ném[\s_-]*ngang)$/.test(t)) return 'projectile';
  if (/^(collision|momentum|va[\s_-]*chạm)$/.test(t)) return 'collision';
  if (/^(ideal[\s_-]*gas|gas|brownian|khí[\s_-]*lý[\s_-]*tưởng)$/.test(t)) return 'ideal_gas';
  if (/^(pendulum|double[\s_-]*pendulum|con[\s_-]*lắc)$/.test(t)) return 'pendulum';
  if (/^(spring|harmonic|oscillator|lò[\s_-]*xo)$/.test(t)) return 'spring';
  if (/^(wave|interference|sóng)$/.test(t)) return 'wave';
  if (/^(electric[\s_-]*field|lorentz|điện[\s_-]*trường)$/.test(t)) return 'electric_field';
  if (/^(magnetic[\s_-]*field|magnet|magnetosphere|từ[\s_-]*trường|nam[\s_-]*châm|từ[\s_-]*quyển)$/.test(t)) return 'magnetic_field';
  if (/^(electromagnetic[\s_-]*induction|induction|faraday|eddy[\s_-]*brake|magnetic[\s_-]*brake|cảm[\s_-]*ứng[\s_-]*điện[\s_-]*từ|phanh[\s_-]*từ)$/.test(t)) return 'electromagnetic_induction';
  if (/^(double[\s_-]*slit|young|y[\s_-]*âng)$/.test(t)) return 'double_slit';
  if (/^(radioactive|decay|half[\s_-]*life|phóng[\s_-]*xạ)$/.test(t)) return 'radioactive';
  if (/^(nuclear[\s_-]*fission|fission|phân[\s_-]*hạch)$/.test(t)) return 'nuclear_fission';
  if (/^(nuclear[\s_-]*fusion|fusion|tokamak|nhiệt[\s_-]*hạch)$/.test(t)) return 'nuclear_fusion';
  if (/^(quantum[\s_-]*tunneling|tunneling|wavepacket|đường[\s_-]*hầm[\s_-]*lượng[\s_-]*tử|hàm[\s_-]*sóng)$/.test(t)) return 'quantum_tunneling';
  if (/^(bohr[\s_-]*atom|bohr|atom|uranium|atomic[\s_-]*orbitals|quang[\s_-]*phổ|nguyên[\s_-]*tử[\s_-]*bohr|nguyên[\s_-]*tử)$/.test(t)) return 'bohr_atom';
  if (/^(time[\s_-]*dilation|relativity|light[\s_-]*clock|giãn[\s_-]*nở[\s_-]*thời[\s_-]*gian|tương[\s_-]*đối)$/.test(t)) return 'time_dilation';
  if (/^(particle[\s_-]*accelerator|accelerator|lhc|cyclotron|synchrotron|collider|máy[\s_-]*gia[\s_-]*tốc|gia[\s_-]*tốc[\s_-]*hạt)$/.test(t)) return 'particle_accelerator';
  return null;
}

export function resolvePhysicsSimType(rawType?: string, textHint = ''): PhysicsSimType {
  const direct = matchExplicitSimType(rawType);
  if (direct) return direct;

  const s = `${rawType || ''} ${textHint}`.toLowerCase();
  if (/black[\s_-]*hole|hố[\s_-]*đen|gargantua|interstellar|phoenix[\s_-]*a|m87|sgr[\s_-]*a|ton[\s_-]*618|cygnus|lensing|thấu[\s_-]*kính[\s_-]*hấp[\s_-]*dẫn|chân[\s_-]*trời[\s_-]*sự[\s_-]*kiện|lưới[\s_-]*không[\s_-]*thời[\s_-]*gian|ánh[\s_-]*sáng[\s_-]*bị[\s_-]*kéo[\s_-]*giãn/.test(s)) {
    return 'blackhole';
  }
  if (/gia[\s_-]*tốc[\s_-]*hạt|máy[\s_-]*gia[\s_-]*tốc|particle[\s_-]*accelerator|\blhc\b|cyclotron|synchrotron|collider|\bcern\b|va[\s_-]*chạm[\s_-]*hạt|higgs/.test(s)) {
    return 'particle_accelerator';
  }
  if (/phân[\s_-]*hạch|fission|dây[\s_-]*chuyền[\s_-]*hạt[\s_-]*nhân/.test(s)) {
    return 'nuclear_fission';
  }
  if (/nguyên[\s_-]*tử.*(?:urani|u[\s_-]*235)|(?:urani|u[\s_-]*235).*nguyên[\s_-]*tử|uranium[\s_-]*atom|vẽ.*urani/.test(s)) {
    return 'bohr_atom';
  }
  if (/u[\s_-]*235|urani/.test(s)) {
    return 'nuclear_fission';
  }
  if (/nhiệt[\s_-]*hạch|fusion|tokamak|deuteri|triti|hợp[\s_-]*hạch/.test(s)) {
    return 'nuclear_fusion';
  }
  if (/đường[\s_-]*hầm[\s_-]*lượng[\s_-]*tử|tunneling|hàm[\s_-]*sóng|wavepacket|xuyên[\s_-]*rào/.test(s)) {
    return 'quantum_tunneling';
  }
  if (/bohr|quỹ[\s_-]*đạo[\s_-]*electron|quang[\s_-]*phổ[\s_-]*vạch|mức[\s_-]*năng[\s_-]*lượng[\s_-]*nguyên[\s_-]*tử/.test(s)) {
    return 'bohr_atom';
  }
  if (/lượng[\s_-]*tử|quantum/.test(s) && !/double[\s_-]*slit|y[\s_-]*âng|khe[\s_-]*hẹp/.test(s)) {
    return 'quantum_tunneling';
  }
  if (/cảm[\s_-]*ứng[\s_-]*điện[\s_-]*từ|faraday|suất[\s_-]*điện[\s_-]*động|phanh[\s_-]*từ|eddy|foucault|làm[\s_-]*chậm[\s_-]*vật/.test(s)) {
    return 'electromagnetic_induction';
  }
  if (/giãn[\s_-]*nở[\s_-]*thời[\s_-]*gian|time[\s_-]*dilation|làm[\s_-]*chậm[\s_-]*đồng[\s_-]*hồ|co[\s_-]*chiều[\s_-]*dài|tương[\s_-]*đối[\s_-]*hẹp|light[\s_-]*clock/.test(s)) {
    return 'time_dilation';
  }
  if (/nam[\s_-]*châm|năm[\s_-]*trâm|từ[\s_-]*trường|đường[\s_-]*sức[\s_-]*từ|từ[\s_-]*quyển|magnet|solenoid|ống[\s_-]*dây/.test(s)) {
    return 'magnetic_field';
  }
  if (/định[\s_-]*luật[\s_-]*newton|newton|quán[\s_-]*tính|f\s*=\s*m\s*\*?\s*a|phản[\s_-]*lực/.test(s)) {
    return 'newton_laws';
  }
  if (/pulley|atwood|ròng[\s_-]*rọc|lực[\s_-]*căng[\s_-]*dây|hệ[\s_-]*vật[\s_-]*nối[\s_-]*dây/.test(s)) {
    return 'pulley';
  }
  if (/incline|inclined[\s_-]*plane|slope|ramp|mặt[\s_-]*phẳng[\s_-]*nghiêng|trượt[\s_-]*dốc|trượt[\s_-]*(?:trên|xuống|có\s*ma\s*sát)|ma[\s_-]*sát[\s_-]*trượt/.test(s)) {
    return 'incline';
  }
  if (/free[\s_-]*fall|freefall|rơi[\s_-]*tự[\s_-]*do|thả[\s_-]*rơi|ném[\s_-]*thẳng[\s_-]*đứng|tăng[\s_-]*tốc[\s_-]*rơi/.test(s)) {
    return 'free_fall';
  }
  if (/trượt/.test(s)) {
    return 'incline';
  }
  if (/trái[\s_-]*đất.*(?:lưới|bẻ\s*cong|lún|không[\s_-]*thời\s*gian|spacetime)|(?:lưới|spacetime).*trái[\s_-]*đất/.test(s)) {
    return 'blackhole';
  }
  if (/solar[\s_-]*system|hệ[\s_-]*mặt[\s_-]*trời|hành[\s_-]*tinh|planet|sao[\s_-]*thủy|sao[\s_-]*kim|sao[\s_-]*hỏa|sao[\s_-]*mộc|sao[\s_-]*thổ|kepler|trái[\s_-]*đất/.test(s)) {
    return 'solar_system';
  }
  if (/ideal[\s_-]*gas|khí[\s_-]*lý[\s_-]*tưởng|brown|maxwell|nhiệt[\s_-]*động|pv\s*=\s*nrt|áp[\s_-]*suất[\s_-]*khí/.test(s)) {
    return 'ideal_gas';
  }
  if (/electric[\s_-]*field|điện[\s_-]*trường|lorentz|coulomb|điện[\s_-]*tích/.test(s)) {
    return 'electric_field';
  }
  if (/double[\s_-]*slit|y[\s_-]*âng|young|khe[\s_-]*hẹp|sóng[\s_-]*ánh[\s_-]*sáng|photon[\s_-]*slit/.test(s)) {
    return 'double_slit';
  }
  if (/radioactive|phóng[\s_-]*xạ|bán[\s_-]*rã|half[\s_-]*life|phân[\s_-]*rã/.test(s)) {
    return 'radioactive';
  }
  if (/pendulum|con[\s_-]*lắc/.test(s)) return 'pendulum';
  if (/projectile|ném[\s_-]*xiên|ném[\s_-]*ngang|đạn[\s_-]*đạo|quỹ[\s_-]*đạo[\s_-]*ném/.test(s)) return 'projectile';
  if (/spring|harmonic|lò[\s_-]*xo|dao[\s_-]*động/.test(s)) return 'spring';
  if (/collision|momentum|va[\s_-]*chạm|động[\s_-]*lượng/.test(s)) return 'collision';
  if (/wave|interference|sóng|giao[\s_-]*thoa/.test(s)) return 'wave';
  if (/orbit|n[\s_-]*body|quỹ[\s_-]*đạo[\s_-]*(?:hành[\s_-]*tinh|hấp[\s_-]*dẫn|vệ[\s_-]*tinh)|trọng[\s_-]*lực[\s_-]*n[\s_-]*vật/.test(s)) return 'orbit';
  if (/vật[\s_-]*l[ýí][\s_-]*12|l[ýí][\s_-]*12/.test(s)) return 'double_slit';
  if (/vật[\s_-]*l[ýí][\s_-]*11|l[ýí][\s_-]*11/.test(s)) return 'magnetic_field';
  if (/vật[\s_-]*l[ýí][\s_-]*10|l[ýí][\s_-]*10/.test(s)) return 'incline';
  if (/đại[\s_-]*học|nâng[\s_-]*cao|lagrange|cơ[\s_-]*học[\s_-]*giải[\s_-]*tích/.test(s)) return 'quantum_tunneling';
  return 'incline';
}

export function extractDallePromptText(text: string): string | null {
  const trimmed = String(text || '').trim();
  if (!trimmed || !/dalle\.text2im/i.test(trimmed)) return null;

  try {
    const startIdx = trimmed.indexOf('{');
    const endIdx = trimmed.lastIndexOf('}');
    if (startIdx !== -1 && endIdx > startIdx) {
      const outer = JSON.parse(trimmed.slice(startIdx, endIdx + 1));
      if (outer && typeof outer.action === 'string' && /dalle/i.test(outer.action)) {
        if (typeof outer.action_input === 'string') {
          try {
            const inner = JSON.parse(outer.action_input);
            if (inner?.prompt) return String(inner.prompt);
          } catch {
            const m = outer.action_input.match(/"prompt"\s*:\s*"([^"]+)"/i);
            if (m) return m[1];
            return outer.action_input;
          }
        } else if (outer.action_input && typeof outer.action_input.prompt === 'string') {
          return outer.action_input.prompt;
        }
      }
    }
  } catch {
    // Fallback regex extraction when streaming/partially malformed JSON
  }

  const promptMatch = trimmed.match(/\\?"prompt\\?"\s*:\s*\\?"((?:[^"\\]|\\.)*)\\?"/i);
  if (promptMatch?.[1]) {
    return promptMatch[1].replace(/\\"/g, '"');
  }
  return trimmed;
}

export function isDalleToolJsonPayload(text: string): boolean {
  const s = String(text || '').trim();
  return /\{\s*"action"\s*:\s*"dalle\.text2im"/i.test(s) || (s.includes('"dalle.text2im"') && s.includes('"action_input"'));
}

export function isPhysicsOrBlackHolePrompt(text: string): boolean {
  const s = String(text || '').toLowerCase();
  return /\b(black\s*hole|hố\s*đen|gargantua|interstellar|phoenix\s*a|m87\*?|sgr\s*a\*?|sagittarius\s*a|ton\s*618|cygnus\s*x-?1|accretion\s*disk|đĩa\s*bồi\s*tụ|event\s*horizon|chân\s*trời\s*sự\s*kiện|spaghettification|gravitational\s*lensing|thấu\s*kính\s*hấp\s*dẫn|spacetime\s*grid|không[\s-]*thời\s*gian|solar\s*system|hệ\s*mặt\s*trời|hành\s*tinh|planet|mô\s*phỏng\s*vật\s*l[ýí]|vật\s*l[ýí]\s*(?:10|11|12|đại\s*học|nâng\s*cao)|physics\s*sim(?:ulation)?|mặt\s*phẳng\s*nghiêng|trượt\s*dốc|incline|rơi\s*tự\s*do|tăng\s*tốc\s*rơi|free[\s-]*fall|ròng\s*rọc|atwood|pulley|định\s*luật\s*newton|newton|quán\s*tính|phản\s*lực|con\s*lắc|pendulum|ném\s*(?:xiên|ngang|đứng)|projectile|con\s*lắc\s*lò\s*xo|harmonic\s*oscillator|va\s*chạm\s*đàn\s*hồi|collision\s*sim|giao\s*thoa\s*sóng|wave\s*interference|khí\s*lý\s*tưởng|ideal\s*gas|điện\s*trường|lực\s*lorentz|electric\s*field|nam\s*châm|năm\s*trâm|từ\s*trường|từ\s*quyển|magnetic\s*field|magnetosphere|cảm\s*ứng\s*điện\s*từ|faraday|phanh\s*từ|eddy\s*brake|làm\s*chậm\s*vật|phân\s*hạch|nhiệt\s*hạch|fission|fusion|urani\w*|u-?235|lượng\s*tử|quantum|đường\s*hầm|bohr|quang\s*phổ|giãn\s*nở\s*thời\s*gian|time\s*dilation|khe\s*y-?âng|double[\s-]*slit|phóng\s*xạ|bán\s*rã|radioactive|n-body|kepler|gia\s*tốc\s*hạt|máy\s*gia\s*tốc|particle\s*accelerator|lhc|cyclotron|synchrotron|cern|higgs|định\s*l[íý]\s*(?:lượng\s*tử|vật\s*l[ýí]))\b/i.test(
    s
  );
}

export function parsePhysicsSimConfig(raw: string): PhysicsSimConfig {
  const trimmed = String(raw || '').trim();
  const dallePrompt = extractDallePromptText(trimmed);
  const sourceStr = dallePrompt || trimmed;

  let parsed: any = null;
  if (!dallePrompt && sourceStr.startsWith('{')) {
    try {
      parsed = JSON.parse(sourceStr);
    } catch {
      const start = sourceStr.indexOf('{');
      const end = sourceStr.lastIndexOf('}');
      if (start !== -1 && end > start) {
        try {
          parsed = JSON.parse(sourceStr.slice(start, end + 1));
        } catch {}
      }
    }
  }

  const rawType = parsed?.type || parsed?.simType || parsed?.mode || parsed?.category;
  const rawPreset = parsed?.preset || parsed?.blackHole || parsed?.blackhole || parsed?.name || parsed?.title || sourceStr;
  const simType = resolvePhysicsSimType(rawType, `${parsed?.title || ''} ${sourceStr}`);
  const preset = resolveBlackHolePresetId(String(rawPreset));
  const planetaryPreset = resolvePlanetaryPresetId(String(parsed?.planetaryPreset || parsed?.system || sourceStr));
  const presetData = BLACK_HOLE_PRESETS[preset];

  const rawPulleyMode = String(parsed?.pulleyMode || '').toLowerCase();
  const pulleyMode: PulleyMode =
    rawPulleyMode === 'atwood' || /atwood|treo\s*thẳng\s*đứng/.test(sourceStr.toLowerCase())
      ? 'atwood'
      : rawPulleyMode === 'table' || /mặt\s*ngang|bàn\s*ngang/.test(sourceStr.toLowerCase())
        ? 'table'
        : 'incline';

  const rawMagnetMode = String(parsed?.magnetMode || '').toLowerCase();
  const magnetMode: MagnetMode =
    rawMagnetMode === 'earth' || /trái\s*đất|hành\s*tinh|từ\s*quyển|earth|planetary|magnetosphere/.test(sourceStr.toLowerCase())
      ? 'earth'
      : rawMagnetMode === 'solenoid' || /ống\s*dây|solenoid|cuộn\s*dây/.test(sourceStr.toLowerCase())
        ? 'solenoid'
        : 'bar';

  const rawInductionMode = String(parsed?.inductionMode || '').toLowerCase();
  const inductionMode: InductionMode =
    rawInductionMode === 'faraday' || (/faraday|đèn|điện\s*kế|suất\s*điện\s*động/.test(sourceStr.toLowerCase()) && !/phanh|chậm/.test(sourceStr.toLowerCase()))
      ? 'faraday'
      : 'brake';

  const rawAtomPreset = String(parsed?.atomPreset || parsed?.element || '').toLowerCase();
  const atomPreset: AtomPresetId =
    rawAtomPreset === 'uranium' || /urani|u[\s_-]*235|92\s*p/i.test(sourceStr)
      ? 'uranium'
      : 'hydrogen';

  const rawLaw = Number(parsed?.newtonLaw);
  const newtonLaw: NewtonLawMode =
    rawLaw === 1 || /định\s*luật\s*(?:1|i|nhất)|quán\s*tính|inertia/i.test(sourceStr)
      ? 1
      : rawLaw === 3 || /định\s*luật\s*(?:3|iii|ba)|phản\s*lực|action[\s_-]*reaction/i.test(sourceStr)
        ? 3
        : 2;

  const rawAccelMode = String(parsed?.acceleratorMode || '').toLowerCase();
  const acceleratorMode: AcceleratorMode =
    rawAccelMode === 'cyclotron' || /cyclotron|xoắn\s*ốc|dees/i.test(sourceStr)
      ? 'cyclotron'
      : 'lhc';

  const showTheorems = Boolean(
    parsed?.showTheorems ?? /định\s*l[íý]|theorems?|100\s*định/i.test(sourceStr)
  );

  const rawView = String(parsed?.viewMode || parsed?.view || '').toLowerCase();
  const isEarthGrid = /trái\s*đất|earth/i.test(sourceStr) && /(grid|lưới|lún|bẻ\s*cong|không[\s-]*thời\s*gian|spacetime)/i.test(sourceStr);
  const isNoBodyGrid = /(ẩn\s*thiên\s*thể|không\s*(?:hiện\s*)?thiên\s*thể|chỉ\s*(?:hiện\s*)?lưới|no\s*body|empty\s*well)/i.test(sourceStr);
  const rawBodyMode = String(parsed?.gridBodyMode || '').toLowerCase();
  const gridBodyMode: GridBodyMode =
    rawBodyMode === 'none' || isNoBodyGrid
      ? 'none'
      : rawBodyMode === 'earth' || isEarthGrid
        ? 'earth'
        : 'blackhole';

  const rawGridStyle = String(parsed?.gridStyle || '').toLowerCase();
  const gridStyle: GridVisualStyle =
    rawGridStyle === 'classic' || gridBodyMode === 'earth' || /lưới\s*trắng|white\s*grid/i.test(sourceStr)
      ? 'classic'
      : 'cyan';

  const lightStretch = Boolean(
    parsed?.lightStretch ??
      (gridBodyMode === 'none' ||
        /(ánh\s*sáng\s*(?:bị\s*)?kéo\s*giãn|kéo\s*giãn\s*ánh\s*sáng|redshift|dịch\s*chuyển\s*đỏ|thủy\s*triều|spaghettification)/i.test(
          sourceStr
        ))
  );

  let viewMode: BlackHoleViewMode = 'visual';
  if (
    rawView === 'grid' ||
    gridBodyMode !== 'blackhole' ||
    lightStretch ||
    /\b(grid|lưới\s*trọng\s*lực|không[\s-]*thời\s*gian|spacetime|lún\s*sâu)\b/i.test(sourceStr)
  ) {
    viewMode = 'grid';
  } else if (rawView === 'split') {
    viewMode = 'split';
  }

  const showGrid =
    parsed?.showGrid !== undefined
      ? Boolean(parsed.showGrid)
      : viewMode === 'grid' ||
        simType === 'orbit' ||
        simType === 'solar_system' ||
        simType === 'projectile' ||
        simType === 'incline' ||
        simType === 'free_fall' ||
        simType === 'pulley';

  const doublePendulum = Boolean(
    parsed?.doublePendulum ??
      parsed?.double ??
      /double|kép|đôi|hỗn\s*loạn|chaotic|đại\s*học|nâng\s*cao/i.test(sourceStr)
  );

  const rawParams = parsed?.params && typeof parsed.params === 'object' ? parsed.params : parsed || {};
  const num = (v: unknown, fallback: number, min: number, max: number) => {
    const n = Number(v);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  };

  // Context-aware defaults for incline/free_fall/projectile so e.g. incline defaults v0 = 0, angleDeg = 32
  const defaultV0 =
    simType === 'incline' || simType === 'free_fall'
      ? 0
      : DEFAULT_PHYSICS_PARAMS.v0;
  const defaultAngle =
    simType === 'projectile'
      ? 48
      : simType === 'pulley' && pulleyMode === 'table'
        ? 0
        : DEFAULT_PHYSICS_PARAMS.angleDeg;
  const defaultDropHeight =
    simType === 'incline'
      ? /không\s*rơi|mặt\s*ngang|sàn\s*ngang/i.test(sourceStr)
        ? 0
        : 4.5
      : 0;
  const defaultH0 =
    simType === 'projectile'
      ? 0
      : DEFAULT_PHYSICS_PARAMS.h0;

  const defaultTitle =
    simType === 'blackhole'
      ? presetData.name
      : simType === 'solar_system'
        ? planetaryPreset === 'earth_moon'
          ? 'Hệ Trái Đất – Mặt Trăng'
          : planetaryPreset === 'binary'
            ? 'Hệ sao đôi & Hành tinh'
            : 'Hệ Mặt Trời & Quỹ đạo Kepler'
        : simType === 'incline'
          ? 'Trượt mặt phẳng nghiêng & Rơi sau dốc (Lý 10)'
          : simType === 'free_fall'
            ? 'Rơi tự do & Lực cản không khí (Lý 10)'
            : simType === 'pulley'
              ? 'Hệ ròng rọc m₁–m₂ & Lực căng dây (Lý 10)'
              : simType === 'newton_laws'
                ? '3 Định luật Newton (Quán tính · F=ma · Phản lực)'
                : simType === 'ideal_gas'
                  ? 'Khí lý tưởng PV=nRT & Chuyển động Brown (Lý 10)'
                  : simType === 'electric_field'
                    ? 'Điện trường & Lực Lorentz (Lý 11)'
                    : simType === 'magnetic_field'
                      ? magnetMode === 'earth'
                        ? 'Từ trường Trái Đất & Từ quyển hành tinh'
                        : magnetMode === 'solenoid'
                          ? 'Từ trường ống dây điện (Solenoid)'
                          : 'Nam châm & Đường sức từ trường'
                      : simType === 'electromagnetic_induction'
                        ? inductionMode === 'faraday'
                          ? 'Cảm ứng điện từ Faraday'
                          : 'Phanh từ Eddy — Làm chậm vật rơi'
                        : simType === 'nuclear_fission'
                          ? 'Phân hạch hạt nhân U-235 & Phản ứng dây chuyền'
                          : simType === 'nuclear_fusion'
                            ? 'Nhiệt hạch hạt nhân D–T & Buồng Plasma'
                            : simType === 'quantum_tunneling'
                              ? 'Đường hầm lượng tử & Hàm sóng ψ(x,t)'
                              : simType === 'bohr_atom'
                                ? atomPreset === 'uranium'
                                  ? 'Nguyên tử Uranium ²³⁵₉₂U (92p⁺, 143n⁰, 92e⁻)'
                                  : 'Nguyên tử Bohr & Quang phổ vạch Hydro'
                                : simType === 'time_dilation'
                                  ? 'Giãn nở thời gian & Làm chậm đồng hồ tương đối'
                                  : simType === 'particle_accelerator'
                                    ? acceleratorMode === 'cyclotron'
                                      ? 'Máy gia tốc hạt Cyclotron (Quỹ đạo xoắn ốc)'
                                      : 'Máy gia tốc hạt LHC (Va chạm Proton 13.6 TeV)'
                                    : simType === 'double_slit'
                                      ? 'Giao thoa Y-âng & Sóng-Hạt (Lý 12)'
                                      : simType === 'radioactive'
                                        ? 'Phân rã phóng xạ & Chu kỳ bán rã (Lý 12)'
                                        : simType === 'pendulum'
                                          ? doublePendulum
                                            ? 'Con lắc kép hỗn loạn (Cơ học nâng cao)'
                                            : 'Dao động con lắc đơn (Lý 11)'
                                          : simType === 'projectile'
                                            ? 'Chuyển động ném xiên / ném ngang (Lý 10)'
                                            : simType === 'orbit'
                                              ? 'Quỹ đạo hấp dẫn & Lưới không-thời gian'
                                              : simType === 'spring'
                                                ? 'Dao động điều hòa lò xo (Lý 11)'
                                                : simType === 'collision'
                                                  ? 'Va chạm & Bảo toàn động lượng (Lý 10)'
                                                  : 'Sóng cơ & Giao thoa (Lý 11)';

  return {
    type: simType,
    title: typeof parsed?.title === 'string' && parsed.title.trim() ? parsed.title.trim() : defaultTitle,
    preset,
    planetaryPreset,
    pulleyMode,
    magnetMode,
    inductionMode,
    atomPreset,
    newtonLaw,
    acceleratorMode,
    showTheorems,
    viewMode,
    gridBodyMode,
    gridStyle,
    lightStretch,
    showGrid,
    doublePendulum,
    sourceImage: typeof parsed?.sourceImage === 'string' ? parsed.sourceImage.trim() : undefined,
    params: {
      v0: num(rawParams.v0 ?? rawParams.velocity, defaultV0, -50, 60),
      angleDeg: num(rawParams.angleDeg ?? rawParams.angle ?? rawParams.alpha, simType === 'magnetic_field' ? 0 : defaultAngle, -180, 180),
      gravity: num(rawParams.gravity ?? rawParams.g, DEFAULT_PHYSICS_PARAMS.gravity, 1, 60),
      drag: num(rawParams.drag, DEFAULT_PHYSICS_PARAMS.drag, 0, 0.25),
      length: num(rawParams.length ?? rawParams.L, DEFAULT_PHYSICS_PARAMS.length, 0.5, 3.0),
      mass: num(rawParams.mass ?? rawParams.m ?? rawParams.m1, DEFAULT_PHYSICS_PARAMS.mass, 0.2, 50),
      mass2: num(rawParams.mass2 ?? rawParams.m2, DEFAULT_PHYSICS_PARAMS.mass2, 0.2, 50),
      frictionMu: num(rawParams.frictionMu ?? rawParams.mu ?? rawParams.friction, DEFAULT_PHYSICS_PARAMS.frictionMu, 0, 0.9),
      slopeLength: num(rawParams.slopeLength ?? rawParams.rampLength, DEFAULT_PHYSICS_PARAMS.slopeLength, 2, 30),
      dropHeight: num(rawParams.dropHeight ?? rawParams.cliffHeight, defaultDropHeight, 0, 30),
      h0: num(rawParams.h0 ?? rawParams.height ?? rawParams.h, defaultH0, 0, 150),
      stiffness: num(rawParams.stiffness ?? rawParams.k, DEFAULT_PHYSICS_PARAMS.stiffness, 2, 60),
      damping: num(rawParams.damping, DEFAULT_PHYSICS_PARAMS.damping, 0, 1.5),
      restitution: num(rawParams.restitution ?? rawParams.elasticity, DEFAULT_PHYSICS_PARAMS.restitution, 0.0, 1.0),
      frequency: num(rawParams.frequency ?? rawParams.freq, DEFAULT_PHYSICS_PARAMS.frequency, 0.4, 5.0),
      amplitude: num(rawParams.amplitude ?? rawParams.amp, DEFAULT_PHYSICS_PARAMS.amplitude, 0.2, 2.0),
      twoSource: rawParams.twoSource !== undefined ? Boolean(rawParams.twoSource) : true,
      spin: num(rawParams.spin, presetData.spin, 0, 0.999),
      zoom: num(rawParams.zoom, DEFAULT_PHYSICS_PARAMS.zoom, 0.25, 8.0),
      speed: num(rawParams.speed, DEFAULT_PHYSICS_PARAMS.speed, 0.1, 3.5),
      wellDepth: num(rawParams.wellDepth ?? rawParams.depth, gridBodyMode === 'earth' ? 0.95 : DEFAULT_PHYSICS_PARAMS.wellDepth, 0.4, 3.0),
      gridExtent: num(rawParams.gridExtent ?? rawParams.extent, DEFAULT_PHYSICS_PARAMS.gridExtent, 8, 26),
      gridOffsetX: num(rawParams.gridOffsetX, DEFAULT_PHYSICS_PARAMS.gridOffsetX, -12, 12),
      gridOffsetY: num(rawParams.gridOffsetY, DEFAULT_PHYSICS_PARAMS.gridOffsetY, -10, 10),
      bodyScale: num(rawParams.bodyScale, DEFAULT_PHYSICS_PARAMS.bodyScale, 0.25, 1.8),
      bodyElevation: num(rawParams.bodyElevation, gridBodyMode === 'earth' ? -0.35 : DEFAULT_PHYSICS_PARAMS.bodyElevation, -1.5, 2.5),
      planetCount: Math.round(num(rawParams.planetCount ?? rawParams.bodies, DEFAULT_PHYSICS_PARAMS.planetCount, 1, 8)),
      temperatureK: num(rawParams.temperatureK ?? rawParams.T, DEFAULT_PHYSICS_PARAMS.temperatureK, 100, 1200),
      volumeScale: num(rawParams.volumeScale ?? rawParams.V, DEFAULT_PHYSICS_PARAMS.volumeScale, 0.5, 1.4),
      magneticB: num(rawParams.magneticB ?? rawParams.B, DEFAULT_PHYSICS_PARAMS.magneticB, -2.5, 2.5),
      wavelengthNm: num(rawParams.wavelengthNm ?? rawParams.wavelength, DEFAULT_PHYSICS_PARAMS.wavelengthNm, 380, 750),
      slitSepMm: num(rawParams.slitSepMm ?? rawParams.slitSep, DEFAULT_PHYSICS_PARAMS.slitSepMm, 0.3, 2.0),
      halfLifeSec: num(rawParams.halfLifeSec ?? rawParams.halfLife, DEFAULT_PHYSICS_PARAMS.halfLifeSec, 1.0, 12.0),
      controlRods: num(rawParams.controlRods, DEFAULT_PHYSICS_PARAMS.controlRods, 0, 1.0),
      plasmaTempMK: num(rawParams.plasmaTempMK ?? rawParams.plasmaTemp, DEFAULT_PHYSICS_PARAMS.plasmaTempMK, 20, 300),
      quantumEnergyEv: num(rawParams.quantumEnergyEv ?? rawParams.energyEv, DEFAULT_PHYSICS_PARAMS.quantumEnergyEv, 1.0, 12.0),
      barrierEv: num(rawParams.barrierEv ?? rawParams.v0Barrier, DEFAULT_PHYSICS_PARAMS.barrierEv, 2.0, 12.0),
      barrierWidthNm: num(rawParams.barrierWidthNm, DEFAULT_PHYSICS_PARAMS.barrierWidthNm, 0.15, 1.2),
      velocityBeta: num(rawParams.velocityBeta ?? rawParams.beta, DEFAULT_PHYSICS_PARAMS.velocityBeta, 0.0, 0.98),
      coilTurns: Math.round(num(rawParams.coilTurns ?? rawParams.turns, DEFAULT_PHYSICS_PARAMS.coilTurns, 1, 16)),
      appliedForceN: num(
        rawParams.appliedForceN ?? rawParams.force ?? rawParams.F,
        simType === 'free_fall' || simType === 'incline' ? 0 : DEFAULT_PHYSICS_PARAMS.appliedForceN,
        -80,
        150
      ),
      rfVoltageMV: num(rawParams.rfVoltageMV ?? rawParams.rfVoltage, DEFAULT_PHYSICS_PARAMS.rfVoltageMV, 10, 200),
    },
  };
}

// ============================================================================
// General Relativity & Black Hole Mathematical Core
// ============================================================================

export function computeSchwarzschildRadiusKm(massSolar: number): number {
  return Math.max(0, massSolar) * 2.95325;
}

export function computePhotonSphereRadius(rs: number): number {
  return 1.5 * Math.max(0, rs);
}

export function computeIscoRadius(rs: number, spin = 0): number {
  const a = Math.min(0.9999, Math.max(0, spin));
  const oneMinusA2 = Math.max(1e-7, 1 - a * a);
  const z1 =
    1 +
    Math.cbrt(oneMinusA2) *
      (Math.cbrt(1 + a) + Math.cbrt(Math.max(0, 1 - a)));
  const z2 = Math.sqrt(3 * a * a + z1 * z1);
  const rIscoInRg = 3 + z2 - Math.sqrt(Math.max(0, (3 - z1) * (3 + z1 + 2 * z2)));
  return 0.5 * Math.max(0, rs) * rIscoInRg;
}

export function computeGravitationalTimeDilation(rInRs: number): number {
  if (rInRs <= 1) return 0;
  return Math.sqrt(Math.max(0, 1 - 1 / rInRs));
}

export function computeOrbitalSpeedC(rInRs: number): number {
  if (rInRs <= 1.02) return 0.999;
  const v = Math.sqrt(0.5 / (rInRs - 1));
  return Math.min(0.999, Math.max(0, v));
}

export function computePaczynskiWiitaPotential(r: number, rs: number, gm = 1): number {
  const denom = Math.max(r - rs, rs * 0.08);
  return -gm / denom;
}

export function computeEinsteinDeflectionRad(impactParamInRs: number): number {
  const b = Math.max(1.5, impactParamInRs);
  return 2 / b + (15 * Math.PI) / (16 * b * b);
}

export interface GravityGridVertex {
  x: number;
  z: number;
  yDepth: number;
  strain: number;
}

export interface GravityGridExtraMass {
  x: number;
  z: number;
  massRatio: number;
}

export function computeWellDepthAt(
  x: number,
  z: number,
  rs: number,
  spin = 0.9,
  wellDepthScale = 1.0
): number {
  const depthMult = Math.max(0.25, wellDepthScale);
  const wellScale = (2.2 + Math.min(2.0, spin * 0.8)) * depthMult;
  const softHorizon = Math.max(0.12, rs * 0.35);
  const r = Math.hypot(x, z);
  const effR = Math.max(r, softHorizon);
  const rawWell = -(rs * wellScale * 1.8) / Math.pow(effR / rs + 0.12, 0.95);
  return Math.max(-rs * 14.0 * depthMult, rawWell);
}

export function computeGravitationalRedshiftFactor(rInRs: number, wellDepthScale = 1.0): number {
  const rSafe = Math.max(1.06, rInRs);
  const zFactor = 1 / Math.sqrt(Math.max(0.06, 1 - 1 / rSafe));
  return 1 + (zFactor - 1) * Math.max(0.4, wellDepthScale);
}

export function computeStretchedLightWavelengthNm(
  rInRs: number,
  baseNm = 465,
  wellDepthScale = 1.0
): number {
  const factor = computeGravitationalRedshiftFactor(rInRs, wellDepthScale);
  return Math.min(735, Math.max(390, baseNm * Math.min(1.65, factor)));
}

export function computeGravityGridMesh(
  gridSize: number,
  extent: number,
  rs: number,
  spin = 0.9,
  extraMasses: GravityGridExtraMass[] = [],
  wellDepthScale = 1.0
): GravityGridVertex[] {
  const n = Math.max(4, Math.floor(gridSize));
  const vertices: GravityGridVertex[] = [];
  const depthMult = Math.max(0.25, wellDepthScale);

  for (let iz = 0; iz <= n; iz++) {
    const z = -extent + (2 * extent * iz) / n;
    for (let ix = 0; ix <= n; ix++) {
      const x = -extent + (2 * extent * ix) / n;
      let yDepth = computeWellDepthAt(x, z, rs, spin, depthMult);

      for (let m = 0; m < extraMasses.length; m++) {
        const em = extraMasses[m];
        const dr = Math.hypot(x - em.x, z - em.z);
        yDepth -= (em.massRatio * rs * 0.9 * depthMult) / (dr + rs * 0.45);
      }

      const strain = Math.min(1, Math.abs(yDepth) / (rs * 2.6 * Math.max(0.7, depthMult * 0.85)));
      vertices.push({ x, z, yDepth, strain });
    }
  }
  return vertices;
}

export interface GeodesicParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  isPhoton: boolean;
  color: string;
  trail: Array<{ x: number; y: number }>;
  captured: boolean;
  escaped: boolean;
  age: number;
}

export function createPhotonParticle(
  id: number,
  impactY: number,
  xStart: number,
  color = '#fde047'
): GeodesicParticle {
  return {
    id,
    x: xStart,
    y: impactY,
    vx: 1.0,
    vy: 0.0,
    isPhoton: true,
    color,
    trail: [{ x: xStart, y: impactY }],
    captured: false,
    escaped: false,
    age: 0,
  };
}

export function createOrbitingStarParticle(
  id: number,
  radius: number,
  rs: number,
  tangentialFactor = 1.0,
  color = '#93c5fd'
): GeodesicParticle {
  const rSafe = Math.max(rs * 1.8, radius);
  const gm = 0.5 * rs;
  const vCirc = Math.sqrt((gm * rSafe) / Math.pow(Math.max(0.2 * rs, rSafe - rs), 2));
  return {
    id,
    x: rSafe,
    y: 0,
    vx: 0,
    vy: vCirc * tangentialFactor,
    isPhoton: false,
    color,
    trail: [{ x: rSafe, y: 0 }],
    captured: false,
    escaped: false,
    age: 0,
  };
}

export function stepGeodesicParticle(
  p: GeodesicParticle,
  dt: number,
  rs: number,
  spin = 0.9,
  escapeRadius = 18
): GeodesicParticle {
  if (p.captured || p.escaped) return p;

  const subSteps = 4;
  const h = Math.min(0.05, Math.max(0.001, dt)) / subSteps;
  let { x, y, vx, vy } = p;
  let captured = false;
  let escaped = false;

  const accel = (px: number, py: number, pvx: number, pvy: number) => {
    const r2 = px * px + py * py;
    const r = Math.sqrt(r2);
    if (r <= rs * 1.01) return { ax: 0, ay: 0, hit: true };

    if (p.isPhoton) {
      const angMom = px * pvy - py * pvx;
      const factor = (-1.5 * rs * angMom * angMom) / Math.pow(Math.max(r, rs * 0.5), 5);
      const dragFactor = (spin * rs * rs) / Math.pow(Math.max(r, rs * 0.8), 3);
      return {
        ax: px * factor - (py / r) * dragFactor * 0.08,
        ay: py * factor + (px / r) * dragFactor * 0.08,
        hit: false,
      };
    } else {
      const gm = 0.5 * rs;
      const denom = Math.max(0.15 * rs, r - rs);
      const radialMag = gm / (denom * denom);
      const nx = px / r;
      const ny = py / r;
      const dragSpin = (0.12 * spin * rs * rs) / Math.pow(Math.max(r, rs * 0.9), 3);
      return {
        ax: -nx * radialMag - ny * dragSpin,
        ay: -ny * radialMag + nx * dragSpin,
        hit: false,
      };
    }
  };

  for (let s = 0; s < subSteps; s++) {
    const rNow = Math.hypot(x, y);
    if (rNow <= rs * 1.02) {
      captured = true;
      break;
    }
    if (rNow >= escapeRadius) {
      escaped = true;
      break;
    }

    const k1 = accel(x, y, vx, vy);
    if (k1.hit) {
      captured = true;
      break;
    }

    const mx = x + vx * h * 0.5;
    const my = y + vy * h * 0.5;
    const mvx = vx + k1.ax * h * 0.5;
    const mvy = vy + k1.ay * h * 0.5;
    const k2 = accel(mx, my, mvx, mvy);
    if (k2.hit) {
      captured = true;
      break;
    }

    x += mvx * h;
    y += mvy * h;
    vx += k2.ax * h;
    vy += k2.ay * h;

    if (p.isPhoton) {
      const spd = Math.hypot(vx, vy) || 1;
      vx /= spd;
      vy /= spd;
    }
  }

  const nextTrail = [...p.trail, { x, y }];
  if (nextTrail.length > 140) nextTrail.shift();

  return {
    ...p,
    x,
    y,
    vx,
    vy,
    trail: nextTrail,
    captured,
    escaped,
    age: p.age + dt,
  };
}

// ============================================================================
// Planetary Systems (Solar System, Earth-Moon, Binary Stars)
// ============================================================================

export interface OrbitalBody {
  id: number;
  name?: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  mass: number;
  radius: number;
  color: string;
  fixed?: boolean;
  ring?: boolean;
  trail: Array<{ x: number; y: number }>;
}

export function createSolarSystemBodies(preset: PlanetaryPresetId = 'solar'): OrbitalBody[] {
  const gConst = 1200;
  if (preset === 'earth_moon') {
    const earthMass = 28;
    const rMoon = 96;
    const vMoon = Math.sqrt((gConst * earthMass) / rMoon);
    return [
      { id: 0, name: 'Trái Đất', x: 0, y: 0, vx: 0, vy: 0, mass: earthMass, radius: 14, color: '#38bdf8', fixed: true, trail: [] },
      { id: 1, name: 'Mặt Trăng', x: rMoon, y: 0, vx: 0, vy: vMoon, mass: 0.4, radius: 5, color: '#e2e8f0', trail: [] },
      { id: 2, name: 'Vệ tinh LEO', x: 0, y: -44, vx: Math.sqrt((gConst * earthMass) / 44), vy: 0, mass: 0.01, radius: 3, color: '#fbbf24', trail: [] },
    ];
  }
  if (preset === 'binary') {
    const mStar = 22;
    const sep = 42;
    const vBin = Math.sqrt((gConst * mStar) / (4 * sep));
    const rPlanet = 148;
    const vPlanet = Math.sqrt((gConst * (2 * mStar)) / rPlanet);
    return [
      { id: 0, name: 'Sao A', x: -sep, y: 0, vx: 0, vy: -vBin, mass: mStar, radius: 11, color: '#fbbf24', trail: [] },
      { id: 1, name: 'Sao B', x: sep, y: 0, vx: 0, vy: vBin, mass: mStar, radius: 10, color: '#60a5fa', trail: [] },
      { id: 2, name: 'Hành tinh P1', x: 0, y: rPlanet, vx: -vPlanet, vy: 0, mass: 0.5, radius: 5, color: '#34d399', trail: [] },
    ];
  }
  // Full stylized Solar System (inner + gas giants)
  const sunMass = 42;
  const defs = [
    { name: 'Thủy', r: 34, radius: 3.2, color: '#cbd5e1', mass: 0.05, ang: 0.4 },
    { name: 'Kim', r: 52, radius: 4.4, color: '#fde68a', mass: 0.12, ang: 2.1 },
    { name: 'Trái Đất', r: 74, radius: 4.8, color: '#38bdf8', mass: 0.16, ang: 4.0 },
    { name: 'Hỏa', r: 96, radius: 4.0, color: '#f87171', mass: 0.08, ang: 5.2 },
    { name: 'Mộc', r: 128, radius: 8.5, color: '#fdba74', mass: 1.4, ang: 1.2 },
    { name: 'Thổ', r: 162, radius: 7.4, color: '#fef08a', mass: 0.9, ang: 3.3, ring: true },
  ];
  const bodies: OrbitalBody[] = [
    { id: 0, name: 'Mặt Trời', x: 0, y: 0, vx: 0, vy: 0, mass: sunMass, radius: 13, color: '#fbbf24', fixed: true, trail: [] },
  ];
  defs.forEach((d, i) => {
    const v = Math.sqrt((gConst * sunMass) / d.r);
    bodies.push({
      id: i + 1,
      name: d.name,
      x: Math.cos(d.ang) * d.r,
      y: Math.sin(d.ang) * d.r,
      vx: -Math.sin(d.ang) * v,
      vy: Math.cos(d.ang) * v,
      mass: d.mass,
      radius: d.radius,
      color: d.color,
      ring: d.ring,
      trail: [],
    });
  });
  return bodies;
}

export function stepOrbitalBodies(
  bodies: OrbitalBody[],
  dt: number,
  gConst = 1200,
  softening = 10
): OrbitalBody[] {
  const h = Math.min(0.025, Math.max(0.001, dt));
  const computeAcc = (arr: OrbitalBody[]) =>
    arr.map((bi, i) => {
      if (bi.fixed) return { ax: 0, ay: 0 };
      let ax = 0;
      let ay = 0;
      for (let j = 0; j < arr.length; j++) {
        if (i === j) continue;
        const bj = arr[j];
        const dx = bj.x - bi.x;
        const dy = bj.y - bi.y;
        const distSq = dx * dx + dy * dy + softening * softening;
        const dist = Math.sqrt(distSq);
        const f = (gConst * bj.mass) / (distSq * dist);
        ax += dx * f;
        ay += dy * f;
      }
      return { ax, ay };
    });

  const a0 = computeAcc(bodies);
  const halfPos = bodies.map((b, i) =>
    b.fixed
      ? b
      : {
          ...b,
          x: b.x + b.vx * h + 0.5 * a0[i].ax * h * h,
          y: b.y + b.vy * h + 0.5 * a0[i].ay * h * h,
        }
  );
  const a1 = computeAcc(halfPos);

  return halfPos.map((b, i) => {
    if (b.fixed) return b;
    const vx = b.vx + 0.5 * (a0[i].ax + a1[i].ax) * h;
    const vy = b.vy + 0.5 * (a0[i].ay + a1[i].ay) * h;
    const nextTrail = [...b.trail, { x: b.x, y: b.y }];
    if (nextTrail.length > 150) nextTrail.shift();
    return { ...b, vx, vy, trail: nextTrail };
  });
}

// ============================================================================
// Physics 10, 11, 12 & University Curriculum Solvers
// ============================================================================

export interface ProjectileState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  t: number;
  landed: boolean;
  trail: Array<{ x: number; y: number }>;
}

export function computeProjectileTheoreticalRange(v0: number, angleDeg: number, g: number): number {
  const rad = (angleDeg * Math.PI) / 180;
  return (v0 * v0 * Math.sin(2 * rad)) / Math.max(0.01, g);
}

export function computeProjectileMaxHeight(v0: number, angleDeg: number, g: number): number {
  const rad = (angleDeg * Math.PI) / 180;
  const vy0 = v0 * Math.sin(rad);
  return (vy0 * vy0) / (2 * Math.max(0.01, g));
}

export function stepProjectile(
  state: ProjectileState,
  params: { gravity: number; drag: number; restitution?: number },
  dt: number
): ProjectileState {
  if (state.landed) return state;
  const h = Math.min(0.04, Math.max(0.001, dt));
  const speed = Math.hypot(state.vx, state.vy);
  const ax = -params.drag * speed * state.vx;
  const ay = -params.gravity - params.drag * speed * state.vy;

  const nextVx = state.vx + ax * h;
  const nextVy = state.vy + ay * h;
  let nextX = state.x + 0.5 * (state.vx + nextVx) * h;
  let nextY = state.y + 0.5 * (state.vy + nextVy) * h;
  let outVx = nextVx;
  let outVy = nextVy;
  let landed = false;

  if (nextY <= 0 && state.t > 0.02) {
    nextY = 0;
    const e = params.restitution ?? 0;
    if (e > 0.05 && Math.abs(outVy) > 0.6) {
      outVy = -outVy * e;
      outVx *= 0.88;
    } else {
      outVx = 0;
      outVy = 0;
      landed = true;
    }
  }

  const trail = [...state.trail, { x: nextX, y: nextY }];
  if (trail.length > 260) trail.shift();

  return {
    x: nextX,
    y: nextY,
    vx: outVx,
    vy: outVy,
    t: state.t + h,
    landed,
    trail,
  };
}

export interface PendulumState {
  theta1: number;
  omega1: number;
  theta2: number;
  omega2: number;
  t: number;
  trail: Array<{ x: number; y: number }>;
}

export function computePendulumEnergy(
  state: PendulumState,
  params: { gravity: number; length: number; mass: number; doublePendulum?: boolean }
): number {
  const { gravity: g, length: L, mass: m, doublePendulum = false } = params;
  if (!doublePendulum) {
    const ke = 0.5 * m * L * L * state.omega1 * state.omega1;
    const pe = m * g * L * (1 - Math.cos(state.theta1));
    return ke + pe;
  }
  const m1 = m;
  const m2 = m;
  const L1 = L;
  const L2 = L * 0.85;
  const ke1 = 0.5 * m1 * L1 * L1 * state.omega1 * state.omega1;
  const v2Sq =
    L1 * L1 * state.omega1 * state.omega1 +
    L2 * L2 * state.omega2 * state.omega2 +
    2 * L1 * L2 * state.omega1 * state.omega2 * Math.cos(state.theta1 - state.theta2);
  const ke2 = 0.5 * m2 * v2Sq;
  const y1 = -L1 * Math.cos(state.theta1);
  const y2 = y1 - L2 * Math.cos(state.theta2);
  const minPotentialRef = -(m1 * g * L1 + m2 * g * (L1 + L2));
  const pe = m1 * g * y1 + m2 * g * y2 - minPotentialRef;
  return ke1 + ke2 + pe;
}

export function stepPendulum(
  state: PendulumState,
  params: { gravity: number; length: number; damping?: number; doublePendulum?: boolean },
  dt: number
): PendulumState {
  const h = Math.min(0.02, Math.max(0.001, dt));
  const g = params.gravity;
  const L1 = params.length;
  const L2 = params.length * 0.85;
  const damp = params.damping ?? 0;

  if (!params.doublePendulum) {
    const deriv = (th: number, om: number) => ({
      dTh: om,
      dOm: -(g / L1) * Math.sin(th) - damp * om,
    });
    const k1 = deriv(state.theta1, state.omega1);
    const k2 = deriv(state.theta1 + 0.5 * h * k1.dTh, state.omega1 + 0.5 * h * k1.dOm);
    const k3 = deriv(state.theta1 + 0.5 * h * k2.dTh, state.omega1 + 0.5 * h * k2.dOm);
    const k4 = deriv(state.theta1 + h * k3.dTh, state.omega1 + h * k3.dOm);

    const nextTh = state.theta1 + (h / 6) * (k1.dTh + 2 * k2.dTh + 2 * k3.dTh + k4.dTh);
    const nextOm = state.omega1 + (h / 6) * (k1.dOm + 2 * k2.dOm + 2 * k3.dOm + k4.dOm);
    const bobX = L1 * Math.sin(nextTh);
    const bobY = -L1 * Math.cos(nextTh);
    const trail = [...state.trail, { x: bobX, y: bobY }];
    if (trail.length > 160) trail.shift();
    return {
      ...state,
      theta1: nextTh,
      omega1: nextOm,
      t: state.t + h,
      trail,
    };
  }

  const derivDouble = (t1: number, w1: number, t2: number, w2: number) => {
    const delta = t1 - t2;
    const sinD = Math.sin(delta);
    const cosD = Math.cos(delta);
    const denom = 3 - Math.cos(2 * delta);

    const dw1 =
      (-3 * g * Math.sin(t1) -
        g * Math.sin(t1 - 2 * t2) -
        2 * sinD * (w2 * w2 * L2 + w1 * w1 * L1 * cosD)) /
        (L1 * denom) -
      damp * w1;

    const dw2 =
      (2 *
        sinD *
        (2 * w1 * w1 * L1 +
          2 * g * Math.cos(t1) +
          w2 * w2 * L2 * cosD)) /
        (L2 * denom) -
      damp * w2;

    return { dt1: w1, dw1, dt2: w2, dw2 };
  };

  const k1 = derivDouble(state.theta1, state.omega1, state.theta2, state.omega2);
  const k2 = derivDouble(
    state.theta1 + 0.5 * h * k1.dt1,
    state.omega1 + 0.5 * h * k1.dw1,
    state.theta2 + 0.5 * h * k1.dt2,
    state.omega2 + 0.5 * h * k1.dw2
  );
  const k3 = derivDouble(
    state.theta1 + 0.5 * h * k2.dt1,
    state.omega1 + 0.5 * h * k2.dw1,
    state.theta2 + 0.5 * h * k2.dt2,
    state.omega2 + 0.5 * h * k2.dw2
  );
  const k4 = derivDouble(
    state.theta1 + h * k3.dt1,
    state.omega1 + h * k3.dw1,
    state.theta2 + h * k3.dt2,
    state.omega2 + h * k3.dw2
  );

  const nextT1 = state.theta1 + (h / 6) * (k1.dt1 + 2 * k2.dt1 + 2 * k3.dt1 + k4.dt1);
  const nextW1 = state.omega1 + (h / 6) * (k1.dw1 + 2 * k2.dw1 + 2 * k3.dw1 + k4.dw1);
  const nextT2 = state.theta2 + (h / 6) * (k1.dt2 + 2 * k2.dt2 + 2 * k3.dt2 + k4.dt2);
  const nextW2 = state.omega2 + (h / 6) * (k1.dw2 + 2 * k2.dw2 + 2 * k3.dw2 + k4.dw2);

  const bx = L1 * Math.sin(nextT1) + L2 * Math.sin(nextT2);
  const by = -L1 * Math.cos(nextT1) - L2 * Math.cos(nextT2);
  const trail = [...state.trail, { x: bx, y: by }];
  if (trail.length > 220) trail.shift();

  return {
    theta1: nextT1,
    omega1: nextW1,
    theta2: nextT2,
    omega2: nextW2,
    t: state.t + h,
    trail,
  };
}

export interface SpringState {
  x: number;
  v: number;
  t: number;
  history: Array<{ t: number; x: number }>;
}

export function computeSpringEnergy(
  state: SpringState,
  params: { mass: number; stiffness: number }
): number {
  return 0.5 * params.stiffness * state.x * state.x + 0.5 * params.mass * state.v * state.v;
}

export function stepSpring(
  state: SpringState,
  params: { mass: number; stiffness: number; damping: number },
  dt: number
): SpringState {
  const h = Math.min(0.03, Math.max(0.001, dt));
  const { mass, stiffness, damping } = params;
  const deriv = (x: number, v: number) => ({
    dx: v,
    dv: (-stiffness * x - damping * v) / Math.max(0.05, mass),
  });
  const k1 = deriv(state.x, state.v);
  const k2 = deriv(state.x + 0.5 * h * k1.dx, state.v + 0.5 * h * k1.dv);
  const k3 = deriv(state.x + 0.5 * h * k2.dx, state.v + 0.5 * h * k2.dv);
  const k4 = deriv(state.x + h * k3.dx, state.v + h * k3.dv);

  const nextX = state.x + (h / 6) * (k1.dx + 2 * k2.dx + 2 * k3.dx + k4.dx);
  const nextV = state.v + (h / 6) * (k1.dv + 2 * k2.dv + 2 * k3.dv + k4.dv);
  const nextT = state.t + h;
  const history = [...state.history, { t: nextT, x: nextX }];
  if (history.length > 200) history.shift();

  return { x: nextX, v: nextV, t: nextT, history };
}

export interface CollisionBody {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  mass: number;
  color: string;
}

export function stepCollision(
  bodies: CollisionBody[],
  bounds: { width: number; height: number },
  restitution: number,
  dt: number
): CollisionBody[] {
  const h = Math.min(0.035, Math.max(0.001, dt));
  const e = Math.min(1, Math.max(0, restitution));
  const next = bodies.map((b) => ({
    ...b,
    x: b.x + b.vx * h,
    y: b.y + b.vy * h,
  }));

  for (let i = 0; i < next.length; i++) {
    const b = next[i];
    if (b.x - b.radius < 0) {
      b.x = b.radius;
      b.vx = Math.abs(b.vx) * e;
    } else if (b.x + b.radius > bounds.width) {
      b.x = bounds.width - b.radius;
      b.vx = -Math.abs(b.vx) * e;
    }
    if (b.y - b.radius < 0) {
      b.y = b.radius;
      b.vy = Math.abs(b.vy) * e;
    } else if (b.y + b.radius > bounds.height) {
      b.y = bounds.height - b.radius;
      b.vy = -Math.abs(b.vy) * e;
    }
  }

  for (let i = 0; i < next.length; i++) {
    for (let j = i + 1; j < next.length; j++) {
      const a = next[i];
      const b = next[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      const minDist = a.radius + b.radius;
      if (dist < minDist) {
        const nx = dist > 1e-6 ? dx / dist : 1;
        const ny = dist > 1e-6 ? dy / dist : 0;
        const overlap = minDist - dist;
        const totalMass = a.mass + b.mass;
        a.x -= nx * overlap * (b.mass / totalMass);
        a.y -= ny * overlap * (b.mass / totalMass);
        b.x += nx * overlap * (a.mass / totalMass);
        b.y += ny * overlap * (a.mass / totalMass);

        const rvx = b.vx - a.vx;
        const rvy = b.vy - a.vy;
        const velAlongNormal = rvx * nx + rvy * ny;
        if (velAlongNormal < 0) {
          const jImpulse = (-(1 + e) * velAlongNormal) / (1 / a.mass + 1 / b.mass);
          const ix = jImpulse * nx;
          const iy = jImpulse * ny;
          a.vx -= ix / a.mass;
          a.vy -= iy / a.mass;
          b.vx += ix / b.mass;
          b.vy += iy / b.mass;
        }
      }
    }
  }

  return next;
}

export function evaluateWaveField(
  x: number,
  t: number,
  params: { amplitude: number; frequency: number; wavelength?: number; twoSource?: boolean }
): number {
  const lambda = params.wavelength ?? 2.4;
  const k = (2 * Math.PI) / Math.max(0.2, lambda);
  const w = 2 * Math.PI * params.frequency;
  const y1 = params.amplitude * Math.sin(k * x - w * t);
  if (!params.twoSource) return y1;
  const y2 = params.amplitude * Math.sin(k * -x - w * t);
  return 0.5 * (y1 + y2);
}

// ============================================================================
// Physics 10: Ideal Gas Kinetic Theory (PV = nRT)
// ============================================================================

export interface GasParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export function createIdealGasParticles(
  count: number,
  temperatureK: number,
  bounds: { width: number; height: number }
): GasParticle[] {
  const speedBase = Math.sqrt(Math.max(50, temperatureK) / 300) * 140;
  return Array.from({ length: Math.max(8, count) }, (_, i) => {
    const ang = (i * 2.39996) % (Math.PI * 2);
    const spd = speedBase * (0.65 + (i % 5) * 0.18);
    return {
      id: i,
      x: 24 + ((i * 67) % Math.max(60, bounds.width - 48)),
      y: 24 + ((i * 43) % Math.max(60, bounds.height - 48)),
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      radius: i === 0 ? 9 : 4.2,
    };
  });
}

export function stepIdealGas(
  particles: GasParticle[],
  bounds: { minX: number; maxX: number; minY: number; maxY: number },
  temperatureK: number,
  dt: number
): { particles: GasParticle[]; pressureMetric: number; vRms: number } {
  const h = Math.min(0.03, Math.max(0.001, dt));
  const targetVrms = Math.sqrt(Math.max(50, temperatureK) / 300) * 150;
  let sumSq = 0;
  for (const p of particles) sumSq += p.vx * p.vx + p.vy * p.vy;
  const curRms = Math.sqrt(sumSq / Math.max(1, particles.length)) || 1;
  const thermostat = 1 + (targetVrms / curRms - 1) * 0.15;

  let wallImpulse = 0;
  const next = particles.map((p) => {
    let vx = p.vx * thermostat;
    let vy = p.vy * thermostat;
    let x = p.x + vx * h;
    let y = p.y + vy * h;
    if (x - p.radius < bounds.minX) {
      x = bounds.minX + p.radius;
      wallImpulse += 2 * Math.abs(vx);
      vx = Math.abs(vx);
    } else if (x + p.radius > bounds.maxX) {
      x = bounds.maxX - p.radius;
      wallImpulse += 2 * Math.abs(vx);
      vx = -Math.abs(vx);
    }
    if (y - p.radius < bounds.minY) {
      y = bounds.minY + p.radius;
      wallImpulse += 2 * Math.abs(vy);
      vy = Math.abs(vy);
    } else if (y + p.radius > bounds.maxY) {
      y = bounds.maxY - p.radius;
      wallImpulse += 2 * Math.abs(vy);
      vy = -Math.abs(vy);
    }
    return { ...p, x, y, vx, vy };
  });

  const area = Math.max(1, (bounds.maxX - bounds.minX) * (bounds.maxY - bounds.minY));
  const pressureMetric = (particles.length * temperatureK) / (area * 0.015) + wallImpulse * 0.002;
  return { particles: next, pressureMetric, vRms: curRms * thermostat };
}

// ============================================================================
// Physics 11: Electric Field & Lorentz Force F = q(E + v x B)
// ============================================================================

export interface ChargeSource {
  id: number;
  x: number;
  y: number;
  q: number; // +1 or -1
}

export interface TestChargeParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  q: number;
  trail: Array<{ x: number; y: number }>;
  alive: boolean;
}

export function computeElectricFieldAt(
  x: number,
  y: number,
  sources: ChargeSource[],
  kCoulomb = 320000
): { ex: number; ey: number } {
  let ex = 0;
  let ey = 0;
  for (const s of sources) {
    const dx = x - s.x;
    const dy = y - s.y;
    const r2 = dx * dx + dy * dy + 225;
    const r = Math.sqrt(r2);
    const mag = (kCoulomb * s.q) / r2;
    ex += (dx / r) * mag;
    ey += (dy / r) * mag;
  }
  return { ex, ey };
}

export function stepChargedParticle(
  p: TestChargeParticle,
  sources: ChargeSource[],
  bFieldZ: number,
  dt: number,
  bounds: { width: number; height: number }
): TestChargeParticle {
  if (!p.alive) return p;
  const h = Math.min(0.025, Math.max(0.001, dt));
  const { ex, ey } = computeElectricFieldAt(p.x, p.y, sources);
  // Lorentz force in 2D: F_B = q * (vy * Bz, -vx * Bz)
  const ax = p.q * (ex + p.vy * bFieldZ * 2.2);
  const ay = p.q * (ey - p.vx * bFieldZ * 2.2);
  const vx = p.vx + ax * h;
  const vy = p.vy + ay * h;
  const x = p.x + vx * h;
  const y = p.y + vy * h;
  const hitSource = sources.some((s) => Math.hypot(x - s.x, y - s.y) < 12);
  const out = x < -40 || x > bounds.width + 40 || y < -40 || y > bounds.height + 40;
  const trail = [...p.trail, { x, y }];
  if (trail.length > 160) trail.shift();
  return { ...p, x, y, vx, vy, trail, alive: !(hitSource || out) };
}

// ============================================================================
// Physics 12: Young's Double-Slit Interference & Wavelength Spectrum
// ============================================================================

export function evaluateDoubleSlitIntensity(
  yScreenMm: number,
  wavelengthNm: number,
  slitSepMm: number,
  screenDistM = 1.2
): number {
  const lambdaMm = wavelengthNm * 1e-6;
  const Lmm = screenDistM * 1000;
  const fringeWidthMm = Math.max(0.05, (lambdaMm * Lmm) / Math.max(0.1, slitSepMm));
  const phase = (Math.PI * yScreenMm) / fringeWidthMm;
  const cosTerm = Math.cos(phase);
  // Subtle single-slit diffraction envelope
  const env = Math.exp(-0.025 * yScreenMm * yScreenMm);
  return Math.max(0, Math.min(1, cosTerm * cosTerm * env));
}

export function wavelengthNmToRgb(nm: number): string {
  const w = Math.min(750, Math.max(380, nm));
  let r = 0;
  let g = 0;
  let b = 0;
  if (w < 440) {
    r = -(w - 440) / 60;
    b = 1;
  } else if (w < 490) {
    g = (w - 440) / 50;
    b = 1;
  } else if (w < 510) {
    g = 1;
    b = -(w - 510) / 20;
  } else if (w < 580) {
    r = (w - 510) / 70;
    g = 1;
  } else if (w < 645) {
    r = 1;
    g = -(w - 645) / 65;
  } else {
    r = 1;
  }
  return `rgb(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)})`;
}

// ============================================================================
// Physics 12: Radioactive Decay Law N(t) = N0 * 2^(-t / T1/2)
// ============================================================================

export interface NucleusAtom {
  id: number;
  decayed: boolean;
  decayTime: number | null;
}

export function createRadioactiveSample(count = 160): NucleusAtom[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    decayed: false,
    decayTime: null,
  }));
}

export function computeExpectedRemaining(n0: number, elapsedSec: number, halfLifeSec: number): number {
  return n0 * Math.pow(0.5, elapsedSec / Math.max(0.1, halfLifeSec));
}

export function stepRadioactiveDecay(
  atoms: NucleusAtom[],
  halfLifeSec: number,
  elapsedSec: number,
  dt: number
): NucleusAtom[] {
  const lambda = Math.LN2 / Math.max(0.1, halfLifeSec);
  const prob = 1 - Math.exp(-lambda * Math.max(0, dt));
  return atoms.map((a) => {
    if (a.decayed) return a;
    if (Math.random() < prob) {
      return { ...a, decayed: true, decayTime: elapsedSec };
    }
    return a;
  });
}

// ============================================================================
// Physics 10: Inclined Plane Sliding (+ Post-Ramp Free Fall / Floor Friction)
// ============================================================================

export type InclinePhase = 'on_slope' | 'free_fall' | 'on_floor' | 'stopped';

export interface InclineState {
  phase: InclinePhase;
  s: number; // position along slope (0 = top, slopeLength = bottom edge)
  vs: number; // speed along slope
  x: number; // world x (m), 0 = top of slope
  y: number; // world y (m), 0 = ground floor
  vx: number;
  vy: number;
  ax: number;
  ay: number;
  t: number;
  trail: Array<{ x: number; y: number }>;
}

export function createInclineState(params: {
  angleDeg: number;
  slopeLength: number;
  dropHeight: number;
  v0?: number;
}): InclineState {
  const rad = (Math.max(0, Math.min(85, params.angleDeg)) * Math.PI) / 180;
  const yTop = Math.max(0, params.dropHeight) + params.slopeLength * Math.sin(rad);
  const v0 = params.v0 ?? 0;
  return {
    phase: 'on_slope',
    s: 0,
    vs: v0,
    x: 0,
    y: yTop,
    vx: v0 * Math.cos(rad),
    vy: -v0 * Math.sin(rad),
    ax: 0,
    ay: 0,
    t: 0,
    trail: [{ x: 0, y: yTop }],
  };
}

export function stepIncline(
  state: InclineState,
  params: {
    angleDeg: number;
    gravity: number;
    frictionMu: number;
    slopeLength: number;
    dropHeight: number;
    restitution?: number;
    appliedForceN?: number;
    mass?: number;
  },
  dt: number
): InclineState {
  if (state.phase === 'stopped') return state;
  const h = Math.min(0.03, Math.max(0.001, dt));
  const rad = (Math.max(1, Math.min(85, params.angleDeg)) * Math.PI) / 180;
  const sinA = Math.sin(rad);
  const cosA = Math.cos(rad);
  const g = params.gravity;
  const mass = Math.max(0.2, params.mass ?? 2.0);
  const extAcc = (params.appliedForceN ?? 0) / mass;
  const mu = Math.max(0, params.frictionMu);
  const L = Math.max(1, params.slopeLength);
  const dropH = Math.max(0, params.dropHeight);
  const edgeX = L * cosA;
  const yTop = dropH + L * sinA;

  let phase: InclinePhase = state.phase;
  let { s, vs, x, y, vx, vy, ax, ay, t } = state;

  if (phase === 'on_slope') {
    const aNet = g * (sinA - mu * cosA) + extAcc;
    if (Math.abs(vs) < 1e-4 && aNet <= 0) {
      return {
        ...state,
        vs: 0,
        vx: 0,
        vy: 0,
        ax: 0,
        ay: 0,
        phase: 'stopped',
        t: t + h,
      };
    }

    const aSlope = vs >= 0 ? aNet : g * (sinA + mu * cosA) + extAcc;
    let nextVs = vs + aSlope * h;
    if (vs > 0 && nextVs <= 0 && g * sinA + extAcc <= mu * g * cosA) {
      nextVs = 0;
      return {
        ...state,
        vs: 0,
        vx: 0,
        vy: 0,
        ax: 0,
        ay: 0,
        phase: 'stopped',
        t: t + h,
      };
    }
    const nextS = Math.max(0, s + 0.5 * (vs + nextVs) * h);
    t += h;

    if (nextS < L) {
      s = nextS;
      vs = nextVs;
      x = s * cosA;
      y = yTop - s * sinA;
      vx = vs * cosA;
      vy = -vs * sinA;
      ax = aSlope * cosA;
      ay = -aSlope * sinA;
    } else {
      // Reached bottom edge of ramp
      s = L;
      vs = nextVs;
      x = edgeX;
      if (dropH > 0.02) {
        phase = 'free_fall';
        y = dropH;
        vx = vs * cosA;
        vy = -vs * sinA;
        ax = 0;
        ay = -g;
      } else {
        phase = 'on_floor';
        y = 0;
        vx = vs;
        vy = 0;
        ax = -mu * g;
        ay = 0;
      }
    }
  } else if (phase === 'free_fall') {
    const nextVy = vy - g * h;
    const nextVx = vx;
    const nextX = x + 0.5 * (vx + nextVx) * h;
    let nextY = y + 0.5 * (vy + nextVy) * h;
    t += h;
    x = nextX;
    vx = nextVx;
    vy = nextVy;
    ax = 0;
    ay = -g;

    if (nextY <= 0) {
      nextY = 0;
      const e = params.restitution ?? 0.45;
      if (e > 0.08 && Math.abs(vy) > 0.9) {
        vy = Math.abs(vy) * e;
        vx *= 0.9;
      } else {
        vy = 0;
        phase = Math.abs(vx) > 0.08 ? 'on_floor' : 'stopped';
      }
    }
    y = nextY;
  } else if (phase === 'on_floor') {
    const decel = mu > 0 ? mu * g : 0.15 * g;
    const dir = vx >= 0 ? 1 : -1;
    const nextVx = vx - dir * decel * h;
    t += h;
    if (nextVx * dir <= 0) {
      vx = 0;
      vy = 0;
      ax = 0;
      ay = 0;
      phase = 'stopped';
    } else {
      x += 0.5 * (vx + nextVx) * h;
      vx = nextVx;
      ax = -dir * decel;
      ay = 0;
    }
    y = 0;
  }

  const trail = [...state.trail, { x, y }];
  if (trail.length > 260) trail.shift();
  return { phase, s, vs, x, y, vx, vy, ax, ay, t, trail };
}

// ============================================================================
// Physics 10: Free Fall (Vacuum vs Air Drag Comparison)
// ============================================================================

export interface FreeFallState {
  yVac: number;
  vyVac: number;
  landedVac: boolean;
  yAir: number;
  vyAir: number;
  landedAir: boolean;
  t: number;
  history: Array<{ t: number; yVac: number; yAir: number }>;
}

export function createFreeFallState(h0: number, v0 = 0): FreeFallState {
  const safeH = Math.max(1, h0);
  return {
    yVac: safeH,
    vyVac: v0,
    landedVac: false,
    yAir: safeH,
    vyAir: v0,
    landedAir: false,
    t: 0,
    history: [{ t: 0, yVac: safeH, yAir: safeH }],
  };
}

export function stepFreeFall(
  state: FreeFallState,
  params: { gravity: number; drag: number; restitution?: number; appliedForceN?: number; mass?: number },
  dt: number
): FreeFallState {
  if (state.landedVac && state.landedAir) return state;
  const h = Math.min(0.03, Math.max(0.001, dt));
  const g = params.gravity;
  const mass = Math.max(0.2, params.mass ?? 2.0);
  const fDownAcc = (params.appliedForceN ?? 0) / mass; // positive force boosts downward fall acceleration!
  const dragCoeff = Math.max(0.002, params.drag * 0.45);
  const e = params.restitution ?? 0;

  let { yVac, vyVac, landedVac, yAir, vyAir, landedAir, t } = state;

  if (!landedVac) {
    const aVac = -g - fDownAcc;
    const nextVy = vyVac + aVac * h;
    let nextY = yVac + 0.5 * (vyVac + nextVy) * h;
    vyVac = nextVy;
    if (nextY <= 0) {
      nextY = 0;
      if (e > 0.08 && Math.abs(vyVac) > 0.8) {
        vyVac = Math.abs(vyVac) * e;
      } else {
        vyVac = 0;
        landedVac = true;
      }
    }
    yVac = nextY;
  }

  if (!landedAir) {
    const aAir = -g - fDownAcc - (dragCoeff * Math.abs(vyAir) * vyAir) / Math.max(0.5, mass * 0.5);
    const nextVyAir = vyAir + aAir * h;
    let nextYAir = yAir + 0.5 * (vyAir + nextVyAir) * h;
    vyAir = nextVyAir;
    if (nextYAir <= 0) {
      nextYAir = 0;
      if (e > 0.08 && Math.abs(vyAir) > 0.8) {
        vyAir = Math.abs(vyAir) * e;
      } else {
        vyAir = 0;
        landedAir = true;
      }
    }
    yAir = nextYAir;
  }

  t += h;
  const history = [...state.history, { t, yVac, yAir }];
  if (history.length > 220) history.shift();
  return { yVac, vyVac, landedVac, yAir, vyAir, landedAir, t, history };
}

// ============================================================================
// Physics 10: Pulley / Atwood Connected Masses (m1, m2)
// ============================================================================

export interface PulleyState {
  disp: number; // positive = m2 descends, m1 moves toward pulley
  v: number;
  a: number;
  tensionN: number;
  t: number;
  stopped: boolean;
}

export function computePulleyDynamics(params: {
  mode: PulleyMode;
  m1: number;
  m2: number;
  angleDeg: number;
  frictionMu: number;
  gravity: number;
  velocity?: number;
}): { a: number; tensionN: number } {
  const m1 = Math.max(0.1, params.m1);
  const m2 = Math.max(0.1, params.m2);
  const g = params.gravity;
  const mu = Math.max(0, params.frictionMu);
  const v = params.velocity ?? 0;

  if (params.mode === 'atwood') {
    const a = ((m2 - m1) * g) / (m1 + m2);
    const tensionN = (2 * m1 * m2 * g) / (m1 + m2);
    return { a, tensionN };
  }

  const alpha = params.mode === 'table' ? 0 : (Math.max(1, Math.min(80, params.angleDeg)) * Math.PI) / 180;
  const fDrive = m2 * g - m1 * g * Math.sin(alpha);
  const fFricMax = mu * m1 * g * Math.cos(alpha);

  if (Math.abs(v) < 1e-4 && Math.abs(fDrive) <= fFricMax) {
    return { a: 0, tensionN: m2 * g };
  }

  const dir = Math.abs(v) >= 1e-4 ? Math.sign(v) : Math.sign(fDrive);
  const a = (fDrive - dir * fFricMax) / (m1 + m2);
  const tensionN = Math.max(0, m2 * (g - a));
  return { a, tensionN };
}

export function stepPulley(
  state: PulleyState,
  params: {
    mode: PulleyMode;
    m1: number;
    m2: number;
    angleDeg: number;
    frictionMu: number;
    gravity: number;
    maxDisp?: number;
  },
  dt: number
): PulleyState {
  if (state.stopped) return state;
  const h = Math.min(0.03, Math.max(0.001, dt));
  const limit = params.maxDisp ?? 3.6;
  const { a, tensionN } = computePulleyDynamics({ ...params, velocity: state.v });

  if (a === 0 && Math.abs(state.v) < 1e-4) {
    return { ...state, a: 0, tensionN, t: state.t + h, stopped: true };
  }

  const nextV = state.v + a * h;
  const nextDisp = state.disp + 0.5 * (state.v + nextV) * h;

  if (Math.abs(nextDisp) >= limit) {
    return {
      disp: Math.sign(nextDisp) * limit,
      v: 0,
      a: 0,
      tensionN,
      t: state.t + h,
      stopped: true,
    };
  }

  return {
    disp: nextDisp,
    v: nextV,
    a,
    tensionN,
    t: state.t + h,
    stopped: false,
  };
}

// ============================================================================
// Magnetic Field (Bar Magnet, Solenoid & Earth Magnetosphere)
// ============================================================================

export function computeMagneticDipoleField(
  x: number,
  y: number,
  cx: number,
  cy: number,
  angleRad = 0,
  strength = 1.0,
  poleHalfSep = 48
): { bx: number; by: number } {
  const dx = x - cx;
  const dy = y - cy;
  const cosA = Math.cos(angleRad);
  const sinA = Math.sin(angleRad);
  // N pole at (+poleHalfSep, 0) in magnet frame, S pole at (-poleHalfSep, 0)
  const nx = poleHalfSep * cosA;
  const ny = poleHalfSep * sinA;
  const rxN = dx - nx;
  const ryN = dy - ny;
  const rxS = dx + nx;
  const ryS = dy + ny;

  const soft2 = 160;
  const rN2 = rxN * rxN + ryN * ryN + soft2;
  const rS2 = rxS * rxS + ryS * ryS + soft2;
  const rN = Math.sqrt(rN2);
  const rS = Math.sqrt(rS2);

  const scale = strength * 12000;
  const bx = scale * (rxN / (rN2 * rN) - rxS / (rS2 * rS));
  const by = scale * (ryN / (rN2 * rN) - ryS / (rS2 * rS));
  return { bx, by };
}

export function computePlanetaryMagnetosphereField(
  x: number,
  y: number,
  cx: number,
  cy: number,
  tiltRad = -0.2,
  strength = 1.0,
  solarWindCompression = 0.28
): { bx: number; by: number } {
  // Geographic/geomagnetic dipole oriented vertically along tilted axis
  // Magnetic South pole near geographic North (so external field lines enter top, exit bottom)
  const cosT = Math.cos(tiltRad);
  const sinT = Math.sin(tiltRad);
  const lx = x - cx;
  const ly = y - cy;
  const rx = lx * cosT + ly * sinT;
  const ry = -lx * sinT + ly * cosT;

  const r2 = rx * rx + ry * ry + 260;
  const r = Math.sqrt(r2);
  const ux = rx / r;
  const uy = ry / r;
  // Dipole moment pointing downward (+y in screen coords -> field lines leave bottom S and enter top N)
  const mDotR = uy;
  const mScale = (strength * 1.4e6) / (r2 * r);
  let bxLocal = mScale * (3 * ux * mDotR);
  let byLocal = mScale * (3 * uy * mDotR - 1);

  // Dayside (left, lx < 0) solar wind compression + nightside (right, lx > 0) magnetotail stretch
  const tailStretch = lx > 0 ? 1 + solarWindCompression * Math.min(2.0, lx / 120) : 1 - 0.15 * solarWindCompression;
  bxLocal *= tailStretch;

  const bx = bxLocal * cosT - byLocal * sinT;
  const by = bxLocal * sinT + byLocal * cosT;
  return { bx, by };
}

export function traceMagneticFieldLine(
  startX: number,
  startY: number,
  fieldFn: (x: number, y: number) => { bx: number; by: number },
  stepSize = 5.5,
  maxSteps = 130,
  stopDist = 14,
  stopCenter?: { x: number; y: number }
): Array<{ x: number; y: number }> {
  const pts: Array<{ x: number; y: number }> = [{ x: startX, y: startY }];
  let x = startX;
  let y = startY;

  for (let i = 0; i < maxSteps; i++) {
    const k1 = fieldFn(x, y);
    const m1 = Math.hypot(k1.bx, k1.by);
    if (m1 < 1e-6) break;
    const vx1 = k1.bx / m1;
    const vy1 = k1.by / m1;

    const mx = x + vx1 * stepSize * 0.5;
    const my = y + vy1 * stepSize * 0.5;
    const k2 = fieldFn(mx, my);
    const m2 = Math.hypot(k2.bx, k2.by);
    if (m2 < 1e-6) break;
    const vx2 = k2.bx / m2;
    const vy2 = k2.by / m2;

    x += vx2 * stepSize;
    y += vy2 * stepSize;
    pts.push({ x, y });

    if (stopCenter && i > 6 && Math.hypot(x - stopCenter.x, y - stopCenter.y) < stopDist) {
      break;
    }
    if (Math.hypot(x - startX, y - startY) > 650) break;
  }
  return pts;
}

// ============================================================================
// Electromagnetic Induction: Faraday Law & Eddy-Current Magnetic Braking
// ============================================================================

export interface MagneticBrakeState {
  yFree: number;
  vyFree: number;
  landedFree: boolean;
  yBrake: number;
  vyBrake: number;
  landedBrake: boolean;
  eddyForceN: number;
  t: number;
  history: Array<{ t: number; vFree: number; vBrake: number }>;
}

export function createMagneticBrakeState(heightM = 10): MagneticBrakeState {
  const h = Math.max(2, heightM);
  return {
    yFree: h,
    vyFree: 0,
    landedFree: false,
    yBrake: h,
    vyBrake: 0,
    landedBrake: false,
    eddyForceN: 0,
    t: 0,
    history: [{ t: 0, vFree: 0, vBrake: 0 }],
  };
}

export function stepMagneticBrake(
  state: MagneticBrakeState,
  params: { gravity: number; magneticB: number; mass: number; fieldZoneMinY?: number; fieldZoneMaxY?: number },
  dt: number
): MagneticBrakeState {
  if (state.landedFree && state.landedBrake) return state;
  const h = Math.min(0.025, Math.max(0.001, dt));
  const g = params.gravity;
  const m = Math.max(0.2, params.mass);
  const bAbs = Math.abs(params.magneticB);
  const zMin = params.fieldZoneMinY ?? 1.5;
  const zMax = params.fieldZoneMaxY ?? 7.8;

  let { yFree, vyFree, landedFree, yBrake, vyBrake, landedBrake, eddyForceN, t } = state;

  if (!landedFree) {
    const nextVy = vyFree - g * h;
    let nextY = yFree + 0.5 * (vyFree + nextVy) * h;
    vyFree = nextVy;
    if (nextY <= 0) {
      nextY = 0;
      vyFree = 0;
      landedFree = true;
    }
    yFree = nextY;
  }

  if (!landedBrake) {
    const inField = yBrake >= zMin && yBrake <= zMax;
    const kEddy = inField ? 9.5 * bAbs * bAbs : 0;
    // F_eddy opposes velocity: a = -g - (kEddy / m) * v (since v < 0, braking acts upward)
    const aBrake = -g - (kEddy / m) * vyBrake;
    eddyForceN = inField ? -kEddy * vyBrake : 0;
    const nextVyB = vyBrake + aBrake * h;
    let nextYB = yBrake + 0.5 * (vyBrake + nextVyB) * h;
    vyBrake = nextVyB;
    if (nextYB <= 0) {
      nextYB = 0;
      vyBrake = 0;
      eddyForceN = 0;
      landedBrake = true;
    }
    yBrake = nextYB;
  } else {
    eddyForceN = 0;
  }

  t += h;
  const history = [...state.history, { t, vFree: Math.abs(vyFree), vBrake: Math.abs(vyBrake) }];
  if (history.length > 200) history.shift();
  return { yFree, vyFree, landedFree, yBrake, vyBrake, landedBrake, eddyForceN, t, history };
}

export function computeFaradayInducedEmf(
  turnsN: number,
  bTesla: number,
  velocityMag: number,
  magnetXRel: number,
  coilWidth = 60
): { fluxWb: number; emfVolts: number } {
  const sigma = Math.max(12, coilWidth * 0.65);
  const profile = Math.exp(-(magnetXRel * magnetXRel) / (2 * sigma * sigma));
  const dProfileDx = (-magnetXRel / (sigma * sigma)) * profile;
  const fluxWb = turnsN * bTesla * 0.04 * profile;
  const emfVolts = -turnsN * bTesla * 0.04 * dProfileDx * velocityMag * 4.5;
  return { fluxWb, emfVolts };
}

// ============================================================================
// Nuclear Physics: U-235 Fission Chain Reaction & D-T Thermonuclear Fusion
// ============================================================================

export interface FissionNucleus {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  state: 'u235' | 'split';
  generation: number;
  protons: number;
  neutrons: number;
  radius: number;
  cooldown: number;
  frag1Vx: number;
  frag1Vy: number;
  frag2Vx: number;
  frag2Vy: number;
  fragOffset: number;
}

export interface FissionNeutron {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  alive: boolean;
}

export interface FissionFlash {
  x: number;
  y: number;
  age: number;
  label: string;
}

export interface FissionState {
  nuclei: FissionNucleus[];
  neutrons: FissionNeutron[];
  flashes: FissionFlash[];
  fissionCount: number;
  initialCount: number;
  energyMeV: number;
  nextId: number;
}

export function createFissionState(cols = 12, rows = 6, width = 560, height = 300): FissionState {
  const nuclei: FissionNucleus[] = [];
  const startX = 120;
  const spanX = Math.max(130, width * 0.52);
  const startY = 35;
  const spanY = Math.max(85, height * 0.55);
  let id = 1;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      nuclei.push({
        id: id++,
        x: startX + (c + 0.5) * (spanX / cols),
        y: startY + (r + 0.5) * (spanY / rows),
        vx: 0,
        vy: 0,
        state: 'u235',
        generation: 0,
        protons: 92,
        neutrons: 143,
        radius: 10.5,
        cooldown: 0,
        frag1Vx: 0,
        frag1Vy: 0,
        frag2Vx: 0,
        frag2Vy: 0,
        fragOffset: 0,
      });
    }
  }

  return {
    nuclei,
    neutrons: [
      { id: id++, x: 24, y: height * 0.44, vx: 165, vy: 6, alive: true },
      { id: id++, x: 24, y: height * 0.58, vx: 160, vy: -8, alive: true },
    ],
    flashes: [],
    fissionCount: 0,
    initialCount: nuclei.length,
    energyMeV: 0,
    nextId: id + 1,
  };
}

export function injectThermalNeutron(state: FissionState, x = 24, y = 150): FissionState {
  return {
    ...state,
    neutrons: [
      ...state.neutrons,
      { id: state.nextId, x, y, vx: 168, vy: (Math.random() - 0.5) * 38, alive: true },
    ],
    nextId: state.nextId + 1,
  };
}

export function stepNuclearFission(
  state: FissionState,
  params: { controlRods: number; width: number; height: number; deterministicSplitCount?: number },
  dt: number
): FissionState {
  const h = Math.min(0.035, Math.max(0.001, dt));
  const rodCoverage = Math.min(1, Math.max(0, params.controlRods));
  const rodBottomY = 20 + rodCoverage * (params.height - 40);
  const rodXs = [0.34, 0.56, 0.78].map((f) => 95 + f * (params.width - 150));

  let nextId = state.nextId;
  let fissionCount = state.fissionCount;
  let energyMeV = state.energyMeV;

  // Drift separated daughter fragments gently inside the chamber and cool down split grace timer
  const minX = 24;
  const maxX = Math.max(60, params.width - 24);
  const minY = 24;
  const maxY = Math.max(60, params.height - 24);
  const nuclei: FissionNucleus[] = [];
  for (let i = 0; i < state.nuclei.length; i++) {
    const src = state.nuclei[i];
    let vx = (src.vx ?? 0) * 0.988;
    let vy = (src.vy ?? 0) * 0.988;
    let x = src.x + vx * h;
    let y = src.y + vy * h;
    if (x < minX) {
      x = minX;
      vx = Math.abs(vx);
    } else if (x > maxX) {
      x = maxX;
      vx = -Math.abs(vx);
    }
    if (y < minY) {
      y = minY;
      vy = Math.abs(vy);
    } else if (y > maxY) {
      y = maxY;
      vy = -Math.abs(vy);
    }
    nuclei.push({
      ...src,
      x,
      y,
      vx,
      vy,
      generation: src.generation ?? (src.state === 'split' ? 1 : 0),
      protons: src.protons ?? 92,
      neutrons: src.neutrons ?? 143,
      radius: src.radius ?? 10.5,
      cooldown: Math.max(0, (src.cooldown ?? 0) - h),
    });
  }

  const spawnedNeutrons: FissionNeutron[] = [];
  const addedDaughters: FissionNucleus[] = [];
  const consumedIndices = new Set<number>();
  const flashes: FissionFlash[] = [];
  for (let i = 0; i < state.flashes.length; i++) {
    const fl = state.flashes[i];
    const age = fl.age + h;
    if (age < 0.7) flashes.push({ ...fl, age });
  }

  const maxNucleiPool = 148;
  const neutrons: FissionNeutron[] = [];

  for (let ni = 0; ni < state.neutrons.length; ni++) {
    const n = state.neutrons[ni];
    if (!n.alive) continue;
    const nx = n.x + n.vx * h;
    const ny = n.y + n.vy * h;

    if (nx < -20 || nx > params.width + 20 || ny < -20 || ny > params.height + 20) {
      continue;
    }

    // Control rods absorb neutrons passing through their lowered columns
    if (rodCoverage > 0.02 && ny <= rodBottomY) {
      let absorbed = false;
      for (let ri = 0; ri < rodXs.length; ri++) {
        if (Math.abs(nx - rodXs[ri]) < 6) {
          absorbed = true;
          break;
        }
      }
      if (absorbed) continue;
    }

    // Check collision with any splittable nucleus (original U-235 AND separated fragments gen < 3!)
    let hit = false;
    for (let i = 0; i < nuclei.length; i++) {
      if (consumedIndices.has(i)) continue;
      const nuc = nuclei[i];
      if (nuc.cooldown > 0 || nuc.generation >= 3) continue;
      const hitR = nuc.radius + 3.6;
      const dx = nx - nuc.x;
      const dy = ny - nuc.y;
      if (dx * dx + dy * dy < hitR * hitR) {
        consumedIndices.add(i);
        hit = true;
        const ang = Math.atan2(n.vy, n.vx) + 0.62;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const genNext = nuc.generation + 1;
        const energyGain = nuc.generation === 0 ? 200 : nuc.generation === 1 ? 85 : 35;

        fissionCount += 1;
        energyMeV += energyGain;
        if (flashes.length < 24) {
          flashes.push({ x: nuc.x, y: nuc.y, age: 0, label: `+${energyGain} MeV` });
        }

        // Split into 2 independent daughter nuclei that can split in half again when hit!
        if (nuclei.length - consumedIndices.size + addedDaughters.length < maxNucleiPool) {
          const offset = Math.max(4, nuc.radius * 0.55);
          const sepSpeed = nuc.generation === 0 ? 44 : 36;
          addedDaughters.push(
            {
              id: nextId++,
              x: nuc.x + cosA * offset,
              y: nuc.y + sinA * offset,
              vx: cosA * sepSpeed + nuc.vx * 0.35,
              vy: sinA * sepSpeed + nuc.vy * 0.35,
              state: 'split',
              generation: genNext,
              protons: Math.max(4, Math.round(nuc.protons * 0.56)),
              neutrons: Math.max(4, Math.round(nuc.neutrons * 0.56)),
              radius: Math.max(4.6, nuc.radius * 0.74),
              cooldown: 0.16,
              frag1Vx: 0,
              frag1Vy: 0,
              frag2Vx: 0,
              frag2Vy: 0,
              fragOffset: 0,
            },
            {
              id: nextId++,
              x: nuc.x - cosA * offset,
              y: nuc.y - sinA * offset,
              vx: -cosA * sepSpeed + nuc.vx * 0.35,
              vy: -sinA * sepSpeed + nuc.vy * 0.35,
              state: 'split',
              generation: genNext,
              protons: Math.max(4, Math.round(nuc.protons * 0.44)),
              neutrons: Math.max(4, Math.round(nuc.neutrons * 0.44)),
              radius: Math.max(4.2, nuc.radius * 0.68),
              cooldown: 0.16,
              frag1Vx: 0,
              frag1Vy: 0,
              frag2Vx: 0,
              frag2Vy: 0,
              fragOffset: 0,
            }
          );
        }

        const emitCount =
          params.deterministicSplitCount ??
          (nuc.generation === 0 ? (Math.random() < 0.5 ? 3 : 2) : nuc.generation === 1 ? 2 : 1);
        for (let k = 0; k < emitCount; k++) {
          const eAng = (k - (emitCount - 1) * 0.5) * 0.78 + (Math.random() - 0.5) * 0.55;
          const spd = 145 + Math.random() * 45;
          spawnedNeutrons.push({
            id: nextId++,
            x: nuc.x + Math.cos(eAng) * (nuc.radius + 4),
            y: nuc.y + Math.sin(eAng) * (nuc.radius + 4),
            vx: Math.cos(eAng) * spd,
            vy: Math.sin(eAng) * spd,
            alive: true,
          });
        }
        break;
      }
    }

    if (!hit) {
      neutrons.push({ ...n, x: nx, y: ny });
    }
  }

  const nextNuclei = nuclei.filter((_, idx) => !consumedIndices.has(idx));
  for (let i = 0; i < addedDaughters.length; i++) {
    nextNuclei.push(addedDaughters[i]);
  }
  const combinedNeutrons = [...neutrons, ...spawnedNeutrons].slice(-68);

  return {
    nuclei: nextNuclei,
    neutrons: combinedNeutrons,
    flashes,
    fissionCount,
    initialCount: state.initialCount ?? state.nuclei.length,
    energyMeV,
    nextId,
  };
}

export interface FusionIon {
  id: number;
  kind: 'D' | 'T' | 'He4';
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export interface FusionFlash {
  x: number;
  y: number;
  age: number;
}

export interface FusionState {
  ions: FusionIon[];
  flashes: FusionFlash[];
  fusionCount: number;
  energyMeV: number;
  tunnelProb: number;
}

export function computeFusionTunnelingProbability(plasmaTempMK: number): number {
  const tSafe = Math.max(10, plasmaTempMK);
  // Gamow-like exponential rise around 100-180 MK
  return Math.min(0.95, Math.max(0.01, Math.exp(-185 / tSafe)));
}

export function createFusionState(count = 32, plasmaTempMK = 150, width = 560, height = 300): FusionState {
  const speedScale = Math.sqrt(Math.max(20, plasmaTempMK) / 100) * 125;
  const ions: FusionIon[] = Array.from({ length: count }, (_, i) => {
    const ang = (i * 2.39996) % (Math.PI * 2);
    return {
      id: i + 1,
      kind: i % 2 === 0 ? 'D' : 'T',
      x: 44 + ((i * 73) % Math.max(80, width - 88)),
      y: 44 + ((i * 53) % Math.max(80, height - 88)),
      vx: Math.cos(ang) * speedScale * (0.75 + (i % 4) * 0.15),
      vy: Math.sin(ang) * speedScale * (0.75 + (i % 4) * 0.15),
    };
  });
  return {
    ions,
    flashes: [],
    fusionCount: 0,
    energyMeV: 0,
    tunnelProb: computeFusionTunnelingProbability(plasmaTempMK),
  };
}

export function stepNuclearFusion(
  state: FusionState,
  params: { plasmaTempMK: number; width: number; height: number; forceFuseNear?: boolean },
  dt: number
): FusionState {
  const h = Math.min(0.03, Math.max(0.001, dt));
  const tunnelProb = computeFusionTunnelingProbability(params.plasmaTempMK);
  const targetSpeed = Math.sqrt(Math.max(20, params.plasmaTempMK) / 100) * 135;

  let curSq = 0;
  for (const ion of state.ions) curSq += ion.vx * ion.vx + ion.vy * ion.vy;
  const curRms = Math.sqrt(curSq / Math.max(1, state.ions.length)) || 1;
  const scale = 1 + (targetSpeed / curRms - 1) * 0.18;

  const padX = 28;
  const padY = 26;
  const ions = state.ions.map((ion) => {
    let vx = ion.vx * scale;
    let vy = ion.vy * scale;
    let x = ion.x + vx * h;
    let y = ion.y + vy * h;
    if (x < padX) {
      x = padX;
      vx = Math.abs(vx);
    } else if (x > params.width - padX) {
      x = params.width - padX;
      vx = -Math.abs(vx);
    }
    if (y < padY) {
      y = padY;
      vy = Math.abs(vy);
    } else if (y > params.height - padY) {
      y = params.height - padY;
      vy = -Math.abs(vy);
    }
    return { ...ion, x, y, vx, vy };
  });

  let fusionCount = state.fusionCount;
  let energyMeV = state.energyMeV;
  const flashes = state.flashes
    .map((f) => ({ ...f, age: f.age + h }))
    .filter((f) => f.age < 0.85);

  for (let i = 0; i < ions.length; i++) {
    const a = ions[i];
    if (a.kind !== 'D') continue;
    for (let j = i + 1; j < ions.length; j++) {
      const b = ions[j];
      if (b.kind !== 'T') continue;
      if (Math.hypot(a.x - b.x, a.y - b.y) < 16) {
        if (params.forceFuseNear || Math.random() < tunnelProb * 0.65) {
          fusionCount += 1;
          energyMeV += 17.6;
          flashes.push({ x: (a.x + b.x) * 0.5, y: (a.y + b.y) * 0.5, age: 0 });
          // Respawn D and T inside magnetic confinement so reaction can continue visibly
          a.x = padX + 20 + Math.random() * Math.max(40, params.width - 2 * padX - 40);
          a.y = padY + 20 + Math.random() * Math.max(40, params.height - 2 * padY - 40);
          b.x = padX + 20 + Math.random() * Math.max(40, params.width - 2 * padX - 40);
          b.y = padY + 20 + Math.random() * Math.max(40, params.height - 2 * padY - 40);
          break;
        }
      }
    }
  }

  return { ions, flashes, fusionCount, energyMeV, tunnelProb };
}

// ============================================================================
// Quantum Mechanics: Barrier Tunneling & Bohr Atomic Spectrum
// ============================================================================

export function computeQuantumTunnelingTransmission(
  energyEv: number,
  barrierEv: number,
  barrierWidthNm: number
): number {
  const e = Math.max(0.2, energyEv);
  const v0 = Math.max(0.2, barrierEv);
  const a = Math.max(0.05, barrierWidthNm);
  // Dimensionless decay scale calibrated for eV & nm electrons (sqrt(2m_e / hbar^2) ≈ 5.12 nm^-1 eV^-1/2)
  const kScale = 3.2;

  if (e < v0) {
    const kappa = kScale * Math.sqrt(v0 - e);
    const sinhTerm = Math.sinh(kappa * a);
    const denom = 1 + (v0 * v0 * sinhTerm * sinhTerm) / (4 * e * (v0 - e));
    return Math.min(1, Math.max(0, 1 / denom));
  }
  const k2 = kScale * Math.sqrt(Math.max(0.01, e - v0));
  const sinTerm = Math.sin(k2 * a);
  const denom = 1 + (v0 * v0 * sinTerm * sinTerm) / (4 * e * (e - v0 + 1e-4));
  return Math.min(1, Math.max(0, 1 / denom));
}

export function evaluateQuantumWavepacket(
  xNorm: number, // [0, 1] across chamber
  t: number,
  energyEv: number,
  barrierEv: number,
  barrierWidthNm: number
): { psiReal: number; probDensity: number; transmission: number } {
  const T = computeQuantumTunnelingTransmission(energyEv, barrierEv, barrierWidthNm);
  const R = Math.max(0, 1 - T);
  const barrierCenter = 0.52;
  const barrierHalf = Math.min(0.14, barrierWidthNm * 0.1);
  const bLeft = barrierCenter - barrierHalf;
  const bRight = barrierCenter + barrierHalf;

  const kWave = 24 + energyEv * 4.2;
  const speed = 0.22 + energyEv * 0.025;
  const cycleT = t % 4.5;
  const xInc = 0.14 + cycleT * speed;
  const xRef = 2 * bLeft - xInc;
  const sigma = 0.065;

  let amp = 0;
  let phase = 0;

  if (xNorm < bLeft) {
    const envInc = Math.exp(-Math.pow((xNorm - xInc) / sigma, 2));
    const envRef = Math.sqrt(R) * Math.exp(-Math.pow((xNorm - xRef) / sigma, 2));
    const psiInc = envInc * Math.cos(kWave * (xNorm - xInc));
    const psiRef = envRef * Math.cos(-kWave * (xNorm - xRef));
    amp = Math.min(1.2, Math.hypot(envInc, envRef));
    phase = psiInc + psiRef;
  } else if (xNorm <= bRight) {
    const envAtWall =
      Math.exp(-Math.pow((bLeft - xInc) / sigma, 2)) + Math.sqrt(T) * 0.45;
    const decay = Math.exp(-((xNorm - bLeft) / Math.max(0.02, bRight - bLeft)) * (energyEv < barrierEv ? 1.8 : 0.2));
    amp = envAtWall * decay;
    phase = amp * Math.cos(kWave * 0.5 * xNorm - t * 6);
  } else {
    const envTrans = Math.sqrt(T) * Math.exp(-Math.pow((xNorm - xInc) / sigma, 2));
    amp = envTrans;
    phase = envTrans * Math.cos(kWave * (xNorm - xInc));
  }

  return {
    psiReal: phase,
    probDensity: Math.min(1, amp * amp),
    transmission: T,
  };
}

export function computeBohrLevelEnergyEv(n: number): number {
  const level = Math.max(1, Math.round(n));
  return -13.6 / (level * level);
}

export function computeBohrOrbitRadiusScale(n: number): number {
  const level = Math.max(1, Math.round(n));
  return level * level;
}

export function computeBohrTransitionPhoton(
  nFrom: number,
  nTo: number
): { deltaEv: number; wavelengthNm: number; seriesName: string; emission: boolean } {
  const eFrom = computeBohrLevelEnergyEv(nFrom);
  const eTo = computeBohrLevelEnergyEv(nTo);
  const deltaEv = Math.abs(eFrom - eTo);
  const hcEvNm = 1239.84;
  const wavelengthNm = deltaEv > 1e-4 ? hcEvNm / deltaEv : 1200;
  const nLow = Math.min(Math.round(nFrom), Math.round(nTo));
  const seriesName =
    nLow === 1
      ? 'Lyman (UV)'
      : nLow === 2
        ? 'Balmer (Khả kiến)'
        : nLow === 3
          ? 'Paschen (IR)'
          : 'Brackett (IR)';
  return {
    deltaEv,
    wavelengthNm,
    seriesName,
    emission: nFrom > nTo,
  };
}

// ============================================================================
// Special Relativity: Time Dilation & Length Contraction
// ============================================================================

export function computeLorentzGamma(beta: number): number {
  const b = Math.min(0.995, Math.max(0, Math.abs(beta)));
  return 1 / Math.sqrt(1 - b * b);
}

export function computeRelativisticSlowdown(
  labElapsedSec: number,
  beta: number
): { gamma: number; properTimeSec: number; contractedLengthRatio: number } {
  const gamma = computeLorentzGamma(beta);
  return {
    gamma,
    properTimeSec: labElapsedSec / gamma,
    contractedLengthRatio: 1 / gamma,
  };
}

// ============================================================================
// Uranium-235 Atomic Structure & Newton's 3 Laws Dynamics Solver
// ============================================================================

export const URANIUM_235_CONFIG = {
  symbol: '²³⁵₉₂U',
  atomicNumber: 92,
  massNumber: 235,
  protons: 92,
  neutrons: 143,
  electrons: 92,
  shells: [2, 8, 18, 32, 21, 9, 2] as const,
  shellLabels: ['K', 'L', 'M', 'N', 'O', 'P', 'Q'] as const,
};

export interface NucleonRenderPoint {
  x: number;
  y: number;
  z: number;
  isProton: boolean;
}

export function generateNucleonClusterPositions(
  protons: number,
  neutrons: number,
  clusterRadius: number
): NucleonRenderPoint[] {
  const total = Math.max(2, protons + neutrons);
  // Sample visible nucleons evenly so 235-nucleon clusters stay crisp and smooth at any zoom
  const sampleCount = Math.min(total, 84);
  const protonRatio = protons / total;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const points: NucleonRenderPoint[] = [];

  for (let i = 0; i < sampleCount; i++) {
    const u = (i + 0.5) / sampleCount;
    const rShell = clusterRadius * Math.cbrt(u) * 0.92;
    const zNorm = 1 - 2 * ((i * 0.6180339887) % 1);
    const radial = Math.sqrt(Math.max(0, 1 - zNorm * zNorm));
    const theta = i * goldenAngle;
    const isProton = ((i * 7 + 3) % 100) / 100 < protonRatio;
    points.push({
      x: rShell * radial * Math.cos(theta),
      y: rShell * radial * Math.sin(theta),
      z: rShell * zNorm,
      isProton,
    });
  }
  return points.sort((a, b) => a.z - b.z);
}

export interface NewtonLawsState {
  law: NewtonLawMode;
  x: number;
  vx: number;
  ax: number;
  fNetN: number;
  fFrictionN: number;
  // Law 3 dual carts (equal & opposite action-reaction F12 = -F21)
  x1: number;
  v1: number;
  a1: number;
  x2: number;
  v2: number;
  a2: number;
  actionForceN: number;
  t: number;
  history: Array<{ t: number; v: number; a: number }>;
}

export function createNewtonLawsState(law: NewtonLawMode = 2, v0 = 4): NewtonLawsState {
  return {
    law,
    x: law === 1 ? -11 : -10,
    vx: law === 1 ? Math.max(1.5, Math.abs(v0) || 4.5) : 0,
    ax: 0,
    fNetN: 0,
    fFrictionN: 0,
    x1: -2.6,
    v1: 0,
    a1: 0,
    x2: 2.6,
    v2: 0,
    a2: 0,
    actionForceN: 0,
    t: 0,
    history: [{ t: 0, v: law === 1 ? Math.max(1.5, Math.abs(v0) || 4.5) : 0, a: 0 }],
  };
}

export function stepNewtonLaws(
  state: NewtonLawsState,
  params: {
    law: NewtonLawMode;
    mass: number;
    mass2: number;
    appliedForceN: number;
    frictionMu: number;
    gravity: number;
  },
  dt: number
): NewtonLawsState {
  const h = Math.min(0.03, Math.max(0.001, dt));
  const m1 = Math.max(0.2, params.mass);
  const m2 = Math.max(0.2, params.mass2);
  const mu = Math.max(0, params.frictionMu);
  const g = Math.max(1, params.gravity);
  const nextT = state.t + h;

  if (state.law === 1) {
    // Newton's 1st Law: Inertia (v = const when net force F = 0)
    const fMax = mu * m1 * g;
    let fFrictionN = 0;
    let ax = 0;
    let vx = state.vx;
    if (mu > 0.002 && Math.abs(vx) > 0.02) {
      fFrictionN = -Math.sign(vx) * fMax;
      ax = fFrictionN / m1;
      const nextVx = vx + ax * h;
      vx = nextVx * Math.sign(vx) <= 0 ? 0 : nextVx;
    } else if (mu <= 0.002) {
      ax = 0;
    } else {
      vx = 0;
      ax = 0;
    }
    let x = state.x + vx * h;
    if (x > 13.5) x = -13.5;
    if (x < -13.5) x = 13.5;

    const history = [...state.history, { t: nextT, v: vx, a: ax }];
    if (history.length > 160) history.shift();
    return {
      ...state,
      x,
      vx,
      ax,
      fNetN: fFrictionN,
      fFrictionN,
      t: nextT,
      history,
    };
  }

  if (state.law === 2) {
    // Newton's 2nd Law: F_net = m * a
    const fApp = params.appliedForceN;
    const fStaticMax = mu * m1 * g;
    let fNetN = 0;
    let fFrictionN = 0;
    let vx = state.vx;

    if (Math.abs(vx) < 0.03 && Math.abs(fApp) <= fStaticMax) {
      vx = 0;
      fFrictionN = -fApp;
      fNetN = 0;
    } else {
      const dir = Math.abs(vx) >= 0.03 ? Math.sign(vx) : Math.sign(fApp);
      fFrictionN = -dir * fStaticMax;
      fNetN = fApp + fFrictionN;
    }

    const ax = fNetN / m1;
    const nextVx = vx + ax * h;
    if (vx !== 0 && nextVx * vx < 0 && Math.abs(fApp) <= fStaticMax) {
      vx = 0;
    } else {
      vx = Math.max(-45, Math.min(45, nextVx));
    }
    let x = state.x + vx * h;
    if (x > 13.5) {
      x = 13.5;
      vx = 0;
    } else if (x < -13.5) {
      x = -13.5;
      vx = 0;
    }

    const history = [...state.history, { t: nextT, v: vx, a: ax }];
    if (history.length > 160) history.shift();
    return {
      ...state,
      x,
      vx,
      ax,
      fNetN,
      fFrictionN,
      t: nextT,
      history,
    };
  }

  // Newton's 3rd Law: Action-Reaction F_12 = -F_21
  const sep = Math.max(0.5, state.x2 - state.x1);
  // Active force between carts (strong spring/repeller when close, or continuous F_applied thruster/repulsion)
  const fMag = state.t < 2.2 ? Math.abs(params.appliedForceN || 18) * (sep < 5.0 ? 1.0 : 0.35) : 0;
  const a1 = -fMag / m1;
  const a2 = +fMag / m2;
  let v1 = state.v1 + a1 * h;
  let v2 = state.v2 + a2 * h;
  let x1 = state.x1 + v1 * h;
  let x2 = state.x2 + v2 * h;

  if (x1 < -13.5) {
    x1 = -13.5;
    v1 = Math.abs(v1) * 0.7;
  }
  if (x2 > 13.5) {
    x2 = 13.5;
    v2 = -Math.abs(v2) * 0.7;
  }
  if (x2 - x1 < 2.2) {
    const mid = 0.5 * (x1 + x2);
    x1 = mid - 1.1;
    x2 = mid + 1.1;
  }

  const history = [...state.history, { t: nextT, v: v2 - v1, a: fMag }];
  if (history.length > 160) history.shift();
  return {
    ...state,
    x1,
    v1,
    a1,
    x2,
    v2,
    a2,
    actionForceN: fMag,
    t: nextT,
    history,
  };
}

// ============================================================================
// Particle Accelerator Physics (LHC Collider Ring & Cyclotron Dees)
// ============================================================================

export interface DetectorTrack {
  x: number;
  y: number;
  vx: number;
  vy: number;
  charge: -1 | 0 | 1;
  curvature: number;
  color: string;
  age: number;
  trail: Array<{ x: number; y: number }>;
}

export interface AcceleratorState {
  mode: AcceleratorMode;
  beam1Angle: number;
  beam2Angle: number;
  energyGeV: number;
  gamma: number;
  beta: number;
  cyclotronAngle: number;
  cyclotronRadiusPx: number;
  cyclotronMaxR: number;
  crossings: number;
  collisionCount: number;
  tracks: DetectorTrack[];
  flashes: Array<{ x: number; y: number; age: number; label: string }>;
  t: number;
}

export function createAcceleratorState(mode: AcceleratorMode = 'lhc'): AcceleratorState {
  const e0GeV = mode === 'lhc' ? 450 : 0.015;
  const gamma = 1 + e0GeV / 0.938272;
  const beta = Math.sqrt(Math.max(0, 1 - 1 / (gamma * gamma)));
  return {
    mode,
    beam1Angle: 0,
    beam2Angle: Math.PI,
    energyGeV: e0GeV,
    gamma,
    beta,
    cyclotronAngle: 0,
    cyclotronRadiusPx: 14,
    cyclotronMaxR: 120,
    crossings: 0,
    collisionCount: 0,
    tracks: [],
    flashes: [],
    t: 0,
  };
}

export function triggerBeamCollision(
  state: AcceleratorState,
  ipX: number,
  ipY: number,
  energyTeV: number
): AcceleratorState {
  const trackPalette = ['#38bdf8', '#facc15', '#f472b6', '#34d399', '#fb923c', '#a78bfa'];
  const count = 14;
  const tracks: DetectorTrack[] = [];
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
    const speed = 95 + Math.random() * 145;
    const charge: -1 | 0 | 1 = i % 5 === 0 ? 0 : i % 2 === 0 ? 1 : -1;
    tracks.push({
      x: ipX,
      y: ipY,
      vx: Math.cos(ang) * speed,
      vy: Math.sin(ang) * speed,
      charge,
      curvature: charge * (0.6 + Math.random() * 1.1),
      color: charge === 0 ? '#fef08a' : trackPalette[i % trackPalette.length],
      age: 0,
      trail: [{ x: ipX, y: ipY }],
    });
  }
  const sqrtS = (energyTeV * 2).toFixed(2);
  return {
    ...state,
    collisionCount: state.collisionCount + 1,
    tracks: [...state.tracks, ...tracks].slice(-56),
    flashes: [...state.flashes, { x: ipX, y: ipY, age: 0, label: `√s = ${sqrtS} TeV` }].slice(-8),
  };
}

export function stepParticleAccelerator(
  state: AcceleratorState,
  params: {
    mode: AcceleratorMode;
    magneticB: number;
    rfVoltageMV: number;
    width: number;
    height: number;
    autoCollide?: boolean;
  },
  dt: number
): AcceleratorState {
  const h = Math.min(0.03, Math.max(0.001, dt));
  const bAbs = Math.max(0.2, Math.abs(params.magneticB));
  const rf = Math.max(10, params.rfVoltageMV);
  const cx = params.width * 0.42;
  const cy = params.height * 0.5;
  const ringR = Math.min(params.width * 0.34, params.height * 0.39);
  const nextT = state.t + h;

  const flashes = state.flashes
    .map((f) => ({ ...f, age: f.age + h }))
    .filter((f) => f.age < 1.15);

  const tracks: DetectorTrack[] = [];
  for (let i = 0; i < state.tracks.length; i++) {
    const tr = state.tracks[i];
    const age = tr.age + h;
    if (age > 1.35) continue;
    // Lorentz rotation in magnetic detector field q*v x B
    const omega = tr.curvature * bAbs * 1.45;
    const cosO = Math.cos(omega * h);
    const sinO = Math.sin(omega * h);
    const vx = tr.vx * cosO - tr.vy * sinO;
    const vy = tr.vx * sinO + tr.vy * cosO;
    const nx = tr.x + vx * h;
    const ny = tr.y + vy * h;
    const nextTrail = [...tr.trail, { x: nx, y: ny }];
    if (nextTrail.length > 24) nextTrail.shift();
    tracks.push({ ...tr, x: nx, y: ny, vx, vy, age, trail: nextTrail });
  }

  if (params.mode === 'cyclotron') {
    // Cyclotron Dees: angular frequency omega_c ~ qB/m, radius grows each half-turn crossing RF gap!
    const omegaC = (2.6 + bAbs * 2.1) * (1 / Math.sqrt(state.gamma));
    const prevHalf = Math.floor(state.cyclotronAngle / Math.PI);
    const nextAngle = state.cyclotronAngle + omegaC * h;
    const nextHalf = Math.floor(nextAngle / Math.PI);
    const crossedGap = nextHalf > prevHalf;

    let energyGeV = state.energyGeV + (crossedGap ? (rf / 1000) * 0.14 : 0);
    let rPx = 14 + Math.sqrt(Math.max(0, energyGeV - 0.01)) * 125 / Math.max(0.45, Math.sqrt(bAbs));
    let collisionCount = state.collisionCount;
    let nextTracks = tracks;
    let nextFlashes = flashes;

    if (rPx >= ringR * 0.96) {
      // Beam extracted at target foil! Reset spiral cleanly & emit target shower
      collisionCount += 1;
      const exX = cx + Math.cos(nextAngle) * ringR;
      const exY = cy + Math.sin(nextAngle) * ringR;
      nextFlashes = [...flashes, { x: exX, y: exY, age: 0, label: `${(energyGeV * 1000).toFixed(0)} MeV` }].slice(-8);
      energyGeV = 0.015;
      rPx = 14;
    }

    const gamma = 1 + energyGeV / 0.938272;
    const beta = Math.sqrt(Math.max(0, 1 - 1 / (gamma * gamma)));
    return {
      ...state,
      mode: 'cyclotron',
      cyclotronAngle: nextAngle,
      cyclotronRadiusPx: rPx,
      cyclotronMaxR: ringR,
      energyGeV,
      gamma,
      beta,
      collisionCount,
      tracks: nextTracks,
      flashes: nextFlashes,
      t: nextT,
    };
  }

  // LHC Synchrotron Collider: counter-rotating proton bunches ramping up toward 6800 GeV (6.8 TeV)
  const targetMaxGeV = Math.min(6800, 1800 + bAbs * 2400);
  const energyGeV = Math.min(targetMaxGeV, state.energyGeV + rf * 3.2 * h);
  const gamma = 1 + energyGeV / 0.938272;
  const beta = Math.sqrt(Math.max(0, 1 - 1 / (gamma * gamma)));
  const omegaBeam = 2.4 + beta * 2.9;

  const beam1Angle = (state.beam1Angle + omegaBeam * h) % (Math.PI * 2);
  const beam2Angle = (state.beam2Angle - omegaBeam * h + Math.PI * 2) % (Math.PI * 2);

  // Detect bunch crossing near IP1 (top = -PI/2) or IP5 (bottom = +PI/2)
  const ip1Dist = Math.abs(Math.sin(beam1Angle - -Math.PI * 0.5)) + Math.abs(Math.sin(beam2Angle - -Math.PI * 0.5));
  let nextState: AcceleratorState = {
    ...state,
    mode: 'lhc',
    beam1Angle,
    beam2Angle,
    energyGeV,
    gamma,
    beta,
    cyclotronMaxR: ringR,
    tracks,
    flashes,
    t: nextT,
  };

  if (params.autoCollide !== false && ip1Dist < 0.11 && flashes.every((f) => f.age > 0.45)) {
    nextState = triggerBeamCollision(nextState, cx, cy - ringR, energyGeV / 1000);
    nextState.crossings = state.crossings + 1;
  }

  return nextState;
}

// ============================================================================
// 100 Quantum & Modern Physics Theorems Compendium
// ============================================================================

export type TheoremDomain =
  | 'Lượng tử'
  | 'Hạt & Hạt nhân'
  | 'Tương đối & Hố đen'
  | 'Điện từ & Quang'
  | 'Cơ & Nhiệt';

export interface PhysicsTheoremEntry {
  id: number;
  name: string;
  formula: string;
  domain: TheoremDomain;
  summary: string;
  simType?: PhysicsSimType;
}

export const PHYSICS_THEOREMS_100: PhysicsTheoremEntry[] = [
  // 1..30: Lượng tử (Quantum Mechanics & Quantum Information)
  { id: 1, name: 'Phương trình Schrödinger phụ thuộc thời gian', formula: 'iℏ ∂ψ/∂t = Ĥψ', domain: 'Lượng tử', summary: 'Mô tả sự tiến hóa toàn phần của hàm sóng lượng tử theo thời gian.', simType: 'quantum_tunneling' },
  { id: 2, name: 'Phương trình Schrödinger dừng', formula: 'Ĥψ = Eψ', domain: 'Lượng tử', summary: 'Xác định các trạng thái riêng năng lượng rời rạc của hệ lượng tử.', simType: 'bohr_atom' },
  { id: 3, name: 'Nguyên lý bất định Heisenberg (Vị trí – Động lượng)', formula: 'Δx·Δp ≥ ℏ/2', domain: 'Lượng tử', summary: 'Không thể đo đồng thời chính xác tuyệt đối vị trí và động lượng của hạt.', simType: 'quantum_tunneling' },
  { id: 4, name: 'Nguyên lý bất định Năng lượng – Thời gian', formula: 'ΔE·Δt ≥ ℏ/2', domain: 'Lượng tử', summary: 'Trạng thái sống càng ngắn thì độ rộng vạch phổ năng lượng càng lớn.', simType: 'bohr_atom' },
  { id: 5, name: 'Giả thuyết sóng vật chất de Broglie', formula: 'λ = h / p', domain: 'Lượng tử', summary: 'Mọi hạt vật chất chuyển động đều mang tính chất sóng với bước sóng λ.', simType: 'bohr_atom' },
  { id: 6, name: 'Lượng tử hóa năng lượng Planck', formula: 'E = n·hν', domain: 'Lượng tử', summary: 'Năng lượng dao động bức xạ chỉ trao đổi theo từng gói rời rạc lượng tử.', simType: 'double_slit' },
  { id: 7, name: 'Hiệu ứng quang điện Einstein', formula: 'K_max = hν − Φ', domain: 'Lượng tử', summary: 'Ánh sáng gồm các photon truyền toàn bộ năng lượng cho electron bật ra.', simType: 'double_slit' },
  { id: 8, name: 'Quy tắc xác suất Born', formula: 'P(x,t) = |ψ(x,t)|²', domain: 'Lượng tử', summary: 'Mật độ xác suất tìm thấy hạt bằng bình phương môđun hàm sóng.', simType: 'quantum_tunneling' },
  { id: 9, name: 'Nguyên lý loại trừ Pauli', formula: 'ψ(r₁,r₂) = −ψ(r₂,r₁)', domain: 'Lượng tử', summary: 'Hai fermion đồng nhất không thể chiếm cùng một trạng thái lượng tử.', simType: 'bohr_atom' },
  { id: 10, name: 'Định lý Ehrenfest', formula: 'd⟨p⟩/dt = −⟨∂V/∂x⟩', domain: 'Lượng tử', summary: 'Giá trị kỳ vọng lượng tử tuân theo các phương trình động lực học cổ điển.', simType: 'quantum_tunneling' },
  { id: 11, name: 'Định lý Không sao chép lượng tử (No-Cloning)', formula: '∄ U: U|ψ⟩|0⟩ = |ψ⟩|ψ⟩', domain: 'Lượng tử', summary: 'Không thể nhân bản hoàn hảo một trạng thái lượng tử bất kỳ chưa biết.', simType: 'quantum_tunneling' },
  { id: 12, name: 'Định lý Không xóa lượng tử (No-Deleting)', formula: 'Bảo toàn thông tin đơn vị U', domain: 'Lượng tử', summary: 'Không thể xóa một bản sao của trạng thái lượng tử trong phép biến đổi unitary.', simType: 'quantum_tunneling' },
  { id: 13, name: 'Bất đẳng thức Bell (CHSH)', formula: '|S| ≤ 2 (cổ điển), ≤ 2√2 (QM)', domain: 'Lượng tử', summary: 'Loại trừ mọi lý thuyết biến ẩn cục bộ và chứng minh rối lượng tử.', simType: 'double_slit' },
  { id: 14, name: 'Định lý Kochen–Specker', formula: 'Ngữ cảnh lượng tử (Contextuality)', domain: 'Lượng tử', summary: 'Giá trị đại lượng đo được phụ thuộc vào tập hợp phép đo đi kèm.', simType: 'quantum_tunneling' },
  { id: 15, name: 'Định lý Gleason', formula: 'ρ = Tr(ρ Π_i)', domain: 'Lượng tử', summary: 'Khẳng định quy tắc Born là xác suất duy nhất nhất quán trên không gian Hilbert.', simType: 'quantum_tunneling' },
  { id: 16, name: 'Định lý Stone–von Neumann', formula: '[x̂, p̂] = iℏ', domain: 'Lượng tử', summary: 'Mọi biểu diễn bất khả quy của quan hệ giao hoán chính tắc đều tương đương đơn vị.', simType: 'quantum_tunneling' },
  { id: 17, name: 'Định lý Hellmann–Feynman', formula: 'dE_n/dλ = ⟨ψ_n| ∂Ĥ/∂λ |ψ_n⟩', domain: 'Lượng tử', summary: 'Tính lực nội phân tử từ đạo hàm năng lượng riêng theo tham số.', simType: 'bohr_atom' },
  { id: 18, name: 'Định lý Virial lượng tử', formula: '2⟨T⟩ = ⟨r·∇V⟩', domain: 'Lượng tử', summary: 'Liên hệ động năng trung bình và thế năng trung bình trong trạng thái dừng.', simType: 'bohr_atom' },
  { id: 19, name: 'Định lý đoạn nhiệt (Adiabatic Theorem)', formula: 'Ĥ(t) biến đổi chậm ⇒ giữ mức riêng', domain: 'Lượng tử', summary: 'Hệ ở trạng thái riêng thứ n sẽ ở nguyên trạng thái thứ n nếu biến đổi đủ chậm.', simType: 'quantum_tunneling' },
  { id: 20, name: 'Pha hình học Berry', formula: 'γ_n(C) = i∮⟨n|∇_R n⟩·dR', domain: 'Lượng tử', summary: 'Hàm sóng thu thêm pha topo phụ thuộc vào đường cong kín trong không gian tham số.', simType: 'quantum_tunneling' },
  { id: 21, name: 'Hiệu ứng Zeno lượng tử', formula: 'Đo liên tục ⇒ P_decay → 0', domain: 'Lượng tử', summary: 'Quan sát liên tiếp làm đóng băng quá trình phân rã hoặc chuyển trạng thái lượng tử.', simType: 'radioactive' },
  { id: 22, name: 'Hiệu ứng xuyên rào lượng tử (Tunneling)', formula: 'T ≈ e^(−2κL)', domain: 'Lượng tử', summary: 'Hạt có thể đi xuyên qua hàng rào thế cao hơn năng lượng E của nó.', simType: 'quantum_tunneling' },
  { id: 23, name: 'Định lý Wigner–Eckart', formula: '⟨j′m′|T^k_q|jm⟩ = CG·⟨j′||T^k||j⟩', domain: 'Lượng tử', summary: 'Tách yếu tố hình học Clebsch–Gordan khỏi phần vật lý bất biến quay.', simType: 'bohr_atom' },
  { id: 24, name: 'Định lý Kramers (Suy biến đảo thời gian)', formula: 'T² = −1 ⇒ suy biến chẵn (spin bán nguyên)', domain: 'Lượng tử', summary: 'Mọi mức năng lượng của hệ có số lẻ fermion đều suy biến ít nhất bội 2.', simType: 'magnetic_field' },
  { id: 25, name: 'Định lý Lieb–Robinson', formula: '‖[A(t), B]‖ ≤ C·e^(−(d−vt)/ξ)', domain: 'Lượng tử', summary: 'Tồn tại tốc độ lan truyền hữu hạn cho tương quan thông tin trong hệ nhiều vật.', simType: 'wave' },
  { id: 26, name: 'Định lý Bloch (Mạng tinh thể)', formula: 'ψ_k(r) = e^(ik·r) u_k(r)', domain: 'Lượng tử', summary: 'Sóng electron trong thế tuần hoàn tinh thể hình thành các vùng năng lượng.', simType: 'quantum_tunneling' },
  { id: 27, name: 'Định lý Hohenberg–Kohn (DFT)', formula: 'E₀ = E[n₀(r)]', domain: 'Lượng tử', summary: 'Mật độ electron trạng thái cơ bản xác định duy nhất mọi tính chất hệ.', simType: 'bohr_atom' },
  { id: 28, name: 'Phương trình Dirac tương đối tính', formula: '(iγ^μ ∂_μ − m)ψ = 0', domain: 'Lượng tử', summary: 'Thống nhất cơ học lượng tử và tương đối hẹp, dự đoán spin 1/2 và phản vật chất.', simType: 'particle_accelerator' },
  { id: 29, name: 'Hiệu ứng Aharonov–Bohm', formula: 'Δφ = (q/ℏ) ∮ A·dl = qΦ_B/ℏ', domain: 'Lượng tử', summary: 'Hạt tích điện vẫn lệch pha giao thoa bởi thế vector A dù đi qua vùng B = 0.', simType: 'double_slit' },
  { id: 30, name: 'Định lý Wigner (Đối xứng lượng tử)', formula: 'Bảo toàn |⟨ψ|φ⟩| ⇒ Unitary hoặc Antiunitary', domain: 'Lượng tử', summary: 'Mọi phép biến đổi đối xứng lượng tử đều biểu diễn qua toán tử tuyến tính unitary hoặc phản tuyến tính.', simType: 'quantum_tunneling' },

  // 31..55: Hạt & Hạt nhân (Particle & Nuclear Physics)
  { id: 31, name: 'Định lý Noether (Đối xứng – Bảo toàn)', formula: 'δS = 0 ⇒ ∂_μ J^μ = 0', domain: 'Hạt & Hạt nhân', summary: 'Mỗi đối xứng liên tục của tác dụng ứng với một định luật bảo toàn.', simType: 'newton_laws' },
  { id: 32, name: 'Định lý CPT (Bất biến Điện tích – Chẵn lẻ – Thời gian)', formula: '(CPT) Ĥ (CPT)⁻¹ = Ĥ†', domain: 'Hạt & Hạt nhân', summary: 'Mọi lý thuyết trường lượng tử Lorentz địa phương đều bất biến dưới phép đảo CPT.', simType: 'particle_accelerator' },
  { id: 33, name: 'Định lý Spin–Thống kê (Spin–Statistics)', formula: 'Spin nguyên ↔ Bose · Spin bán nguyên ↔ Fermi', domain: 'Hạt & Hạt nhân', summary: 'Boson có spin nguyên tuân theo Bose–Einstein, fermion có spin bán nguyên tuân theo Fermi–Dirac.', simType: 'bohr_atom' },
  { id: 34, name: 'Định lý Goldstone (Phá vỡ đối xứng tự phát)', formula: 'Mỗi bộ sinh bị phá vỡ ⇒ 1 boson không khối lượng', domain: 'Hạt & Hạt nhân', summary: 'Phá vỡ tự phát đối xứng liên tục toàn cục sinh ra các boson Goldstone.', simType: 'particle_accelerator' },
  { id: 35, name: 'Cơ chế Brout–Englert–Higgs', formula: 'L_Higgs ⇒ m_W, m_Z ≠ 0', domain: 'Hạt & Hạt nhân', summary: 'Phá vỡ đối xứng chuẩn điện yếu truyền khối lượng cho boson W±, Z⁰ và fermion.', simType: 'particle_accelerator' },
  { id: 36, name: 'Tự do tiệm cận sắc động lực học (QCD)', formula: 'α_s(Q²) → 0 khi Q² → ∞', domain: 'Hạt & Hạt nhân', summary: 'Tương tác mạnh giữa quark yếu dần ở năng lượng cực cao trong máy gia tốc LHC.', simType: 'particle_accelerator' },
  { id: 37, name: 'Giam cầm màu (Color Confinement)', formula: 'Quark không tồn tại tự do ở T thấp', domain: 'Hạt & Hạt nhân', summary: 'Thế năng dây gluon tăng tuyến tính theo khoảng cách giam giữ quark trong hadron.', simType: 'particle_accelerator' },
  { id: 38, name: 'Định lý Coleman–Mandula', formula: 'Poincaré × Nội tại (No-Go)', domain: 'Hạt & Hạt nhân', summary: 'Không thể trộn lẫn không tầm thường đối xứng không-thời gian và đối xứng nội tại ngoài siêu đối xứng.', simType: 'particle_accelerator' },
  { id: 39, name: 'Định lý Haag–Łopuszański–Sohnius', formula: '{Q_α, Q̄_β̇} = 2σ^μ P_μ', domain: 'Hạt & Hạt nhân', summary: 'Siêu đối xứng là mở rộng duy nhất của đại số Poincaré cho ma trận tán xạ.', simType: 'particle_accelerator' },
  { id: 40, name: 'Định lý Optical (Ma trận tán xạ S)', formula: 'σ_tot = (4π/k) Im f(0)', domain: 'Hạt & Hạt nhân', summary: 'Liên hệ tiết diện tán xạ toàn phần với phần ảo biên độ tán xạ thẳng.', simType: 'particle_accelerator' },
  { id: 41, name: 'Định lý Weinberg–Witten', formula: 'Giới hạn spin > 1 của dòng bảo toàn', domain: 'Hạt & Hạt nhân', summary: 'Cấm hạt sơ cấp không khối lượng spin > 1 mang dòng/tenxơ năng-động lượng hiệp biến chuẩn.', simType: 'particle_accelerator' },
  { id: 42, name: 'Định lý Froissart (Giới hạn tiết diện)', formula: 'σ_tot(s) ≤ C·ln²(s/s₀)', domain: 'Hạt & Hạt nhân', summary: 'Tiết diện tán xạ hadron tăng chậm hơn bình phương logarit của năng lượng khối tâm.', simType: 'particle_accelerator' },
  { id: 43, name: 'Công thức Bethe–Weizsäcker (Giọt lỏng hạt nhân)', formula: 'B(A,Z) = a_V A − a_S A^(2/3) − ...', domain: 'Hạt & Hạt nhân', summary: 'Giải thích năng lượng liên kết riêng cực đại ở Fe-56 và cơ chế phân hạch U-235.', simType: 'nuclear_fission' },
  { id: 44, name: 'Định luật Geiger–Nuttall (Phân rã Alpha)', formula: 'ln λ = a − b·Z/√E_α', domain: 'Hạt & Hạt nhân', summary: 'Chu kỳ bán rã phóng xạ alpha phụ thuộc hàm mũ vào độ xuyên rào lượng tử.', simType: 'radioactive' },
  { id: 45, name: 'Tiêu chuẩn Lawson nhiệt hạch', formula: 'n·T·τ_E ≥ 3×10²¹ keV·s/m³', domain: 'Hạt & Hạt nhân', summary: 'Điều kiện mật độ, nhiệt độ plasma và thời gian giam giữ để phản ứng nhiệt hạch tự duy trì.', simType: 'nuclear_fusion' },
  { id: 46, name: 'Đỉnh Gamow nhiệt hạch', formula: 'P_G(E) ∝ e^(−b/√E − E/kT)', domain: 'Hạt & Hạt nhân', summary: 'Cửa sổ năng lượng tối ưu nơi phân bố Maxwell giao với xác suất xuyên rào Coulomb.', simType: 'nuclear_fusion' },
  { id: 47, name: 'Độ hụt khối hạt nhân', formula: 'ΔE = (Z·m_p + N·m_n − M_nuc)c²', domain: 'Hạt & Hạt nhân', summary: 'Năng lượng ~200 MeV giải phóng khi U-235 tách thành hạt nhân trung bình bền hơn.', simType: 'nuclear_fission' },
  { id: 48, name: 'Tích phân đường Feynman', formula: '⟨x_f|e^(−iĤt/ℏ)|x_i⟩ = ∫Dx e^(iS/ℏ)', domain: 'Hạt & Hạt nhân', summary: 'Biên độ xác suất là tổng cộng hưởng mọi quỹ đạo khả dĩ giữa hai sự kiện.', simType: 'quantum_tunneling' },
  { id: 49, name: 'Định lý Wick (Khai triển trường)', formula: 'T(φ₁...φₙ) = :φ₁...φₙ: + contractions', domain: 'Hạt & Hạt nhân', summary: 'Cơ sở biến đổi tích sắp thứ tự thời gian thành các giản đồ Feynman.', simType: 'particle_accelerator' },
  { id: 50, name: 'Định lý Ward–Takahashi', formula: 'k_μ M^μ(k) = 0', domain: 'Hạt & Hạt nhân', summary: 'Hệ quả của đối xứng chuẩn trong QED bảo toàn điện tích xuyên suốt mọi vòng hiệu chỉnh.', simType: 'particle_accelerator' },
  { id: 51, name: 'Phương trình nhóm tái chuẩn hóa Callan–Symanzik', formula: '(μ ∂/∂μ + β(g)∂/∂g + nγ)G^(n) = 0', domain: 'Hạt & Hạt nhân', summary: 'Mô tả sự thay đổi hằng số tương tác theo thang năng lượng.', simType: 'particle_accelerator' },
  { id: 52, name: 'Định luật phóng xạ hàm mũ', formula: 'N(t) = N₀ · 2^(−t/T₁/₂)', domain: 'Hạt & Hạt nhân', summary: 'Số hạt nhân mẹ giảm một nửa sau mỗi chu kỳ bán rã đặc trưng.', simType: 'radioactive' },
  { id: 53, name: 'Bức xạ Cherenkov', formula: 'cos θ = c / (n·v)', domain: 'Hạt & Hạt nhân', summary: 'Hạt tích điện chuyển động nhanh hơn vận tốc pha ánh sáng trong môi trường phát ánh sáng xanh.', simType: 'particle_accelerator' },
  { id: 54, name: 'Tán xạ Compton lượng tử', formula: 'Δλ = (h / m_e c)(1 − cos θ)', domain: 'Hạt & Hạt nhân', summary: 'Photon va chạm đàn hồi với electron nhường động lượng và tăng bước sóng.', simType: 'double_slit' },
  { id: 55, name: 'Hệ số nhân nơtron dây chuyền k_eff', formula: 'k_eff < 1 (dưới tới hạn), = 1 (tới hạn), > 1', domain: 'Hạt & Hạt nhân', summary: 'Thanh điều khiển hấp thụ nơtron giữ k_eff = 1 trong lò phản ứng hạt nhân.', simType: 'nuclear_fission' },

  // 56..75: Tương đối & Hố đen (Relativity & Astrophysics)
  { id: 56, name: 'Phương trình trường Einstein', formula: 'G_μν + Λg_μν = (8πG/c⁴) T_μν', domain: 'Tương đối & Hố đen', summary: 'Vật chất-năng lượng làm cong không-thời gian, độ cong dẫn hướng vật chất.', simType: 'blackhole' },
  { id: 57, name: 'Hệ thức năng lượng-động lượng tương đối tính', formula: 'E² = (pc)² + (m₀c²)²', domain: 'Tương đối & Hố đen', summary: 'Tổng quát hóa E = mc² cho cả hạt có khối lượng và photon không khối lượng.', simType: 'time_dilation' },
  { id: 58, name: 'Giãn nở thời gian Lorentz', formula: 'Δt = γ·Δτ,  γ = 1/√(1 − v²/c²)', domain: 'Tương đối & Hố đen', summary: 'Đồng hồ chuyển động gần vận tốc ánh sáng chạy chậm hơn đồng hồ đứng yên.', simType: 'time_dilation' },
  { id: 59, name: 'Co chiều dài Lorentz–FitzGerald', formula: 'L = L₀ / γ', domain: 'Tương đối & Hố đen', summary: 'Chiều dài vật dọc phương chuyển động bị co ngắn theo hệ số γ.', simType: 'time_dilation' },
  { id: 60, name: 'Định lý Không tóc hố đen (No-Hair)', formula: 'Hố đen chỉ đặc trưng bởi (M, Q, J)', domain: 'Tương đối & Hố đen', summary: 'Mọi hố đen dừng chỉ được mô tả hoàn toàn bởi khối lượng, điện tích và mômen động lượng.', simType: 'blackhole' },
  { id: 61, name: 'Định lý Diện tích Hawking', formula: 'δA_H ≥ 0', domain: 'Tương đối & Hố đen', summary: 'Tổng diện tích chân trời sự kiện trong mọi quá trình cổ điển không bao giờ giảm.', simType: 'blackhole' },
  { id: 62, name: 'Bức xạ Hawking & Nhiệt độ hố đen', formula: 'T_H = ℏc³ / (8π G M k_B)', domain: 'Tương đối & Hố đen', summary: 'Hiệu ứng trường lượng tử gần chân trời khiến hố đen bức xạ nhiệt và bay hơi chậm.', simType: 'blackhole' },
  { id: 63, name: 'Entropy hố đen Bekenstein–Hawking', formula: 'S_BH = k_B c³ A / (4 G ℏ)', domain: 'Tương đối & Hố đen', summary: 'Entropy hố đen tỉ lệ với diện tích chân trời sự kiện — nền tảng nguyên lý toàn ảnh.', simType: 'blackhole' },
  { id: 64, name: 'Định lý kỳ dị Penrose–Hawking', formula: 'R_μν u^μ u^ν ≥ 0 ⇒ sụp đổ kỳ dị', domain: 'Tương đối & Hố đen', summary: 'Chứng minh hố đen và Vụ Nổ Lớn tất yếu chứa kỳ dị trắc địa không đầy đủ.', simType: 'blackhole' },
  { id: 65, name: 'Bán kính Schwarzschild', formula: 'R_s = 2GM / c²', domain: 'Tương đối & Hố đen', summary: 'Ngưỡng bán kính mà vận tốc thoát đạt c tạo thành chân trời sự kiện.', simType: 'blackhole' },
  { id: 66, name: 'Cầu photon & Quỹ đạo ISCO', formula: 'R_ph = 1.5 R_s · R_ISCO = 3 R_s (a=0)', domain: 'Tương đối & Hố đen', summary: 'Vòng ánh sáng không bền và quỹ đạo tròn bền trong cùng của đĩa bồi tụ.', simType: 'blackhole' },
  { id: 67, name: 'Kéo hệ quy chiếu Kerr (Frame Dragging)', formula: 'ω(r) = 2J / (r³)', domain: 'Tương đối & Hố đen', summary: 'Hố đen quay cuốn xoáy cấu trúc không-thời gian trong vùng ergosphere.', simType: 'blackhole' },
  { id: 68, name: 'Lệch hướng ánh sáng Einstein', formula: 'Δθ = 4GM / (c² b)', domain: 'Tương đối & Hố đen', summary: 'Thấu kính hấp dẫn làm tia sáng bẻ cong gấp đôi giá trị Newton.', simType: 'blackhole' },
  { id: 69, name: 'Dịch chuyển đỏ hấp dẫn', formula: '1 + z = (1 − R_s/r)^(-1/2)', domain: 'Tương đối & Hố đen', summary: 'Ánh sáng thoát ra từ giếng thế sâu bị kéo giãn bước sóng về phía đỏ.', simType: 'blackhole' },
  { id: 70, name: 'Định lý Birkhoff', formula: 'Nghiệm cầu đối xứng chân không ≡ Schwarzschild', domain: 'Tương đối & Hố đen', summary: 'Trường hấp dẫn bên ngoài vật cầu không phụ thuộc vào co giãn xuyên tâm.', simType: 'orbit' },
  { id: 71, name: 'Hiệu ứng Doppler tương đối tính', formula: 'ν_obs = ν₀ √((1−β)/(1+β))', domain: 'Tương đối & Hố đen', summary: 'Đĩa bồi tụ quay về phía người quan sát sáng xanh rực, phía đi xa dịch đỏ.', simType: 'blackhole' },
  { id: 72, name: 'Quỹ đạo Kepler III tổng quát', formula: 'T² = 4π² a³ / G(M₁ + M₂)', domain: 'Tương đối & Hố đen', summary: 'Bình phương chu kỳ quay tỉ lệ lập phương bán trục lớn quỹ đạo hành tinh.', simType: 'solar_system' },
  { id: 73, name: 'Thế năng hiệu dụng Paczyński–Wiita', formula: 'Φ(r) = −GM / (r − R_s)', domain: 'Tương đối & Hố đen', summary: 'Mô hình giả-Newton tái hiện chính xác cầu photon và ISCO quanh hố đen.', simType: 'blackhole' },
  { id: 74, name: 'Công thức tứ cực sóng hấp dẫn Einstein', formula: 'P_GW = −(G/5c⁵) ⟨d³Q_ij/dt³⟩²', domain: 'Tương đối & Hố đen', summary: 'Hệ sao đôi quay quanh nhau phát sóng hấp dẫn làm co quỹ đạo.', simType: 'solar_system' },
  { id: 75, name: 'Nguyên lý tương đương Einstein', formula: 'm_quán_tính ≡ m_hấp_dẫn', domain: 'Tương đối & Hố đen', summary: 'Rơi tự do trong trường hấp dẫn đồng nhất tương đương cục bộ với không trọng lực.', simType: 'free_fall' },

  // 76..88: Điện từ & Quang (Electromagnetism & Optics)
  { id: 76, name: 'Hệ 4 phương trình Maxwell', formula: '∇·E=ρ/ε₀ · ∇×B=μ₀J+μ₀ε₀∂E/∂t', domain: 'Điện từ & Quang', summary: 'Thống nhất điện, từ và chứng minh ánh sáng là sóng điện từ.', simType: 'magnetic_field' },
  { id: 77, name: 'Lực Lorentz điện từ', formula: 'F = q(E + v × B)', domain: 'Điện từ & Quang', summary: 'Bẻ cong hạt tích điện trong điện từ trường và điều hướng chùm hạt ở Cyclotron/LHC.', simType: 'electric_field' },
  { id: 78, name: 'Định luật cảm ứng Faraday & Lenz', formula: 'ε = −N · dΦ_B/dt', domain: 'Điện từ & Quang', summary: 'Từ thông biến thiên sinh dòng điện cảm ứng có chiều chống lại nguyên nhân gây ra nó.', simType: 'electromagnetic_induction' },
  { id: 79, name: 'Định lý Poynting (Dòng năng lượng điện từ)', formula: 'S = (1/μ₀)(E × B)', domain: 'Điện từ & Quang', summary: 'Vectơ Poynting biểu diễn mật độ thông lượng năng lượng truyền qua sóng điện từ.', simType: 'wave' },
  { id: 80, name: 'Phanh dòng điện xoáy Foucault (Eddy Brake)', formula: 'F_eddy = −k·B²·v', domain: 'Điện từ & Quang', summary: 'Từ trường sinh dòng xoáy làm chậm mượt vật dẫn rơi mà không cần tiếp xúc cơ học.', simType: 'electromagnetic_induction' },
  { id: 81, name: 'Định lý Stokes từ thông ống dây Solenoid', formula: 'B = μ₀ n I', domain: 'Điện từ & Quang', summary: 'Từ trường bên trong ống dây dài đều và tỉ lệ mật độ vòng dây với dòng điện.', simType: 'magnetic_field' },
  { id: 82, name: 'Định lý Gauss điện trường', formula: '∮ E·dA = Q_in / ε₀', domain: 'Điện từ & Quang', summary: 'Thông lượng điện trường qua mặt kín tỉ lệ tổng điện tích bên trong.', simType: 'electric_field' },
  { id: 83, name: 'Định lý Gauss từ trường (Không có đơn cực từ)', formula: '∮ B·dA = 0', domain: 'Điện từ & Quang', summary: 'Mọi đường sức từ trường luôn là đường cong kín từ cực Bắc về cực Nam.', simType: 'magnetic_field' },
  { id: 84, name: 'Nguyên lý Huygens–Fresnel', formula: 'Mỗi điểm đầu sóng là nguồn sóng cầu thứ cấp', domain: 'Điện từ & Quang', summary: 'Giải thích hiện tượng nhiễu xạ và giao thoa qua khe kép Y-âng.', simType: 'double_slit' },
  { id: 85, name: 'Giao thoa khe kép Y-âng', formula: 'i = λD / a', domain: 'Điện từ & Quang', summary: 'Khoảng vân sáng tối xen kẽ chứng minh bản chất sóng và lưỡng tính sóng-hạt.', simType: 'double_slit' },
  { id: 86, name: 'Nguyên lý thời gian cực tiểu Fermat', formula: 'δ ∫ n(r) ds = 0', domain: 'Điện từ & Quang', summary: 'Tia sáng chọn đường đi có thời gian quang học cực trị.', simType: 'double_slit' },
  { id: 87, name: 'Công thức bức xạ Larmor', formula: 'P = q² a² / (6πε₀ c³)', domain: 'Điện từ & Quang', summary: 'Hạt tích điện có gia tốc phát bức xạ điện từ (bức xạ synchrotron trong vòng LHC).', simType: 'particle_accelerator' },
  { id: 88, name: 'Định luật Ohm & Bảo toàn điện tích liên tục', formula: 'J = σE · ∂ρ/∂t + ∇·J = 0', domain: 'Điện từ & Quang', summary: 'Liên hệ mật độ dòng dẫn và bảo toàn điện tích cục bộ.', simType: 'electromagnetic_induction' },

  // 89..100: Cơ học & Nhiệt động lực học (Classical Mechanics & Thermodynamics)
  { id: 89, name: 'Định luật I Newton (Quán tính)', formula: 'ΣF = 0 ⇒ v = const', domain: 'Cơ & Nhiệt', summary: 'Vật giữ nguyên trạng thái đứng yên hoặc chuyển động thẳng đều nếu hợp lực bằng 0.', simType: 'newton_laws' },
  { id: 90, name: 'Định luật II Newton', formula: 'F_net = m·a = dp/dt', domain: 'Cơ & Nhiệt', summary: 'Gia tốc tỉ lệ thuận với hợp lực tác dụng và tỉ lệ nghịch với khối lượng.', simType: 'newton_laws' },
  { id: 91, name: 'Định luật III Newton (Tác dụng – Phản lực)', formula: 'F₁₂ = −F₂₁', domain: 'Cơ & Nhiệt', summary: 'Lực tương tác giữa hai vật luôn cùng phương, ngược chiều và bằng nhau về độ lớn.', simType: 'newton_laws' },
  { id: 92, name: 'Định lý Công – Động năng', formula: 'A_ngoại = ΔK = ½mv₂² − ½mv₁²', domain: 'Cơ & Nhiệt', summary: 'Độ biến thiên động năng bằng công của tổng hợp các lực tác dụng.', simType: 'incline' },
  { id: 93, name: 'Nguyên lý tác dụng cực tiểu Hamilton (Lagrange)', formula: 'δ ∫ L(q, q̇, t) dt = 0', domain: 'Cơ & Nhiệt', summary: 'Quỹ đạo thực tế làm dừng phiếm hàm tác dụng qua phương trình Euler–Lagrange.', simType: 'pendulum' },
  { id: 94, name: 'Định lý Liouville (Không gian pha)', formula: 'dρ/dt = 0 (Bảo toàn thể tích pha)', domain: 'Cơ & Nhiệt', summary: 'Mật độ điểm pha dọc quỹ đạo Hamilton được bảo toàn không nén được.', simType: 'pendulum' },
  { id: 95, name: 'Định lý KAM (Kolmogorov–Arnold–Moser)', formula: 'Mặt xuyến bất biến bền dưới nhiễu loạn nhỏ', domain: 'Cơ & Nhiệt', summary: 'Giải thích chuyển tiếp từ dao động điều hòa trật tự sang hỗn loạn ở con lắc kép.', simType: 'pendulum' },
  { id: 96, name: 'Định luật Bảo toàn Động lượng', formula: 'Σ m_i v_i = const (ΣF_ngoại = 0)', domain: 'Cơ & Nhiệt', summary: 'Tổng động lượng hệ cô lập luôn không đổi sau mọi va chạm đàn hồi và mềm.', simType: 'collision' },
  { id: 97, name: 'Định luật I Nhiệt động lực học', formula: 'ΔU = Q + A', domain: 'Cơ & Nhiệt', summary: 'Nội năng của khí lý tưởng biến thiên bằng tổng nhiệt lượng và công nhận được.', simType: 'ideal_gas' },
  { id: 98, name: 'Định luật II Nhiệt động lực học & Boltzmann', formula: 'ΔS ≥ 0 · S = k_B ln Ω', domain: 'Cơ & Nhiệt', summary: 'Entropy hệ cô lập không giảm, đo lường số trạng thái vi mô tương ứng.', simType: 'ideal_gas' },
  { id: 99, name: 'Định lý Phân bố đều năng lượng', formula: '⟨E_bậc_tự_do⟩ = ½ k_B T', domain: 'Cơ & Nhiệt', summary: 'Mỗi bậc tự do bình phương nhận động năng trung bình ½ k_B T trong khí lý tưởng.', simType: 'ideal_gas' },
  { id: 100, name: 'Định lý Thăng giáng – Tiêu tán (Fluctuation–Dissipation)', formula: 'Chuyển động Brown ↔ Độ nhớt η', domain: 'Cơ & Nhiệt', summary: 'Liên hệ dao động nhiệt ngẫu nhiên với lực ma sát cản tiêu tán năng lượng.', simType: 'ideal_gas' },
];




