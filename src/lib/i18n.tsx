"use client";

import {
  createContext,
  useContext,
  useEffect,
  type ReactNode,
} from "react";

export type Lang = "en" | "vi" | "id" | "ja";

/** A run of text in a paragraph; `b` marks the run as bold. */
export interface Seg {
  t: string;
  b?: boolean;
}

/**
 * English strings. This object is the source of truth for the dictionary
 * shape — `Dict` is derived from it, so the Vietnamese table must match.
 */
const en = {
  // ---- Header ----------------------------------------------------------
  appTitle: "Starting Point Calculator",
  printTitle: "SEED BOC Ortho-K Starting-Point Summary",
  appSubtitle: "Initial Lens Selection Tool",
  educationalBadge: "Educational use only",
  reportDate: "Report Date",

  // ---- Instructions ----------------------------------------------------
  instructionsTitle: "Instructions",
  step1Label: "STEP 1",
  step2Label: "STEP 2",
  step1: [
    { t: "Key in keratometry data — Flat K and Steep K in " },
    { t: "mm or dioptre", b: true },
    {
      t: " — then select the closest diameter (based on 95% of HVID).",
    },
  ] as Seg[],
  step2: [
    { t: "Key in the spectacle refraction data, then press " },
    { t: "Calculate", b: true },
    { t: " to view starting-point lenses from the guide." },
  ] as Seg[],

  // ---- Panels ----------------------------------------------------------
  keratometryTitle: "Keratometry",
  refractionTitle: "Refraction",

  // ---- Units -----------------------------------------------------------
  unitDioptre: "Dioptre",

  // ---- Keratometry fields ---------------------------------------------
  flatK: "Flat K",
  flatKAxis: "Flat K Axis",
  steepK: "Steep K",
  steepKAxis: "Steep K Axis",
  closestDiameter: "Closest Diameter",
  hvid: "HVID",
  recommendedDiameterLabel: (d: string) => `Per guide: ${d}`,
  eccentricity: "Eccentricity",
  eHigh: "High",
  eNormal: "Normal",
  showOptionalFields: "Show optional fields (axes · eccentricity)",
  hideOptionalFields: "Hide optional fields",
  fromHvid: "HVID",
  fromEccentricity: (cat: string) => `e: ${cat}`,
  fittingCurveBasis: "Fitting Curve Basis",
  averageK: "Average K",

  // ---- Eyes / aria -----------------------------------------------------
  rightEye: "right eye",
  leftEye: "left eye",
  bothEyes: "right and left eye",
  reOd: "RE · OD",
  leOs: "LE · OS",
  reShort: "RE",
  leShort: "LE",

  // ---- Unit mismatch / validation -------------------------------------
  unitMismatch: (other: string, current: string) =>
    `These readings look like ${other} values, but the unit is set to ${current}.`,
  switchUnit: (other: string) => `Switch to ${other} — keep these numbers`,
  cmpLess: "less",
  cmpGreater: "greater",
  validation: (cmp: string, eyes: string) =>
    `Flat K must not be ${cmp} than Steep K — please check the ${eyes} entry.`,

  // ---- Refraction fields ----------------------------------------------
  sphere: "Sphere",
  cylinder: "Cylinder",
  axis: "Axis",
  va: "VA",
  visualAcuity: "Visual Acuity",
  refractionAxis: "Refraction Axis",

  // ---- Conversion table -----------------------------------------------
  conversionTitle: "Keratometry Information — Dioptre",
  fittingCurveD: "Fitting Curve (D)",

  // ---- Screening table -------------------------------------------------
  screeningTableTitle: "Within manufacturer's fitting range",
  screeningRow: "Flattening margin",
  suitability: "Within guide range",
  reason: "Reason",
  screeningHead: "Flattest K − Target Power",
  yes: "Yes",
  no: "No",

  // ---- Actions ---------------------------------------------------------
  amendInputs: "Amend Inputs",
  inputsLocked: "Inputs are locked — tap to edit and recalculate.",
  calculate: "Calculate",

  // ---- Results ---------------------------------------------------------
  trialLensResults: "Starting-Point Output",
  printPage: "Print Page",
  downloadPdf: "Download PDF",

  // ---- Lens result card -----------------------------------------------
  firstTrialLens: "Starting-point lens (per guide)",
  fittingCurve: "Fitting Curve",
  targetPower: "Target Power",
  diameter: "Diameter",
  outOfRange: "Out of range",
  notEntered: "Not entered",
  suitable: "Suitable",
  notSuitable: "Not Suitable",
  noDataEye: "No data entered for this eye.",

  // ---- Fitting reference ----------------------------------------------
  fittingReferenceTitle: "Fitting Reference",
  fittingReferenceCaption: [
    { t: "When the recommended " },
    { t: "1st trial lens", b: true },
    {
      t: " — BOC STD or BOC TD — is applied and assessed under fluorescein, a correct fit should resemble the pattern shown: the lens well-centred on the cornea, with a defined central treatment zone and an even mid-peripheral ring. Use this image as the reference for an ideal initial fit.",
    },
  ] as Seg[],

  // ---- Hybrid management ----------------------------------------------
  hybridTitle: "Hybrid starting-point helper",
  hybridIntro:
    "For margin-limited candidates — each BOC lens is fitted to the maximum it can correct; the residual is carried by the spectacle top-up at the steep-K axis.",
  hybridCtxScreening: "Flattening margin",
  hybridCtxMid: (shortfall: string) =>
    ` — ${shortfall} D below the 39.00 minimum. Residual myopia `,
  hybridCtxEnd: ".",
  hybridNotLimited: "Not margin-limited — no hybrid estimate needed.",
  spectacleTopup: "Spectacle Top-up",
  orthoKTargetPower: "Ortho-K Target Power",
  toricLensCylinder: "Toric Lens Cylinder",
  notOrderable: "Not orderable",
  hybridPlanSpherical: "Hybrid estimate · Spherical",
  hybridPlanToric: "Hybrid estimate · Toric",
  hybridGlassesCautionTitle: "Before Using the Spectacle Top-up Estimate",
  hybridGlassesCaution: [
    {
      t: "The spectacle top-up values provided are preliminary estimates and should not be used as a final prescription. ",
    },
    { t: "Ortho-K outcomes vary between patients", b: true },
    {
      t: ", and relying on early calculations may result in unintended over- or under-correction. Only consider prescribing a spectacle top-up after a ",
    },
    { t: "minimum of 2 weeks of stable ortho-K wear", b: true },
    {
      t: ", once corneal changes have settled. Always confirm the final power with an updated over-refraction before dispensing.",
    },
  ] as Seg[],
  understandingTargetPower: "Understanding the Target-Power Cap",
  explainerP1: [
    { t: "The ortho-K " },
    { t: "target power", b: true },
    {
      t: " shown is the maximum within the manufacturer's published limit — not a limit of the calculator.",
    },
  ] as Seg[],
  explainerFormula: "Flattening margin = Flat K (D) + Target Power",
  explainerP2: [
    {
      t: "The cornea can only be flattened until the flattening margin reaches its ",
    },
    { t: "39.00 minimum", b: true },
    { t: "; the target power is capped exactly there." },
  ] as Seg[],
  explainerWhyNotDeeper: "Why not a deeper target power?",
  explainerP3: [
    {
      t: "A deeper (more-minus) target power drops the flattening margin below 39.00 — over-flattening the cornea. The margin rule exists to prevent that: over-flattening risks ",
    },
    {
      t: "high corneal pressure, SPK (superficial punctate keratitis), and poor lens wear",
      b: true,
    },
    {
      t: ". A deeper target power does not give “free” correction — it only moves the fit into unsafe territory.",
    },
  ] as Seg[],
  explainerWhyGlasses: "Why do the glasses carry so much?",
  explainerP4: [
    { t: "A large spectacle residual means the cornea is " },
    { t: "flat", b: true },
    {
      t: " — not that the calculator fell short. A flat cornea (low Flat K) has little room to be flattened further, so the ortho-K’s share is small. To reduce the spectacle power you would need a ",
    },
    { t: "steeper cornea (higher Flat K)", b: true },
    { t: ", not a deeper target power." },
  ] as Seg[],

  // ---- Disclaimer ------------------------------------------------------
  disclaimerTitle: "Disclaimer",
  disclaimerItems: [
    "This calculator is an educational and reference tool for eye care practitioners. It helps work out a starting point for contact lenses and should be used together with the manufacturer's product labelling and fitting guide.",
    "It does not diagnose, screen, monitor, predict, or determine any ocular condition, and it does not set the final lens specification for any patient.",
    "It is a helping tool, not a replacement for proper clinical training or the practitioner's own judgment. Final lens selection, fitting assessment, and all clinical decisions remain the responsibility of a qualified eye care practitioner, based on professional judgment, clinical examination, corneal topography, and the patient's response during fitting. SEED Contact Lens (M) Sdn Bhd does not prescribe contact lenses.",
    "The output is a suggested starting point only and may not suit every patient. Lens ranges come from the manufacturers' published guides and may change, and SEED does not warrant the accuracy or completeness of the output. Please confirm parameters with SEED before ordering.",
  ],

  // ---- Theme -----------------------------------------------------------
  toggleDarkMode: "Toggle dark mode",

  // ---- Calculator engine (reason / note strings) ----------------------
  calc: {
    allWithinRange: "All parameters within range.",
    outOfRange: "Out of range.",
    screeningBelow: (v: string) => `Flattening margin ${v} is below 39.00.`,
    stdFitOutside: (ft: string) =>
      `Fitting curve ${ft} D is outside the STD range (39.00 to 47.00 D).`,
    stdTpOutside: (tp: string, ft: string, max: string, min: string) =>
      `Target power ${tp} D is outside the STD order range for a ${ft} D fitting curve (${max} to ${min} D).`,
    stdCylOutside:
      "Corneal cylinder outside the STD range (−0.25 to −0.75 D).",
    hdTpOutside: "Target power outside the HD range (−4.25 to −8.00 D).",
    hdCylOutside: "Corneal cylinder outside the HD range (−0.25 to −0.75 D).",
    tdTpOutside: (tp: string) =>
      `Target power ${tp} D is outside the TD range (−1.00 D or more minus).`,
    tdCylOutside: "Cylinder outside the TD range (−1.00 to −3.00 D).",
    notOrderableNote:
      "Cornea too flat to reach the −1.00 D minimum ortho-K power — lens not orderable; full correction by spectacles.",
    stdSphericalNote:
      "Spherical lens — corrects sphere only; the full corneal cylinder is carried in the spectacle top-up.",
    tdUnavailableNote: (cyl: string) =>
      `Corneal cylinder ${cyl} D is below the BOC TD minimum (−1.00 D) — the cornea is too spherical for a toric lens; BOC STD only.`,
    toricFit: (cyl: string) => `Toric lens fitted at ${cyl} D cylinder`,
    toricFullyCorrected: (fit: string) =>
      `${fit} — corneal cylinder fully corrected.`,
    toricResidual: (cyl: string) =>
      `${cyl} D residual cylinder is carried in the spectacle top-up`,
    toricNoteClamped: (cornealCyl: string, fit: string, residual: string) =>
      `Corneal cylinder ${cornealCyl} D is beyond the BOC TD range; ${fit} and the ${residual}.`,
    toricNotePlain: (fit: string, residual: string) =>
      `${fit}; the ${residual}.`,
  },

  // ---- PDF report ------------------------------------------------------
  pdf: {
    detailedReport: "Detailed report",
    report: "Report",
    measurement: "Measurement",
    screening: "Flattening margin",
    assessment: "Assessment",
    hybridPlan: "Hybrid estimate",
    notIndicated: "Not indicated",
    screeningValue: "Flattening margin value",
    suitabilityGte: "Within guide range (>= 39.00)",
    bestTargetPower: "Target-Power Cap",
    targetExplainer:
      "The target power is the maximum within the manufacturer's published limit - capped where the flattening margin reaches its 39.00 minimum (Margin = Flat K + Target Power). A deeper target power would over-flatten the cornea, risking high corneal pressure, SPK and poor lens wear. A large spectacle residual reflects a flat cornea, not a calculator limit - reducing it would need a steeper cornea, not a deeper target power.",
    fittingCaption:
      "When the recommended 1st trial lens (BOC STD or BOC TD) is applied and assessed under fluorescein, a correct fit should resemble the image: the lens well-centred on the cornea, with a defined central treatment zone and an even mid-peripheral ring. Use it as the reference for an ideal initial fit.",
    hybridContext: (
      label: string,
      screen: string,
      shortfall: string,
      residual: string,
    ) =>
      `${label}: margin ${screen} (${shortfall} D below 39.00); residual myopia ${residual} D.`,
  },
};

export type Dict = typeof en;

/**
 * Vietnamese strings. Clinical product names (BOC STD / TD / HD), the OD/OS
 * Latin abbreviations, "Ortho-K", "fluorescein", "SPK", "HVID" and "K" are
 * kept as-is — they are used untranslated in Vietnamese optometry practice.
 */
const vi: Dict = {
  appTitle: "Máy tính điểm khởi đầu",
  printTitle: "Tóm tắt điểm khởi đầu Ortho-K SEED BOC",
  appSubtitle: "Công cụ chọn kính ban đầu",
  educationalBadge: "Chỉ dùng cho mục đích giáo dục",
  reportDate: "Ngày báo cáo",

  instructionsTitle: "Hướng dẫn",
  step1Label: "BƯỚC 1",
  step2Label: "BƯỚC 2",
  step1: [
    { t: "Nhập dữ liệu đo giác mạc — K dẹt và K cong theo " },
    { t: "mm hoặc đi-ốp", b: true },
    {
      t: " — sau đó chọn đường kính gần nhất (dựa trên 95% HVID).",
    },
  ] as Seg[],
  step2: [
    { t: "Nhập dữ liệu khúc xạ kính gọng, sau đó nhấn " },
    { t: "Tính toán", b: true },
    { t: " để xem các kính khởi đầu từ hướng dẫn." },
  ] as Seg[],

  keratometryTitle: "Đo giác mạc",
  refractionTitle: "Khúc xạ",

  unitDioptre: "Đi-ốp",

  flatK: "K dẹt",
  flatKAxis: "Trục K dẹt",
  steepK: "K cong",
  steepKAxis: "Trục K cong",
  closestDiameter: "Đường kính gần nhất",
  hvid: "HVID",
  recommendedDiameterLabel: (d: string) => `Theo hướng dẫn: ${d}`,
  eccentricity: "Độ lệch tâm",
  eHigh: "Cao",
  eNormal: "Bình thường",
  showOptionalFields: "Hiện trường tùy chọn (trục · độ lệch tâm)",
  hideOptionalFields: "Ẩn trường tùy chọn",
  fromHvid: "HVID",
  fromEccentricity: (cat: string) => `e: ${cat}`,
  fittingCurveBasis: "Cơ sở đường cong lắp",
  averageK: "K trung bình",

  rightEye: "mắt phải",
  leftEye: "mắt trái",
  bothEyes: "mắt phải và mắt trái",
  reOd: "MP · OD",
  leOs: "MT · OS",
  reShort: "MP",
  leShort: "MT",

  unitMismatch: (other: string, current: string) =>
    `Các số đo này trông giống giá trị ${other}, nhưng đơn vị đang được đặt là ${current}.`,
  switchUnit: (other: string) =>
    `Chuyển sang ${other} — giữ nguyên các số này`,
  cmpLess: "nhỏ hơn",
  cmpGreater: "lớn hơn",
  validation: (cmp: string, eyes: string) =>
    `K dẹt không được ${cmp} K cong — vui lòng kiểm tra giá trị nhập của ${eyes}.`,

  sphere: "Cầu",
  cylinder: "Trụ",
  axis: "Trục",
  va: "Thị lực",
  visualAcuity: "Thị lực",
  refractionAxis: "Trục khúc xạ",

  conversionTitle: "Thông tin đo giác mạc — Đi-ốp",
  fittingCurveD: "Đường cong lắp (D)",

  screeningTableTitle: "Trong phạm vi lắp kính của nhà sản xuất",
  screeningRow: "Biên độ dẹt hoá",
  suitability: "Trong phạm vi hướng dẫn",
  reason: "Lý do",
  screeningHead: "K dẹt nhất − Công suất mục tiêu",
  yes: "Có",
  no: "Không",

  amendInputs: "Chỉnh sửa dữ liệu",
  inputsLocked: "Dữ liệu đã khóa — chạm để chỉnh sửa và tính lại.",
  calculate: "Tính toán",

  trialLensResults: "Kết quả điểm khởi đầu",
  printPage: "In trang",
  downloadPdf: "Tải PDF",

  firstTrialLens: "Kính khởi đầu (theo hướng dẫn)",
  fittingCurve: "Đường cong lắp",
  targetPower: "Công suất mục tiêu",
  diameter: "Đường kính",
  outOfRange: "Ngoài phạm vi",
  notEntered: "Chưa nhập",
  suitable: "Phù hợp",
  notSuitable: "Không phù hợp",
  noDataEye: "Chưa nhập dữ liệu cho mắt này.",

  fittingReferenceTitle: "Tham chiếu lắp kính",
  fittingReferenceCaption: [
    { t: "Khi " },
    { t: "kính thử thứ 1", b: true },
    {
      t: " được khuyến nghị — BOC STD hoặc BOC TD — được đặt lên mắt và đánh giá dưới fluorescein, một ca lắp đúng sẽ giống với mẫu hình minh họa: kính định tâm tốt trên giác mạc, có vùng điều trị trung tâm rõ ràng và vòng giữa-ngoại vi đều. Dùng hình ảnh này làm tham chiếu cho ca lắp ban đầu lý tưởng.",
    },
  ] as Seg[],

  hybridTitle: "Công cụ hỗ trợ điểm khởi đầu kết hợp",
  hybridIntro:
    "Dành cho các trường hợp bị giới hạn bởi biên độ — mỗi kính BOC được lắp ở mức tối đa mà nó có thể điều chỉnh; phần còn lại được bù bằng kính gọng bổ sung tại trục K cong.",
  hybridCtxScreening: "Biên độ dẹt hoá",
  hybridCtxMid: (shortfall: string) =>
    ` — thấp hơn ngưỡng tối thiểu 39.00 là ${shortfall} D. Cận thị còn lại `,
  hybridCtxEnd: ".",
  hybridNotLimited:
    "Không bị giới hạn bởi biên độ — không cần ước lượng kết hợp.",
  spectacleTopup: "Bổ sung bằng kính gọng",
  orthoKTargetPower: "Công suất mục tiêu Ortho-K",
  toricLensCylinder: "Trụ kính Toric",
  notOrderable: "Không thể đặt",
  hybridPlanSpherical: "Ước lượng kết hợp · Cầu",
  hybridPlanToric: "Ước lượng kết hợp · Toric",
  hybridGlassesCautionTitle: "Trước khi dùng ước lượng kính gọng bổ sung",
  hybridGlassesCaution: [
    {
      t: "Các giá trị bổ sung bằng kính gọng được cung cấp chỉ là ước tính sơ bộ và không nên dùng làm đơn kính cuối cùng. ",
    },
    { t: "Kết quả Ortho-K khác nhau giữa các bệnh nhân", b: true },
    {
      t: ", và việc dựa vào các tính toán ban đầu có thể dẫn đến quá hoặc thiếu điều chỉnh ngoài ý muốn. Chỉ cân nhắc kê đơn kính gọng bổ sung sau ",
    },
    { t: "tối thiểu 2 tuần đeo Ortho-K ổn định", b: true },
    {
      t: ", khi những thay đổi ở giác mạc đã ổn định. Luôn xác nhận công suất cuối cùng bằng phép đo khúc xạ trên kính cập nhật trước khi cấp kính.",
    },
  ] as Seg[],
  understandingTargetPower: "Tìm hiểu về giới hạn công suất mục tiêu",
  explainerP1: [
    { t: "" },
    { t: "Công suất mục tiêu", b: true },
    {
      t: " ortho-K hiển thị là mức tối đa trong giới hạn công bố của nhà sản xuất — không phải giới hạn của máy tính.",
    },
  ] as Seg[],
  explainerFormula: "Biên độ dẹt hoá = K dẹt (D) + Công suất mục tiêu",
  explainerP2: [
    {
      t: "Giác mạc chỉ có thể được làm dẹt cho đến khi biên độ dẹt hoá đạt ",
    },
    { t: "ngưỡng tối thiểu 39.00", b: true },
    { t: "; công suất mục tiêu được giới hạn đúng tại đó." },
  ] as Seg[],
  explainerWhyNotDeeper: "Tại sao không dùng công suất mục tiêu sâu hơn?",
  explainerP3: [
    {
      t: "Công suất mục tiêu sâu hơn (âm hơn) làm biên độ dẹt hoá tụt xuống dưới 39.00 — làm dẹt giác mạc quá mức. Quy tắc biên độ tồn tại để ngăn điều đó: làm dẹt quá mức có nguy cơ gây ",
    },
    {
      t: "áp lực giác mạc cao, SPK (viêm giác mạc chấm nông) và đeo kính kém",
      b: true,
    },
    {
      t: ". Công suất mục tiêu sâu hơn không mang lại điều chỉnh “miễn phí” — nó chỉ đưa ca lắp vào vùng không an toàn.",
    },
  ] as Seg[],
  explainerWhyGlasses: "Tại sao kính gọng phải gánh nhiều như vậy?",
  explainerP4: [
    { t: "Phần dư kính gọng lớn nghĩa là giác mạc " },
    { t: "dẹt", b: true },
    {
      t: " — không phải máy tính tính thiếu. Giác mạc dẹt (K dẹt thấp) có ít dư địa để làm dẹt thêm, nên phần ortho-K đảm nhận là nhỏ. Để giảm công suất kính gọng, bạn cần một ",
    },
    { t: "giác mạc cong hơn (K dẹt cao hơn)", b: true },
    { t: ", không phải công suất mục tiêu sâu hơn." },
  ] as Seg[],

  disclaimerTitle: "Miễn trừ trách nhiệm",
  disclaimerItems: [
    "Máy tính này là công cụ giáo dục và tham khảo dành cho các chuyên gia chăm sóc mắt. Nó giúp xác định điểm khởi đầu cho kính áp tròng và phải được sử dụng cùng với nhãn sản phẩm và hướng dẫn lắp kính của nhà sản xuất.",
    "Công cụ không chẩn đoán, sàng lọc, theo dõi, dự đoán hoặc xác định bất kỳ tình trạng mắt nào, và không ấn định thông số kính cuối cùng cho bất kỳ bệnh nhân nào.",
    "Đây là công cụ hỗ trợ, không thay thế cho đào tạo lâm sàng bài bản hoặc phán đoán của chính người hành nghề. Việc lựa chọn kính cuối cùng, đánh giá lắp kính và mọi quyết định lâm sàng vẫn thuộc trách nhiệm của chuyên gia chăm sóc mắt đủ chuyên môn, dựa trên phán đoán chuyên môn, khám lâm sàng, bản đồ giác mạc và phản ứng của bệnh nhân trong quá trình lắp. SEED Contact Lens (M) Sdn Bhd không kê đơn kính áp tròng.",
    "Kết quả chỉ là điểm khởi đầu được đề xuất và có thể không phù hợp với mọi bệnh nhân. Phạm vi kính dựa trên hướng dẫn do các nhà sản xuất công bố và có thể thay đổi, SEED không bảo đảm tính chính xác hoặc đầy đủ của kết quả. Vui lòng xác nhận thông số với SEED trước khi đặt hàng.",
  ],

  toggleDarkMode: "Bật/tắt chế độ tối",

  calc: {
    allWithinRange: "Tất cả thông số trong phạm vi.",
    outOfRange: "Ngoài phạm vi.",
    screeningBelow: (v: string) => `Biên độ dẹt hoá ${v} thấp hơn 39.00.`,
    stdFitOutside: (ft: string) =>
      `Đường cong lắp ${ft} D nằm ngoài phạm vi STD (39.00 đến 47.00 D).`,
    stdTpOutside: (tp: string, ft: string, max: string, min: string) =>
      `Công suất mục tiêu ${tp} D nằm ngoài phạm vi đặt hàng STD cho đường cong lắp ${ft} D (${max} đến ${min} D).`,
    stdCylOutside:
      "Trụ giác mạc nằm ngoài phạm vi STD (−0.25 đến −0.75 D).",
    hdTpOutside:
      "Công suất mục tiêu nằm ngoài phạm vi HD (−4.25 đến −8.00 D).",
    hdCylOutside:
      "Trụ giác mạc nằm ngoài phạm vi HD (−0.25 đến −0.75 D).",
    tdTpOutside: (tp: string) =>
      `Công suất mục tiêu ${tp} D nằm ngoài phạm vi TD (−1.00 D hoặc âm hơn).`,
    tdCylOutside: "Trụ nằm ngoài phạm vi TD (−1.00 đến −3.00 D).",
    notOrderableNote:
      "Giác mạc quá dẹt để đạt công suất ortho-K tối thiểu −1.00 D — không thể đặt kính; điều chỉnh hoàn toàn bằng kính gọng.",
    stdSphericalNote:
      "Kính cầu — chỉ điều chỉnh độ cầu; toàn bộ trụ giác mạc được bù bằng kính gọng bổ sung.",
    tdUnavailableNote: (cyl: string) =>
      `Trụ giác mạc ${cyl} D thấp hơn mức tối thiểu của BOC TD (−1.00 D) — giác mạc quá cầu để dùng kính toric; chỉ dùng BOC STD.`,
    toricFit: (cyl: string) => `Kính toric được lắp với trụ ${cyl} D`,
    toricFullyCorrected: (fit: string) =>
      `${fit} — trụ giác mạc được điều chỉnh hoàn toàn.`,
    toricResidual: (cyl: string) =>
      `${cyl} D trụ còn lại được bù bằng kính gọng bổ sung`,
    toricNoteClamped: (cornealCyl: string, fit: string, residual: string) =>
      `Trụ giác mạc ${cornealCyl} D vượt quá phạm vi BOC TD; ${fit} và ${residual}.`,
    toricNotePlain: (fit: string, residual: string) => `${fit}; ${residual}.`,
  },

  pdf: {
    detailedReport: "Báo cáo chi tiết",
    report: "Báo cáo",
    measurement: "Chỉ số đo",
    screening: "Biên độ dẹt hoá",
    assessment: "Đánh giá",
    hybridPlan: "Ước lượng kết hợp",
    notIndicated: "Không chỉ định",
    screeningValue: "Giá trị biên độ dẹt hoá",
    suitabilityGte: "Trong phạm vi hướng dẫn (>= 39.00)",
    bestTargetPower: "Giới hạn công suất mục tiêu",
    targetExplainer:
      "Công suất mục tiêu là mức tối đa trong giới hạn công bố của nhà sản xuất - được giới hạn tại nơi biên độ dẹt hoá đạt ngưỡng tối thiểu 39.00 (Biên độ = K dẹt + Công suất mục tiêu). Công suất mục tiêu sâu hơn sẽ làm dẹt giác mạc quá mức, gây nguy cơ áp lực giác mạc cao, SPK và đeo kính kém. Phần dư kính gọng lớn phản ánh giác mạc dẹt, không phải giới hạn của máy tính - để giảm nó cần một giác mạc cong hơn, không phải công suất mục tiêu sâu hơn.",
    fittingCaption:
      "Khi kính thử thứ 1 được khuyến nghị (BOC STD hoặc BOC TD) được đặt lên mắt và đánh giá dưới fluorescein, một ca lắp đúng sẽ giống với hình ảnh: kính định tâm tốt trên giác mạc, có vùng điều trị trung tâm rõ ràng và vòng giữa-ngoại vi đều. Dùng nó làm tham chiếu cho ca lắp ban đầu lý tưởng.",
    hybridContext: (
      label: string,
      screen: string,
      shortfall: string,
      residual: string,
    ) =>
      `${label}: biên độ ${screen} (thấp hơn 39.00 là ${shortfall} D); cận thị còn lại ${residual} D.`,
  },
};

/**
 * Indonesian strings. Clinical product names (BOC STD / TD / HD), the OD/OS
 * Latin abbreviations, "Ortho-K", "fluorescein", "SPK", "HVID", "toric" and
 * "K" are kept as-is — they are used untranslated in Indonesian optometry
 * practice.
 */
const id: Dict = {
  appTitle: "Kalkulator Titik Awal",
  printTitle: "Ringkasan Titik Awal Ortho-K SEED BOC",
  appSubtitle: "Alat Pemilihan Lensa Awal",
  educationalBadge: "Hanya untuk tujuan edukasi",
  reportDate: "Tanggal Laporan",

  instructionsTitle: "Petunjuk",
  step1Label: "LANGKAH 1",
  step2Label: "LANGKAH 2",
  step1: [
    { t: "Masukkan data keratometri — K Datar dan K Curam dalam " },
    { t: "mm atau dioptri", b: true },
    {
      t: " — lalu pilih diameter terdekat (berdasarkan 95% HVID).",
    },
  ] as Seg[],
  step2: [
    { t: "Masukkan data refraksi kacamata, lalu tekan " },
    { t: "Hitung", b: true },
    { t: " untuk melihat lensa titik awal dari panduan." },
  ] as Seg[],

  keratometryTitle: "Keratometri",
  refractionTitle: "Refraksi",

  unitDioptre: "Dioptri",

  flatK: "K Datar",
  flatKAxis: "Aksis K Datar",
  steepK: "K Curam",
  steepKAxis: "Aksis K Curam",
  closestDiameter: "Diameter Terdekat",
  hvid: "HVID",
  recommendedDiameterLabel: (d: string) => `Per panduan: ${d}`,
  eccentricity: "Eksentrisitas",
  eHigh: "Tinggi",
  eNormal: "Normal",
  showOptionalFields: "Tampilkan isian opsional (aksis · eksentrisitas)",
  hideOptionalFields: "Sembunyikan isian opsional",
  fromHvid: "HVID",
  fromEccentricity: (cat: string) => `e: ${cat}`,
  fittingCurveBasis: "Dasar Kurva Fitting",
  averageK: "K Rata-rata",

  rightEye: "mata kanan",
  leftEye: "mata kiri",
  bothEyes: "mata kanan dan kiri",
  reOd: "OD",
  leOs: "OS",
  reShort: "OD",
  leShort: "OS",

  unitMismatch: (other: string, current: string) =>
    `Pembacaan ini terlihat seperti nilai ${other}, tetapi satuannya diatur ke ${current}.`,
  switchUnit: (other: string) =>
    `Beralih ke ${other} — pertahankan angka ini`,
  cmpLess: "lebih kecil",
  cmpGreater: "lebih besar",
  validation: (cmp: string, eyes: string) =>
    `K Datar tidak boleh ${cmp} dari K Curam — silakan periksa entri ${eyes}.`,

  sphere: "Sferis",
  cylinder: "Silinder",
  axis: "Aksis",
  va: "Visus",
  visualAcuity: "Ketajaman Penglihatan",
  refractionAxis: "Aksis Refraksi",

  conversionTitle: "Informasi Keratometri — Dioptri",
  fittingCurveD: "Kurva Fitting (D)",

  screeningTableTitle: "Dalam rentang fitting produsen",
  screeningRow: "Margin pendataran",
  suitability: "Dalam rentang panduan",
  reason: "Alasan",
  screeningHead: "K Terdatar − Daya Target",
  yes: "Ya",
  no: "Tidak",

  amendInputs: "Ubah Data",
  inputsLocked: "Data terkunci — ketuk untuk mengedit dan menghitung ulang.",
  calculate: "Hitung",

  trialLensResults: "Output Titik Awal",
  printPage: "Cetak Halaman",
  downloadPdf: "Unduh PDF",

  firstTrialLens: "Lensa titik awal (per panduan)",
  fittingCurve: "Kurva Fitting",
  targetPower: "Daya Target",
  diameter: "Diameter",
  outOfRange: "Di luar rentang",
  notEntered: "Belum dimasukkan",
  suitable: "Sesuai",
  notSuitable: "Tidak Sesuai",
  noDataEye: "Tidak ada data untuk mata ini.",

  fittingReferenceTitle: "Referensi Fitting",
  fittingReferenceCaption: [
    { t: "Ketika " },
    { t: "lensa coba ke-1", b: true },
    {
      t: " yang direkomendasikan — BOC STD atau BOC TD — dipasang dan dinilai di bawah fluorescein, fitting yang benar akan menyerupai pola yang ditunjukkan: lensa terpusat dengan baik pada kornea, dengan zona perawatan sentral yang jelas dan cincin mid-perifer yang merata. Gunakan gambar ini sebagai referensi untuk fitting awal yang ideal.",
    },
  ] as Seg[],

  hybridTitle: "Alat bantu titik awal hibrida",
  hybridIntro:
    "Untuk kandidat yang dibatasi margin — setiap lensa BOC dipasang pada maksimum yang dapat dikoreksinya; sisanya ditanggung oleh tambahan kacamata pada aksis K Curam.",
  hybridCtxScreening: "Margin pendataran",
  hybridCtxMid: (shortfall: string) =>
    ` — ${shortfall} D di bawah minimum 39.00. Miopia sisa `,
  hybridCtxEnd: ".",
  hybridNotLimited:
    "Tidak dibatasi margin — tidak perlu estimasi hibrida.",
  spectacleTopup: "Tambahan Kacamata",
  orthoKTargetPower: "Daya Target Ortho-K",
  toricLensCylinder: "Silinder Lensa Toric",
  notOrderable: "Tidak dapat dipesan",
  hybridPlanSpherical: "Estimasi Hibrida · Sferis",
  hybridPlanToric: "Estimasi Hibrida · Toric",
  hybridGlassesCautionTitle: "Sebelum Menggunakan Estimasi Tambahan Kacamata",
  hybridGlassesCaution: [
    {
      t: "Nilai tambahan kacamata yang diberikan adalah perkiraan awal dan tidak boleh digunakan sebagai resep akhir. ",
    },
    { t: "Hasil Ortho-K bervariasi antar pasien", b: true },
    {
      t: ", dan mengandalkan perhitungan awal dapat menyebabkan koreksi berlebih atau kurang yang tidak diinginkan. Pertimbangkan untuk meresepkan tambahan kacamata hanya setelah ",
    },
    { t: "minimal 2 minggu pemakaian Ortho-K yang stabil", b: true },
    {
      t: ", ketika perubahan kornea sudah mereda. Selalu konfirmasikan daya akhir dengan over-refraction terbaru sebelum memberikan kacamata.",
    },
  ] as Seg[],
  understandingTargetPower: "Memahami Batas Daya Target",
  explainerP1: [
    { t: "" },
    { t: "Daya target", b: true },
    {
      t: " ortho-K yang ditampilkan adalah maksimum dalam batas yang dipublikasikan produsen — bukan batas kalkulator.",
    },
  ] as Seg[],
  explainerFormula: "Margin pendataran = K Datar (D) + Daya Target",
  explainerP2: [
    {
      t: "Kornea hanya dapat didatarkan hingga margin pendataran mencapai ",
    },
    { t: "minimum 39.00", b: true },
    { t: "; daya target dibatasi tepat di titik itu." },
  ] as Seg[],
  explainerWhyNotDeeper: "Mengapa tidak daya target yang lebih dalam?",
  explainerP3: [
    {
      t: "Daya target yang lebih dalam (lebih minus) menurunkan margin pendataran di bawah 39.00 — mendatarkan kornea secara berlebihan. Aturan margin ada untuk mencegah hal itu: pendataran berlebihan berisiko menyebabkan ",
    },
    {
      t: "tekanan kornea tinggi, SPK (superficial punctate keratitis), dan pemakaian lensa yang buruk",
      b: true,
    },
    {
      t: ". Daya target yang lebih dalam tidak memberikan koreksi “gratis” — ia hanya membawa fitting ke wilayah yang tidak aman.",
    },
  ] as Seg[],
  explainerWhyGlasses: "Mengapa kacamata menanggung begitu banyak?",
  explainerP4: [
    { t: "Sisa kacamata yang besar berarti kornea " },
    { t: "datar", b: true },
    {
      t: " — bukan karena kalkulator kurang. Kornea datar (K Datar rendah) memiliki sedikit ruang untuk didatarkan lebih lanjut, sehingga porsi ortho-K kecil. Untuk mengurangi daya kacamata, Anda memerlukan ",
    },
    { t: "kornea yang lebih curam (K Datar lebih tinggi)", b: true },
    { t: ", bukan daya target yang lebih dalam." },
  ] as Seg[],

  disclaimerTitle: "Penafian",
  disclaimerItems: [
    "Kalkulator ini merupakan alat edukasi dan referensi untuk praktisi perawatan mata. Alat ini membantu menentukan titik awal untuk lensa kontak dan harus digunakan bersama pelabelan produk dan panduan fitting dari produsen.",
    "Alat ini tidak mendiagnosis, menyaring, memantau, memprediksi, atau menentukan kondisi okular apa pun, dan tidak menetapkan spesifikasi lensa akhir untuk pasien mana pun.",
    "Ini adalah alat bantu, bukan pengganti pelatihan klinis yang tepat atau penilaian praktisi sendiri. Pemilihan lensa akhir, penilaian fitting, dan semua keputusan klinis tetap menjadi tanggung jawab praktisi perawatan mata yang memenuhi syarat, berdasarkan penilaian profesional, pemeriksaan klinis, topografi kornea, dan respons pasien selama fitting. SEED Contact Lens (M) Sdn Bhd tidak meresepkan lensa kontak.",
    "Hasilnya hanya merupakan titik awal yang disarankan dan mungkin tidak cocok untuk setiap pasien. Rentang lensa berasal dari panduan yang diterbitkan produsen dan dapat berubah, dan SEED tidak menjamin keakuratan atau kelengkapan hasilnya. Mohon konfirmasi parameter dengan SEED sebelum memesan.",
  ],

  toggleDarkMode: "Alihkan mode gelap",

  calc: {
    allWithinRange: "Semua parameter dalam rentang.",
    outOfRange: "Di luar rentang.",
    screeningBelow: (v: string) => `Margin pendataran ${v} di bawah 39.00.`,
    stdFitOutside: (ft: string) =>
      `Kurva fitting ${ft} D berada di luar rentang STD (39.00 hingga 47.00 D).`,
    stdTpOutside: (tp: string, ft: string, max: string, min: string) =>
      `Daya target ${tp} D berada di luar rentang pemesanan STD untuk kurva fitting ${ft} D (${max} hingga ${min} D).`,
    stdCylOutside:
      "Silinder kornea di luar rentang STD (−0.25 hingga −0.75 D).",
    hdTpOutside:
      "Daya target di luar rentang HD (−4.25 hingga −8.00 D).",
    hdCylOutside:
      "Silinder kornea di luar rentang HD (−0.25 hingga −0.75 D).",
    tdTpOutside: (tp: string) =>
      `Daya target ${tp} D berada di luar rentang TD (−1.00 D atau lebih minus).`,
    tdCylOutside: "Silinder di luar rentang TD (−1.00 hingga −3.00 D).",
    notOrderableNote:
      "Kornea terlalu datar untuk mencapai daya ortho-K minimum −1.00 D — lensa tidak dapat dipesan; koreksi penuh dengan kacamata.",
    stdSphericalNote:
      "Lensa sferis — hanya mengoreksi sferis; seluruh silinder kornea ditanggung oleh tambahan kacamata.",
    tdUnavailableNote: (cyl: string) =>
      `Silinder kornea ${cyl} D di bawah minimum BOC TD (−1.00 D) — kornea terlalu sferis untuk lensa toric; hanya BOC STD.`,
    toricFit: (cyl: string) => `Lensa toric dipasang pada silinder ${cyl} D`,
    toricFullyCorrected: (fit: string) =>
      `${fit} — silinder kornea dikoreksi sepenuhnya.`,
    toricResidual: (cyl: string) =>
      `${cyl} D silinder sisa ditanggung oleh tambahan kacamata`,
    toricNoteClamped: (cornealCyl: string, fit: string, residual: string) =>
      `Silinder kornea ${cornealCyl} D melampaui rentang BOC TD; ${fit} dan ${residual}.`,
    toricNotePlain: (fit: string, residual: string) => `${fit}; ${residual}.`,
  },

  pdf: {
    detailedReport: "Laporan terperinci",
    report: "Laporan",
    measurement: "Pengukuran",
    screening: "Margin pendataran",
    assessment: "Penilaian",
    hybridPlan: "Estimasi Hibrida",
    notIndicated: "Tidak diindikasikan",
    screeningValue: "Nilai margin pendataran",
    suitabilityGte: "Dalam rentang panduan (>= 39.00)",
    bestTargetPower: "Batas Daya Target",
    targetExplainer:
      "Daya target adalah maksimum dalam batas yang dipublikasikan produsen - dibatasi pada titik di mana margin pendataran mencapai minimum 39.00 (Margin = K Datar + Daya Target). Daya target yang lebih dalam akan mendatarkan kornea secara berlebihan, berisiko menyebabkan tekanan kornea tinggi, SPK, dan pemakaian lensa yang buruk. Sisa kacamata yang besar mencerminkan kornea yang datar, bukan batas kalkulator - menguranginya memerlukan kornea yang lebih curam, bukan daya target yang lebih dalam.",
    fittingCaption:
      "Ketika lensa coba ke-1 yang direkomendasikan (BOC STD atau BOC TD) dipasang dan dinilai di bawah fluorescein, fitting yang benar akan menyerupai gambar: lensa terpusat dengan baik pada kornea, dengan zona perawatan sentral yang jelas dan cincin mid-perifer yang merata. Gunakan sebagai referensi untuk fitting awal yang ideal.",
    hybridContext: (
      label: string,
      screen: string,
      shortfall: string,
      residual: string,
    ) =>
      `${label}: margin ${screen} (${shortfall} D di bawah 39.00); miopia sisa ${residual} D.`,
  },
};

/**
 * Japanese strings. Clinical product names (BOC STD / TD / HD), the OD/OS
 * Latin abbreviations, "SPK" and "HVID" are kept as-is — they are used
 * untranslated in Japanese optometry practice. "Ortho-K" is rendered
 * オルソK, keratometry ケラトメトリー, and "K" stays Latin.
 */
const ja: Dict = {
  appTitle: "スターティングポイント計算ツール",
  printTitle: "SEED BOC オルソK スターティングポイント要約",
  appSubtitle: "初期レンズ選択ツール",
  educationalBadge: "教育目的のみ",
  reportDate: "レポート日付",

  instructionsTitle: "操作手順",
  step1Label: "ステップ 1",
  step2Label: "ステップ 2",
  step1: [
    { t: "ケラトメトリーデータを入力します — フラットKとスティープKを" },
    { t: "mm またはジオプター", b: true },
    {
      t: " で入力し、最も近い直径（HVID の 95% に基づく）を選択します。",
    },
  ] as Seg[],
  step2: [
    { t: "眼鏡の屈折データを入力し、" },
    { t: "計算", b: true },
    { t: " を押すとガイドに基づくスターティングポイントのレンズが表示されます。" },
  ] as Seg[],

  keratometryTitle: "ケラトメトリー",
  refractionTitle: "屈折",

  unitDioptre: "ジオプター",

  flatK: "フラットK",
  flatKAxis: "フラットK 軸",
  steepK: "スティープK",
  steepKAxis: "スティープK 軸",
  closestDiameter: "最も近い直径",
  hvid: "HVID",
  recommendedDiameterLabel: (d: string) => `ガイド基準: ${d}`,
  eccentricity: "離心率",
  eHigh: "高",
  eNormal: "標準",
  showOptionalFields: "任意項目を表示 (軸 · 離心率)",
  hideOptionalFields: "任意項目を非表示",
  fromHvid: "HVID",
  fromEccentricity: (cat: string) => `e: ${cat}`,
  fittingCurveBasis: "フィッティングカーブの基準",
  averageK: "平均K",

  rightEye: "右眼",
  leftEye: "左眼",
  bothEyes: "右眼と左眼",
  reOd: "右眼 · OD",
  leOs: "左眼 · OS",
  reShort: "右眼",
  leShort: "左眼",

  unitMismatch: (other: string, current: string) =>
    `これらの測定値は ${other} の値のようですが、単位は ${current} に設定されています。`,
  switchUnit: (other: string) =>
    `${other} に切り替える — これらの数値を保持`,
  cmpLess: "小さい",
  cmpGreater: "大きい",
  validation: (cmp: string, eyes: string) =>
    `フラットKがスティープKより${cmp}ようです — ${eyes}の入力をご確認ください。`,

  sphere: "球面",
  cylinder: "円柱",
  axis: "軸",
  va: "視力",
  visualAcuity: "視力",
  refractionAxis: "屈折軸",

  conversionTitle: "ケラトメトリー情報 — ジオプター",
  fittingCurveD: "フィッティングカーブ (D)",

  screeningTableTitle: "メーカーのフィッティング範囲内",
  screeningRow: "フラット化マージン",
  suitability: "ガイド範囲内",
  reason: "理由",
  screeningHead: "最もフラットなK − 目標度数",
  yes: "はい",
  no: "いいえ",

  amendInputs: "入力を修正",
  inputsLocked: "入力はロックされています — タップして編集・再計算します。",
  calculate: "計算",

  trialLensResults: "スターティングポイント出力",
  printPage: "ページを印刷",
  downloadPdf: "PDF をダウンロード",

  firstTrialLens: "スターティングポイントレンズ（ガイド基準）",
  fittingCurve: "フィッティングカーブ",
  targetPower: "目標度数",
  diameter: "直径",
  outOfRange: "範囲外",
  notEntered: "未入力",
  suitable: "適合",
  notSuitable: "不適合",
  noDataEye: "この眼のデータが入力されていません。",

  fittingReferenceTitle: "フィッティングリファレンス",
  fittingReferenceCaption: [
    { t: "推奨される" },
    { t: "第1トライアルレンズ", b: true },
    {
      t: "（BOC STD または BOC TD）を装用し、フルオレセイン下で評価した場合、正しいフィッティングは図に示すパターンに似ているはずです。レンズが角膜上で良好にセンタリングされ、明確な中央トリートメントゾーンと均一な中間周辺リングが見られます。この画像を理想的な初期フィッティングの基準としてご使用ください。",
    },
  ] as Seg[],

  hybridTitle: "ハイブリッド スターティングポイント補助",
  hybridIntro:
    "マージンにより制限される症例向け — 各 BOC レンズは矯正できる最大限までフィッティングされ、残余はスティープK軸での眼鏡による追加矯正で補われます。",
  hybridCtxScreening: "フラット化マージン",
  hybridCtxMid: (shortfall: string) =>
    ` — 39.00 の最小値を ${shortfall} D 下回っています。残余近視 `,
  hybridCtxEnd: "。",
  hybridNotLimited:
    "マージンによる制限なし — ハイブリッド推定は不要です。",
  spectacleTopup: "眼鏡による追加矯正",
  orthoKTargetPower: "オルソK 目標度数",
  toricLensCylinder: "トーリックレンズ円柱",
  notOrderable: "発注不可",
  hybridPlanSpherical: "ハイブリッド推定 · 球面",
  hybridPlanToric: "ハイブリッド推定 · トーリック",
  hybridGlassesCautionTitle: "眼鏡による追加矯正の推定を使用する前に",
  hybridGlassesCaution: [
    {
      t: "提供される眼鏡による追加矯正の値は暫定的な目安であり、最終的な処方として使用すべきではありません。",
    },
    { t: "オルソKの結果は患者によって異なり", b: true },
    {
      t: "、初期の計算に頼ると意図しない過矯正または低矯正を招くおそれがあります。眼鏡による追加矯正の処方は、",
    },
    { t: "安定したオルソK装用を最低2週間続けた後", b: true },
    {
      t: "、角膜の変化が落ち着いてから検討してください。処方前には必ず、最新のオーバーレフラクションで最終度数を確認してください。",
    },
  ] as Seg[],
  understandingTargetPower: "目標度数の上限について",
  explainerP1: [
    { t: "" },
    { t: "目標度数", b: true },
    {
      t: " として表示されるオルソKの値は、メーカーが公表する限界内の最大値であり、計算ツールの限界ではありません。",
    },
  ] as Seg[],
  explainerFormula: "フラット化マージン = フラットK (D) + 目標度数",
  explainerP2: [
    {
      t: "角膜は、フラット化マージンが",
    },
    { t: "39.00 の最小値", b: true },
    { t: "に達するまでしか平坦化できません。目標度数はちょうどその点で制限されます。" },
  ] as Seg[],
  explainerWhyNotDeeper: "なぜより深い目標度数にしないのですか？",
  explainerP3: [
    {
      t: "より深い（よりマイナスの）目標度数はフラット化マージンを 39.00 未満に下げ、角膜を過度に平坦化します。マージンのルールはそれを防ぐために存在します。過度の平坦化は、",
    },
    {
      t: "高い角膜圧、SPK（点状表層角膜炎）、レンズ装用不良",
      b: true,
    },
    {
      t: "のリスクを伴います。より深い目標度数で矯正量が「無償で」増えるわけではなく、フィッティングを安全でない領域へ移すだけです。",
    },
  ] as Seg[],
  explainerWhyGlasses: "なぜ眼鏡がこれほど多くを負担するのですか？",
  explainerP4: [
    { t: "眼鏡の残余が大きいということは、角膜が" },
    { t: "平坦", b: true },
    {
      t: "であることを意味し、計算ツールが不足したわけではありません。平坦な角膜（低いフラットK）はさらに平坦化する余地がほとんどないため、オルソKが担う割合は小さくなります。眼鏡度数を減らすには、より深い目標度数ではなく、",
    },
    { t: "よりスティープな角膜（より高いフラットK）", b: true },
    { t: "が必要です。" },
  ] as Seg[],

  disclaimerTitle: "免責事項",
  disclaimerItems: [
    "本計算ツールは、眼科医療従事者向けの教育および参照用ツールです。コンタクトレンズの出発点を検討するのを支援するものであり、メーカーの製品表示およびフィッティングガイドと併せてご使用ください。",
    "本ツールは、いかなる眼科的状態の診断、スクリーニング、モニタリング、予測、または判定を行うものではなく、また、いかなる患者に対しても最終的なレンズ仕様を定めるものではありません。",
    "本ツールは補助的なツールであり、適切な臨床訓練や医療従事者ご自身の判断に代わるものではありません。最終的なレンズの選択、フィッティング評価、およびすべての臨床判断は、専門的判断、臨床検査、角膜トポグラフィー、およびフィッティング中の患者の反応に基づき、資格を有する眼科医療従事者の責任において行われます。SEED Contact Lens (M) Sdn Bhd はコンタクトレンズを処方するものではありません。",
    "本ツールの出力はあくまで推奨される出発点であり、すべての患者に適するとは限りません。レンズのレンジは各メーカーが公表するガイドに基づいており、変更される可能性があります。SEED は出力の正確性や完全性を保証しません。ご注文前に必ず SEED にパラメータをご確認ください。",
  ],

  toggleDarkMode: "ダークモードの切り替え",

  calc: {
    allWithinRange: "すべてのパラメータが範囲内です。",
    outOfRange: "範囲外です。",
    screeningBelow: (v: string) =>
      `フラット化マージン ${v} が 39.00 を下回っています。`,
    stdFitOutside: (ft: string) =>
      `フィッティングカーブ ${ft} D は STD の範囲（39.00〜47.00 D）外です。`,
    stdTpOutside: (tp: string, ft: string, max: string, min: string) =>
      `目標度数 ${tp} D は、フィッティングカーブ ${ft} D の STD 発注範囲（${max}〜${min} D）外です。`,
    stdCylOutside:
      "角膜円柱が STD の範囲（−0.25〜−0.75 D）外です。",
    hdTpOutside: "目標度数が HD の範囲（−4.25〜−8.00 D）外です。",
    hdCylOutside: "角膜円柱が HD の範囲（−0.25〜−0.75 D）外です。",
    tdTpOutside: (tp: string) =>
      `目標度数 ${tp} D は TD の範囲（−1.00 D 以上のマイナス）外です。`,
    tdCylOutside: "円柱が TD の範囲（−1.00〜−3.00 D）外です。",
    notOrderableNote:
      "角膜が平坦すぎてオルソKの最小度数 −1.00 D に達しません — レンズは発注できません。完全な矯正は眼鏡で行います。",
    stdSphericalNote:
      "球面レンズ — 球面のみを矯正します。角膜円柱の全量は眼鏡による追加矯正で補われます。",
    tdUnavailableNote: (cyl: string) =>
      `角膜円柱 ${cyl} D は BOC TD の最小値（−1.00 D）を下回っています — 角膜が球面に近すぎてトーリックレンズには適しません。BOC STD のみとなります。`,
    toricFit: (cyl: string) => `トーリックレンズを円柱 ${cyl} D でフィッティング`,
    toricFullyCorrected: (fit: string) =>
      `${fit} — 角膜円柱は完全に矯正されました。`,
    toricResidual: (cyl: string) =>
      `残余円柱 ${cyl} D は眼鏡による追加矯正で補われます`,
    toricNoteClamped: (cornealCyl: string, fit: string, residual: string) =>
      `角膜円柱 ${cornealCyl} D は BOC TD の範囲を超えています。${fit}、${residual}。`,
    toricNotePlain: (fit: string, residual: string) => `${fit}。${residual}。`,
  },

  pdf: {
    detailedReport: "詳細レポート",
    report: "レポート",
    measurement: "測定値",
    screening: "フラット化マージン",
    assessment: "評価",
    hybridPlan: "ハイブリッド推定",
    notIndicated: "適用外",
    screeningValue: "フラット化マージン値",
    suitabilityGte: "ガイド範囲内 (>= 39.00)",
    bestTargetPower: "目標度数の上限",
    targetExplainer:
      "目標度数はメーカーが公表する限界内の最大値であり、フラット化マージンが 39.00 の最小値に達する点で制限されます（マージン = フラットK + 目標度数）。より深い目標度数は角膜を過度に平坦化し、高い角膜圧、SPK、レンズ装用不良のリスクを伴います。眼鏡の残余が大きいことは角膜が平坦であることを反映しており、計算ツールの限界ではありません。残余を減らすにはより深い目標度数ではなく、よりスティープな角膜が必要です。",
    fittingCaption:
      "推奨される第1トライアルレンズ（BOC STD または BOC TD）を装用し、フルオレセイン下で評価した場合、正しいフィッティングは画像に似ているはずです。レンズが角膜上で良好にセンタリングされ、明確な中央トリートメントゾーンと均一な中間周辺リングが見られます。理想的な初期フィッティングの基準としてご使用ください。",
    hybridContext: (
      label: string,
      screen: string,
      shortfall: string,
      residual: string,
    ) =>
      `${label}: マージン ${screen}（39.00 を ${shortfall} D 下回る）、残余近視 ${residual} D。`,
  },
};

export const STRINGS: Record<Lang, Dict> = { en, vi, id, ja };

/** Format the report date in the locale matching the language. */
export function formatDate(lang: Lang): string {
  const locale =
    lang === "vi"
      ? "vi-VN"
      : lang === "id"
        ? "id-ID"
        : lang === "ja"
          ? "ja-JP"
          : "en-GB";
  return new Date().toLocaleDateString(locale, {
    day: "2-digit",
    month: lang === "vi" ? "2-digit" : "short",
    year: "numeric",
  });
}

interface LangValue {
  lang: Lang;
  t: Dict;
}

const LangCtx = createContext<LangValue>({ lang: "en", t: en });

export function LangProvider({
  lang,
  children,
}: {
  lang: Lang;
  children: ReactNode;
}) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return (
    <LangCtx.Provider value={{ lang, t: STRINGS[lang] }}>
      {children}
    </LangCtx.Provider>
  );
}

/** The string dictionary for the active language. */
export function useT(): Dict {
  return useContext(LangCtx).t;
}

/** The active language code. */
export function useLang(): Lang {
  return useContext(LangCtx).lang;
}

/** Render a paragraph of `Seg` runs, applying `bold` to bold runs. */
export function Rich({ segs, bold }: { segs: Seg[]; bold: string }) {
  return (
    <>
      {segs.map((s, i) =>
        s.b ? (
          <strong key={i} className={bold}>
            {s.t}
          </strong>
        ) : (
          <span key={i}>{s.t}</span>
        ),
      )}
    </>
  );
}
