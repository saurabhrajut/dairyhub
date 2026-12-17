"use client";

// Labelled diagrams for every Lab Equipments entry: outside view + inside
// parts with leader lines. Inline SVG, no external assets, mobile-safe
// (scroll wrapper, labels in fixed side columns so nothing is clipped).

type Art =
  | "chamber" | "jar" | "analyzer" | "balance" | "meter" | "centrifuge"
  | "hood" | "glassware" | "butyrometer" | "lactometer" | "thermometer"
  | "titration" | "soxhlet" | "kjeldahl" | "distillation" | "digester"
  | "alcohol" | "microscope" | "stirrer" | "bath" | "pump" | "shower"
  | "petri" | "loop" | "kit" | "swab" | "syringe" | "clipper"
  | "colony" | "refractometer" | "texture" | "viscometer";

interface Spec {
  title: string;
  art: Art;
  color: string;
  parts: string[]; // 6 labels: 3 left (top→bottom), 3 right (top→bottom)
  caption: string;
}

const SPECS: Record<string, Spec> = {
  "alcohol_test_apparatus": {
    "title": "Alcohol Test Apparatus",
    "art": "alcohol",
    "color": "#f59e0b",
    "parts": [
      "Alcohol reservoir",
      "Measuring pipette",
      "Mixing tube",
      "Milk sample",
      "Clot observation",
      "Drain / waste"
    ],
    "caption": "Equal volumes of milk and 68% alcohol are mixed; visible clots or flakes indicate developed acidity / poor heat stability."
  },
  "anaerobic_jar": {
    "title": "Anaerobic Jar",
    "art": "jar",
    "color": "#0ea5e9",
    "parts": [
      "Sealing lid + clamp",
      "O-ring gasket",
      "Gas-generating sachet",
      "Catalyst (palladium)",
      "Petri plates inside",
      "Anaerobic indicator"
    ],
    "caption": "The sealed jar with a gas sachet removes oxygen so anaerobes can grow; the indicator confirms anaerobic conditions."
  },
  "aas": {
    "title": "Atomic Absorption Spectrophotometer (AAS)",
    "art": "analyzer",
    "color": "#6366f1",
    "parts": [
      "Hollow-cathode lamp",
      "Flame / graphite furnace",
      "Nebuliser + spray chamber",
      "Monochromator",
      "Detector",
      "Readout / software"
    ],
    "caption": "Atoms in the flame absorb element-specific light; absorbance is proportional to concentration of metals like Ca, Zn, Pb."
  },
  "autoclave": {
    "title": "Autoclave",
    "art": "chamber",
    "color": "#14b8a6",
    "parts": [
      "Pressure gauge",
      "Safety valve",
      "Lid + gasket seal",
      "Steam chamber",
      "Load basket",
      "Heater + water level"
    ],
    "caption": "Saturated steam at 121 °C and 15 psi for 15 minutes sterilises media and glassware; never open while pressurised."
  },
  "balance": {
    "title": "Weighing Balance",
    "art": "balance",
    "color": "#64748b",
    "parts": [
      "Draft shield",
      "Weighing pan",
      "Load cell (inside)",
      "Level bubble",
      "Display",
      "Tare / calibration keys"
    ],
    "caption": "The load cell converts force to an electrical signal; keep the balance level, draft-free and calibrated with standard weights."
  },
  "bod_incubator": {
    "title": "BOD Incubator",
    "art": "chamber",
    "color": "#f43f5e",
    "parts": [
      "Temperature controller",
      "Inner chamber",
      "Shelves with BOD bottles",
      "Cooling + heating unit",
      "Door gasket",
      "Display (20 °C typical)"
    ],
    "caption": "Holds samples at a constant 20 °C for the 5-day BOD test; both heating and cooling keep temperature stable."
  },
  "butyrometers": {
    "title": "Butyrometer (Gerber)",
    "art": "butyrometer",
    "color": "#f59e0b",
    "parts": [
      "Graduated stem",
      "Fat column reading",
      "Bulb chamber",
      "Acid + milk + amyl alcohol",
      "Rubber stopper",
      "Centrifuge (1100 rpm)"
    ],
    "caption": "Sulphuric acid digests milk protein and centrifugation separates fat into the graduated stem for direct % reading."
  },
  "centrifuge": {
    "title": "Centrifuge Machine",
    "art": "centrifuge",
    "color": "#d946ef",
    "parts": [
      "Lid with safety lock",
      "Rotor",
      "Sample tubes (balanced)",
      "Motor (inside)",
      "Speed / timer control",
      "Brake"
    ],
    "caption": "High-speed rotation separates phases by density; always balance tubes opposite each other and wait for full stop."
  },
  "cod_digester": {
    "title": "COD Digestion Apparatus",
    "art": "digester",
    "color": "#ea580c",
    "parts": [
      "Heating block",
      "Digestion vials",
      "Reflux caps / condensers",
      "Temperature controller",
      "Timer",
      "Fume extraction"
    ],
    "caption": "Samples digest with dichromate at about 150 °C for 2 hours; the oxygen consumed gives the COD value."
  },
  "colony_counter": {
    "title": "Colony Counter",
    "art": "colony",
    "color": "#22c55e",
    "parts": [
      "Magnifying lens",
      "Petri plate",
      "Wolffhuegel grid",
      "LED backlight",
      "Counting probe",
      "Digital counter"
    ],
    "caption": "Backlit grid and probe counting avoid double-counting colonies; count plates with 30–300 colonies for SPC."
  },
  "conductivity_meter": {
    "title": "Conductivity Meter",
    "art": "meter",
    "color": "#06b6d4",
    "parts": [
      "Display",
      "Conductivity cell / probe",
      "Sample beaker",
      "Temperature sensor",
      "Calibration (KCl std.)",
      "Cell constant setting"
    ],
    "caption": "Measures how well water conducts current, indicating dissolved salts; calibrate with standard KCl solution."
  },
  "desiccator": {
    "title": "Desiccator",
    "art": "jar",
    "color": "#a16207",
    "parts": [
      "Lid with greased rim",
      "Perforated plate",
      "Crucibles / samples",
      "Silica gel desiccant",
      "Vacuum tap (some types)",
      "Dry air inside"
    ],
    "caption": "Silica gel keeps air dry so hot crucibles cool without absorbing moisture before accurate weighing."
  },
  "distillation_unit": {
    "title": "Distillation Unit",
    "art": "distillation",
    "color": "#0284c7",
    "parts": [
      "Boiler / flask",
      "Heater",
      "Condenser (water in/out)",
      "Distillate outlet",
      "Collection vessel",
      "Level sensor"
    ],
    "caption": "Water is boiled and condensed to give distilled water free of dissolved salts for reagents and media."
  },
  "ftir": {
    "title": "FTIR Milk Analyzer",
    "art": "analyzer",
    "color": "#7c3aed",
    "parts": [
      "IR source",
      "Interferometer",
      "Sample cell (flow-through)",
      "Detector",
      "Spectrum",
      "Fat / protein / lactose result"
    ],
    "caption": "Infrared absorption spectrum of milk predicts fat, protein, lactose and solids in under a minute."
  },
  "fume_hood": {
    "title": "Fume Hood",
    "art": "hood",
    "color": "#475569",
    "parts": [
      "Exhaust duct + fan",
      "Sash window",
      "Work surface",
      "Acid / solvent bottles",
      "Airflow monitor",
      "Baffle slots"
    ],
    "caption": "Air is drawn away from the operator and exhausted outside; keep the sash at the marked height while working."
  },
  "gc": {
    "title": "Gas Chromatograph (GC)",
    "art": "analyzer",
    "color": "#0891b2",
    "parts": [
      "Carrier gas cylinder",
      "Injector port",
      "Capillary column (oven)",
      "Detector (FID/TCD)",
      "Chromatogram",
      "Autosampler"
    ],
    "caption": "Volatile compounds travel through the column at different rates and are detected as separate peaks."
  },
  "glassware": {
    "title": "Laboratory Glassware",
    "art": "glassware",
    "color": "#38bdf8",
    "parts": [
      "Beaker",
      "Conical flask",
      "Volumetric flask",
      "Measuring cylinder",
      "Pipette",
      "Burette"
    ],
    "caption": "Volumetric glassware (flask, pipette, burette) is calibrated for accurate volumes; beakers are for mixing only."
  },
  "glassware_washer": {
    "title": "Glassware Washer",
    "art": "chamber",
    "color": "#0d9488",
    "parts": [
      "Spray arms",
      "Racks for glassware",
      "Detergent dosing",
      "Heater (wash / rinse)",
      "Door with window",
      "Drain + filters"
    ],
    "caption": "Programmed wash, rinse and hot-air drying cycles clean glassware consistently and reduce manual washing."
  },
  "hplc": {
    "title": "HPLC System",
    "art": "analyzer",
    "color": "#2563eb",
    "parts": [
      "Solvent reservoirs",
      "High-pressure pump",
      "Injector / autosampler",
      "C18 column",
      "UV detector",
      "Chromatogram (software)"
    ],
    "caption": "High pressure pushes solvent through the column; compounds separate and are quantified by the detector."
  },
  "oven": {
    "title": "Hot Air Oven",
    "art": "chamber",
    "color": "#f97316",
    "parts": [
      "Temperature controller",
      "Heating elements",
      "Shelves",
      "Circulation fan",
      "Door gasket",
      "Vent"
    ],
    "caption": "Dry heat at 160–180 °C sterilises glassware and dries samples for moisture / total solids estimation."
  },
  "incubator": {
    "title": "Incubator",
    "art": "chamber",
    "color": "#fb7185",
    "parts": [
      "Thermostat / controller",
      "Inner chamber",
      "Shelves with plates",
      "Heater",
      "Glass inner door",
      "Display (37 °C typical)"
    ],
    "caption": "Maintains constant temperature for microbial growth; avoid frequent door opening to keep temperature stable."
  },
  "inoculating_loop": {
    "title": "Inoculating Loop",
    "art": "loop",
    "color": "#16a34a",
    "parts": [
      "Loop (nichrome / plastic)",
      "Handle",
      "Flame sterilisation",
      "Agar plate streak",
      "Cooling before use",
      "Single-use type"
    ],
    "caption": "Flame the loop red-hot, cool it, then streak; disposable sterile loops avoid flaming and cross-contamination."
  },
  "kjeldahl_apparatus": {
    "title": "Kjeldahl Apparatus",
    "art": "kjeldahl",
    "color": "#b45309",
    "parts": [
      "Digestion block (acid)",
      "Digestion tubes",
      "Distillation unit",
      "Condenser",
      "Receiver flask (boric acid)",
      "Titration for nitrogen"
    ],
    "caption": "Digestion converts protein nitrogen to ammonium; distillation and titration give nitrogen, multiplied by 6.38 for milk protein."
  },
  "lactometer": {
    "title": "Lactometer",
    "art": "lactometer",
    "color": "#3b82f6",
    "parts": [
      "Graduated stem (CLR)",
      "Milk surface reading",
      "Float bulb",
      "Lead shot weight",
      "Sample cylinder",
      "Temperature correction"
    ],
    "caption": "The float sinks according to milk density; read the corrected lactometer reading (CLR) at eye level for SNF calculation."
  },
  "laf": {
    "title": "Laminar Air Flow (LAF)",
    "art": "hood",
    "color": "#059669",
    "parts": [
      "HEPA filter",
      "Blower",
      "Laminar airflow",
      "Work zone",
      "UV lamp",
      "Sash / front opening"
    ],
    "caption": "HEPA-filtered air flows in parallel streams over the work zone, keeping plating and inoculation contamination-free."
  },
  "magnetic_stirrer": {
    "title": "Magnetic Stirrer with Hot Plate",
    "art": "stirrer",
    "color": "#8b5cf6",
    "parts": [
      "Hot plate",
      "Flask with liquid",
      "Magnetic stir bar",
      "Speed control",
      "Temperature control",
      "Motor + magnet (inside)"
    ],
    "caption": "A rotating magnet spins the stir bar for even mixing and heating; retrieve the bar with a magnet retriever."
  },
  "media_preparation_unit": {
    "title": "Media Preparation Unit",
    "art": "chamber",
    "color": "#65a30d",
    "parts": [
      "Pressure vessel",
      "Heating jacket",
      "Stirrer",
      "Temperature probe",
      "Dispensing nozzle",
      "Control panel"
    ],
    "caption": "Heats, sterilises and dispenses culture media at controlled temperature, ready for pouring plates."
  },
  "melting_point_apparatus": {
    "title": "Melting Point Apparatus",
    "art": "meter",
    "color": "#db2777",
    "parts": [
      "Heating block",
      "Capillary tubes",
      "Magnifier / camera",
      "Temperature display",
      "Ramp control",
      "Sample (fat)"
    ],
    "caption": "Slow controlled heating shows the exact temperature at which fat in the capillary tube melts completely."
  },
  "microscope": {
    "title": "Microscope",
    "art": "microscope",
    "color": "#10b981",
    "parts": [
      "Eyepiece",
      "Objective lenses",
      "Stage + slide",
      "Condenser + diaphragm",
      "Light source",
      "Focus knobs"
    ],
    "caption": "Objectives magnify the specimen and the eyepiece magnifies further; clean lenses only with lens tissue."
  },
  "milk_analyzer": {
    "title": "Milk Analyzer",
    "art": "analyzer",
    "color": "#334155",
    "parts": [
      "Sample inlet",
      "Measuring cell (ultrasonic/IR)",
      "Pump + tubing",
      "Display (Fat/SNF)",
      "Printer / output",
      "Cleaning solution"
    ],
    "caption": "A small milk sample gives fat, SNF, protein, lactose and added water within a minute; daily calibration is essential."
  },
  "moisture_analyzer": {
    "title": "Moisture Analyzer",
    "art": "balance",
    "color": "#ca8a04",
    "parts": [
      "Halogen heater (lid)",
      "Sample pan",
      "Balance (inside)",
      "Display (% moisture)",
      "Temperature setting",
      "Draft shield"
    ],
    "caption": "Halogen heating dries the sample while the balance tracks weight loss to calculate moisture percentage."
  },
  "furnace": {
    "title": "Muffle Furnace",
    "art": "chamber",
    "color": "#dc2626",
    "parts": [
      "Insulated chamber",
      "Heating elements",
      "Crucibles inside",
      "Door",
      "Temperature controller",
      "Exhaust vent"
    ],
    "caption": "Temperatures up to about 550 °C burn off organic matter, leaving ash for mineral estimation."
  },
  "petri_plates": {
    "title": "Petri Plates",
    "art": "petri",
    "color": "#22c55e",
    "parts": [
      "Lid",
      "Agar medium",
      "Base plate",
      "Colonies",
      "Stack for incubation",
      "Sterile pack"
    ],
    "caption": "Sterile plates hold solid agar medium for isolating and counting colonies; incubate inverted to avoid condensation drip."
  },
  "ph_meter": {
    "title": "pH Meter",
    "art": "meter",
    "color": "#84cc16",
    "parts": [
      "Display",
      "Glass electrode",
      "Reference junction",
      "Sample beaker",
      "Calibration buffers",
      "Temperature probe"
    ],
    "caption": "The glass electrode develops a voltage proportional to hydrogen-ion activity; calibrate with pH 4, 7 and 9.2 buffers."
  },
  "rancidity_meter": {
    "title": "Rancidity Meter",
    "art": "analyzer",
    "color": "#9333ea",
    "parts": [
      "Sample chamber",
      "Sensor",
      "Display",
      "Fat / ghee sample",
      "Calibration",
      "Result (FFA / peroxide)"
    ],
    "caption": "Rapid sensor-based estimation of free fatty acids / oxidation helps judge fat and ghee freshness."
  },
  "rapid_kits": {
    "title": "Rapid Bacterial Detection Kits",
    "art": "kit",
    "color": "#16a34a",
    "parts": [
      "Test strip / cassette",
      "Sample well",
      "Control line",
      "Test line",
      "Buffer bottle",
      "Result in minutes"
    ],
    "caption": "Antigen–antibody reaction on the strip gives a visible line within minutes for quick screening."
  },
  "refractometer": {
    "title": "Refractometer",
    "art": "refractometer",
    "color": "#0ea5e9",
    "parts": [
      "Prism + cover plate",
      "Sample drop",
      "Eyepiece / display",
      "Scale (Brix / RI)",
      "Light source",
      "Temperature compensation"
    ],
    "caption": "Refractive index of the sample shifts the light boundary on the scale, indicating dissolved solids / purity."
  },
  "refrigerator": {
    "title": "Refrigerator / Deep Freezer",
    "art": "chamber",
    "color": "#60a5fa",
    "parts": [
      "Compressor (inside)",
      "Evaporator coils",
      "Shelves",
      "Thermostat",
      "Door gasket",
      "Temperature display"
    ],
    "caption": "Cold storage slows microbial growth; monitor and record temperature daily for samples, media and cultures."
  },
  "safety_shower": {
    "title": "Safety Shower & Eyewash",
    "art": "shower",
    "color": "#16a34a",
    "parts": [
      "Shower head",
      "Pull handle",
      "Eyewash bowls",
      "Push plate",
      "Drain",
      "Weekly test tag"
    ],
    "caption": "Emergency flushing for chemical splashes; test weekly and keep the area around it always clear."
  },
  "soxhlet_apparatus": {
    "title": "Soxhlet Apparatus",
    "art": "soxhlet",
    "color": "#d97706",
    "parts": [
      "Condenser (water in/out)",
      "Extraction chamber",
      "Thimble with sample",
      "Siphon tube",
      "Boiling flask (solvent)",
      "Heating mantle"
    ],
    "caption": "Solvent repeatedly siphons over the sample, extracting fat into the flask for gravimetric estimation."
  },
  "spectrophotometer": {
    "title": "Colorimeter / Spectrophotometer",
    "art": "analyzer",
    "color": "#4f46e5",
    "parts": [
      "Light source",
      "Monochromator / filter",
      "Cuvette with sample",
      "Detector",
      "Absorbance display",
      "Blank reference"
    ],
    "caption": "Absorbance at a selected wavelength is proportional to concentration (Beer–Lambert law); always run a blank."
  },
  "surface_swab_kits": {
    "title": "Surface Swab Kits",
    "art": "swab",
    "color": "#0d9488",
    "parts": [
      "Sterile swab",
      "Transport tube",
      "Neutralising buffer",
      "Template area",
      "Label",
      "Lab culture"
    ],
    "caption": "Swabbing a defined surface area checks cleaning effectiveness; neutraliser stops sanitiser carry-over."
  },
  "syringe_filters": {
    "title": "Syringe Filters",
    "art": "syringe",
    "color": "#0284c7",
    "parts": [
      "Syringe",
      "Filter membrane (0.22 µm)",
      "Housing",
      "Filtered sample out",
      "Luer lock",
      "Sterile pack"
    ],
    "caption": "Membrane filtration sterilises heat-sensitive liquids and removes particles before HPLC analysis."
  },
  "texture_analyzer": {
    "title": "Texture Analyzer",
    "art": "texture",
    "color": "#7c2d12",
    "parts": [
      "Load cell",
      "Probe",
      "Sample platform",
      "Motorised arm",
      "Force–distance graph",
      "Software"
    ],
    "caption": "A probe compresses or penetrates the sample while force is recorded, measuring hardness and firmness."
  },
  "thermometer": {
    "title": "Thermometer",
    "art": "thermometer",
    "color": "#ef4444",
    "parts": [
      "Sensor probe / bulb",
      "Graduated scale",
      "Display (digital)",
      "Milk / sample",
      "Calibration point",
      "Protective case"
    ],
    "caption": "Accurate temperature reading is critical for pasteurisation and incubation; verify against a reference thermometer."
  },
  "titration_setup": {
    "title": "Titration Setup",
    "art": "titration",
    "color": "#7c3aed",
    "parts": [
      "Burette (titrant)",
      "Stopcock",
      "Conical flask (analyte)",
      "Indicator colour change",
      "Stand + clamp",
      "Meniscus reading"
    ],
    "caption": "Titrant is added dropwise to the endpoint colour change; read the meniscus at eye level for accurate volume."
  },
  "turbidity_meter": {
    "title": "Turbidity Meter",
    "art": "analyzer",
    "color": "#0891b2",
    "parts": [
      "Light source",
      "Sample vial",
      "Detector at 90°",
      "Display (NTU)",
      "Calibration standard",
      "Blank (clear water)"
    ],
    "caption": "Scattered light from suspended particles is measured in NTU to judge water clarity."
  },
  "uv_cabinet": {
    "title": "UV Cabinet",
    "art": "chamber",
    "color": "#6d28d9",
    "parts": [
      "UV lamp (254 nm)",
      "Chamber",
      "Tray / plates",
      "Door with safety switch",
      "Timer",
      "Warning label"
    ],
    "caption": "UV light surface-sterilises the cabinet interior; never expose skin or eyes while the lamp is on."
  },
  "vacuum_pump": {
    "title": "Vacuum Pump",
    "art": "pump",
    "color": "#475569",
    "parts": [
      "Motor",
      "Pump head",
      "Vacuum gauge",
      "Inlet (to filter flask)",
      "Exhaust",
      "Oil / diaphragm"
    ],
    "caption": "Creates vacuum for filtration and degassing; use a trap flask to protect the pump from liquids."
  },
  "vainer_clipper": {
    "title": "Vainer Clipper",
    "art": "clipper",
    "color": "#b45309",
    "parts": [
      "Cutting blades",
      "Handle",
      "Milk pouch sample",
      "Sealed pouch edge",
      "Spring",
      "Stainless body"
    ],
    "caption": "Cuts milk pouches cleanly for sampling without spillage or contamination of the sample."
  },
  "viscometer": {
    "title": "Viscometer",
    "art": "viscometer",
    "color": "#0369a1",
    "parts": [
      "Spindle",
      "Sample beaker",
      "Motor head",
      "Display (cP)",
      "Temperature bath",
      "Speed setting"
    ],
    "caption": "Torque needed to rotate the spindle in the sample gives viscosity in centipoise; control temperature strictly."
  },
  "vortex_mixer": {
    "title": "Vortex Mixer",
    "art": "stirrer",
    "color": "#db2777",
    "parts": [
      "Rubber cup head",
      "Test tube",
      "Motor (inside)",
      "Speed control",
      "Base",
      "Touch / continuous switch"
    ],
    "caption": "Rapid circular motion creates a vortex that mixes tube contents in seconds."
  },
  "water_bath": {
    "title": "Water Bath",
    "art": "bath",
    "color": "#06b6d4",
    "parts": [
      "Water level",
      "Heating element",
      "Thermostat",
      "Rack with tubes",
      "Display",
      "Lid / rings"
    ],
    "caption": "Heated water gives gentle, uniform temperature for tests like phosphatase and incubation of tubes."
  }
};

export const LAB_EQUIPMENT_DIAGRAM_IDS = Object.keys(SPECS);

// Anchor points (x,y) on the drawing for the 6 leader lines, per art type.
const ANCHORS: Record<Art, [number, number][]> = {
  chamber: [[300, 52], [272, 105], [320, 140], [368, 52], [368, 120], [368, 215]],
  jar: [[300, 55], [268, 95], [320, 150], [340, 80], [360, 190], [320, 215]],
  analyzer: [[285, 80], [320, 115], [300, 160], [360, 80], [360, 140], [340, 205]],
  balance: [[275, 70], [320, 140], [320, 185], [365, 70], [360, 205], [300, 225]],
  meter: [[300, 70], [355, 130], [360, 200], [345, 95], [285, 110], [320, 225]],
  centrifuge: [[320, 60], [320, 120], [290, 145], [365, 170], [360, 205], [320, 230]],
  hood: [[320, 45], [320, 95], [320, 150], [275, 180], [365, 120], [320, 215]],
  glassware: [[272, 150], [305, 130], [335, 110], [360, 150], [300, 70], [368, 80]],
  butyrometer: [[320, 55], [320, 105], [320, 165], [345, 140], [320, 215], [365, 200]],
  lactometer: [[320, 50], [320, 110], [320, 175], [320, 215], [360, 150], [365, 90]],
  thermometer: [[335, 80], [305, 120], [320, 210], [360, 170], [300, 60], [365, 225]],
  titration: [[320, 60], [320, 150], [320, 215], [350, 195], [275, 100], [365, 120]],
  soxhlet: [[320, 55], [320, 125], [320, 155], [345, 150], [320, 215], [320, 240]],
  kjeldahl: [[290, 150], [290, 190], [350, 110], [365, 160], [360, 215], [320, 240]],
  distillation: [[290, 150], [290, 205], [350, 95], [365, 175], [360, 220], [320, 70]],
  digester: [[320, 140], [300, 110], [340, 95], [365, 180], [360, 215], [320, 60]],
  alcohol: [[290, 70], [320, 110], [345, 160], [320, 195], [365, 130], [360, 225]],
  microscope: [[300, 55], [320, 120], [320, 175], [320, 205], [360, 230], [365, 150]],
  stirrer: [[320, 120], [320, 95], [320, 140], [360, 195], [365, 220], [320, 180]],
  bath: [[290, 110], [320, 200], [365, 80], [320, 140], [360, 215], [275, 70]],
  pump: [[300, 140], [340, 120], [365, 80], [285, 90], [360, 170], [320, 215]],
  shower: [[320, 50], [345, 110], [320, 175], [365, 200], [320, 235], [275, 90]],
  petri: [[320, 95], [320, 140], [320, 170], [340, 135], [365, 200], [275, 220]],
  loop: [[300, 80], [345, 150], [285, 190], [330, 215], [365, 110], [360, 235]],
  kit: [[320, 130], [320, 175], [335, 105], [335, 140], [275, 210], [365, 90]],
  swab: [[300, 80], [340, 140], [340, 195], [275, 160], [360, 220], [365, 95]],
  syringe: [[320, 70], [320, 150], [320, 180], [320, 215], [365, 120], [275, 235]],
  clipper: [[320, 90], [345, 170], [300, 200], [275, 130], [360, 215], [320, 240]],
  colony: [[320, 70], [320, 150], [320, 175], [320, 205], [365, 130], [360, 225]],
  refractometer: [[320, 95], [320, 125], [360, 175], [320, 205], [275, 70], [365, 225]],
  texture: [[320, 60], [320, 140], [320, 215], [365, 110], [360, 190], [320, 240]],
  viscometer: [[320, 150], [320, 205], [320, 80], [365, 110], [320, 235], [365, 175]],
};

function Artwork({ art, c }: { art: Art; c: string }) {
  const body = { fill: "#f8fafc", stroke: c, strokeWidth: 2.5 } as const;
  const inner = { fill: c, opacity: 0.16, stroke: c, strokeWidth: 1.5 } as const;
  const solid = { fill: c } as const;
  const line = { stroke: c, strokeWidth: 2.5, fill: "none", strokeLinecap: "round" } as const;
  switch (art) {
    case "chamber":
      return (<g>
        <rect x={262} y={38} width={116} height={200} rx={12} {...body} />
        <rect x={276} y={78} width={88} height={140} rx={8} {...inner} />
        {[115, 150, 185].map((y) => <line key={y} x1={280} y1={y} x2={360} y2={y} stroke={c} strokeWidth={2} />)}
        <rect x={276} y={48} width={52} height={20} rx={4} {...solid} opacity={0.85} />
        <circle cx={352} cy={58} r={7} {...inner} />
        <rect x={356} y={105} width={7} height={46} rx={3} {...solid} />
        <rect x={285} y={96} width={26} height={16} rx={3} {...inner} />
        <rect x={325} y={131} width={26} height={16} rx={3} {...inner} />
        <rect x={300} y={166} width={26} height={16} rx={3} {...inner} />
      </g>);
    case "jar":
      return (<g>
        <rect x={262} y={70} width={116} height={165} rx={16} {...body} />
        <rect x={256} y={48} width={128} height={26} rx={10} {...solid} opacity={0.85} />
        <line x1={266} y1={185} x2={374} y2={185} stroke={c} strokeWidth={2} />
        {[292, 320, 348].map((x) => <ellipse key={x} cx={x} cy={172} rx={13} ry={6} {...inner} />)}
        <path d="M278 232 q10 -14 20 0 q10 -14 20 0 q10 -14 20 0 q10 -14 20 0" {...line} opacity={0.6} />
        <circle cx={320} cy={120} r={16} {...inner} />
      </g>);
    case "analyzer":
      return (<g>
        <rect x={258} y={60} width={124} height={165} rx={12} {...body} />
        <rect x={272} y={74} width={96} height={44} rx={6} {...inner} />
        <path d="M280 105 L300 88 L318 100 L338 82 L358 96" {...line} />
        <circle cx={296} cy={150} r={13} {...inner} /><circle cx={344} cy={150} r={13} {...inner} />
        <path d="M296 150 L344 150" stroke={c} strokeWidth={2} strokeDasharray="4 3" />
        <rect x={272} y={182} width={96} height={30} rx={6} {...solid} opacity={0.18} />
        {[288, 308, 328, 348].map((x) => <circle key={x} cx={x} cy={197} r={5} {...solid} opacity={0.7} />)}
        <path d="M258 95 C235 95 235 140 252 165" {...line} opacity={0.6} />
        <path d="M382 95 C405 95 405 140 388 165" {...line} opacity={0.6} />
      </g>);
    case "balance":
      return (<g>
        <rect x={266} y={55} width={108} height={110} rx={10} {...inner} />
        <line x1={320} y1={55} x2={320} y2={165} stroke={c} strokeWidth={1.5} opacity={0.6} />
        <ellipse cx={320} cy={142} rx={34} ry={8} {...solid} opacity={0.8} />
        <rect x={312} y={118} width={16} height={20} rx={3} {...solid} opacity={0.5} />
        <rect x={256} y={165} width={128} height={62} rx={10} {...body} />
        <rect x={292} y={178} width={56} height={20} rx={4} {...solid} opacity={0.85} />
        {[292, 312, 332].map((x) => <circle key={x} cx={x + 8} cy={214} r={5} {...inner} />)}
      </g>);
    case "meter":
      return (<g>
        <rect x={262} y={48} width={92} height={150} rx={12} {...body} />
        <rect x={276} y={62} width={64} height={34} rx={5} {...solid} opacity={0.85} />
        {[282, 304, 326].map((x) => <circle key={x} cx={x + 6} cy={122} r={7} {...inner} />)}
        <circle cx={308} cy={152} r={12} {...inner} />
        <path d="M354 90 C385 90 385 130 372 158" {...line} />
        <line x1={372} y1={158} x2={372} y2={205} stroke={c} strokeWidth={4} strokeLinecap="round" />
        <path d="M338 185 L406 185 L398 232 L346 232 Z" {...inner} />
        <path d="M344 205 L400 205" stroke={c} strokeWidth={2} opacity={0.7} />
      </g>);
    case "centrifuge":
      return (<g>
        <rect x={258} y={78} width={124} height={150} rx={16} {...body} />
        <rect x={258} y={52} width={124} height={34} rx={14} {...solid} opacity={0.85} />
        <circle cx={320} cy={135} r={42} {...inner} />
        <circle cx={320} cy={135} r={9} {...solid} />
        {[0, 60, 120, 180, 240, 300].map((a) => {
          const r = (a * Math.PI) / 180;
          return <rect key={a} x={320 + Math.cos(r) * 30 - 6} y={135 + Math.sin(r) * 30 - 10} width={12} height={20} rx={5} {...solid} opacity={0.55} transform={`rotate(${a + 90} ${320 + Math.cos(r) * 30} ${135 + Math.sin(r) * 30})`} />;
        })}
        <rect x={282} y={196} width={76} height={18} rx={5} {...inner} />
      </g>);
    case "hood":
      return (<g>
        <path d="M292 42 L348 42 L362 78 L278 78 Z" {...solid} opacity={0.8} />
        <rect x={258} y={78} width={124} height={150} rx={8} {...body} />
        <rect x={270} y={90} width={100} height={92} rx={6} {...inner} />
        {[292, 320, 348].map((x) => <path key={x} d={`M${x} 100 L${x} 168 M${x - 6} 158 L${x} 170 L${x + 6} 158`} {...line} opacity={0.65} />)}
        <rect x={258} y={182} width={124} height={14} {...solid} opacity={0.7} />
        <rect x={286} y={204} width={68} height={18} rx={5} {...inner} />
      </g>);
    case "glassware":
      return (<g>
        <path d="M258 140 L262 215 L292 215 L296 140" {...inner} />
        <path d="M300 95 L300 130 L288 185 L288 215 L330 215 L330 185 L318 130 L318 95" {...inner} />
        <circle cx={348} cy={180} r={30} {...inner} /><rect x={341} y={105} width={14} height={48} {...inner} />
        <path d="M368 120 L368 215 L392 215 L392 120" {...inner} />
        {[140, 160, 180, 200].map((y) => <line key={y} x1={372} y1={y} x2={384} y2={y} stroke={c} strokeWidth={1.5} />)}
        <line x1={285} y1={55} x2={285} y2={120} stroke={c} strokeWidth={4} strokeLinecap="round" />
        <circle cx={285} cy={72} r={9} {...inner} />
        <line x1={372} y1={45} x2={372} y2={105} stroke={c} strokeWidth={5} strokeLinecap="round" />
      </g>);
    case "butyrometer":
      return (<g>
        <rect x={310} y={40} width={20} height={85} rx={8} {...inner} />
        {[58, 74, 90, 106].map((y) => <line key={y} x1={314} y1={y} x2={326} y2={y} stroke={c} strokeWidth={1.5} />)}
        <rect x={312} y={82} width={16} height={26} {...solid} opacity={0.75} />
        <path d="M310 125 C292 150 292 195 320 205 C348 195 348 150 330 125 Z" {...inner} />
        <path d="M300 168 C312 160 328 160 340 168 L336 192 C326 200 314 200 304 192 Z" {...solid} opacity={0.35} />
        <rect x={306} y={203} width={28} height={20} rx={6} {...solid} opacity={0.85} />
        <circle cx={368} cy={205} r={22} {...inner} /><circle cx={368} cy={205} r={5} {...solid} />
      </g>);
    case "lactometer":
      return (<g>
        <path d="M272 120 L368 120 L360 235 L280 235 Z" {...inner} />
        <path d="M276 150 L364 150" stroke={c} strokeWidth={2} opacity={0.7} />
        <rect x={314} y={38} width={12} height={95} rx={6} {...body} />
        {[55, 72, 89, 106, 123].map((y) => <line key={y} x1={317} y1={y} x2={326} y2={y} stroke={c} strokeWidth={1.5} />)}
        <ellipse cx={320} cy={168} rx={24} ry={34} {...body} />
        <circle cx={320} cy={212} r={11} {...solid} />
      </g>);
    case "thermometer":
      return (<g>
        <rect x={308} y={42} width={24} height={150} rx={12} {...body} />
        <rect x={316} y={95} width={8} height={92} {...solid} opacity={0.8} />
        <circle cx={320} cy={205} r={17} {...solid} opacity={0.85} />
        {[65, 90, 115, 140, 165].map((y) => <line key={y} x1={334} y1={y} x2={346} y2={y} stroke={c} strokeWidth={2} />)}
        <rect x={348} y={58} width={42} height={30} rx={6} {...inner} />
        <path d="M278 190 L362 190 L354 238 L286 238 Z" {...inner} opacity={0.6} />
      </g>);
    case "titration":
      return (<g>
        <line x1={272} y1={45} x2={272} y2={238} stroke={c} strokeWidth={4} />
        <rect x={252} y={232} width={90} height={10} rx={4} {...solid} opacity={0.8} />
        <line x1={272} y1={70} x2={312} y2={70} stroke={c} strokeWidth={3} />
        <rect x={308} y={42} width={24} height={108} rx={8} {...inner} />
        {[60, 80, 100, 120].map((y) => <line key={y} x1={312} y1={y} x2={324} y2={y} stroke={c} strokeWidth={1.5} />)}
        <circle cx={320} cy={156} r={7} {...solid} />
        <path d="M320 163 L320 178" stroke={c} strokeWidth={3} strokeLinecap="round" />
        <path d="M312 182 L312 196 L292 232 L348 232 L328 196 L328 182 Z" {...inner} />
        <path d="M300 218 L340 218 L348 232 L292 232 Z" {...solid} opacity={0.45} />
      </g>);
    case "soxhlet":
      return (<g>
        <rect x={304} y={36} width={32} height={78} rx={12} {...inner} />
        <path d="M312 48 q8 10 16 0 q-8 12 -16 22 q8 10 16 0" {...line} opacity={0.7} />
        <path d="M292 114 L348 114 L348 178 L292 178 Z" {...body} />
        <rect x={308} y={126} width={24} height={42} rx={6} {...solid} opacity={0.4} />
        <path d="M348 130 L362 130 L362 185 L340 200" {...line} />
        <circle cx={320} cy={212} r={27} {...inner} />
        <path d="M296 222 q24 12 48 0 l-4 14 q-20 8 -40 0 Z" {...solid} opacity={0.4} />
        <rect x={288} y={236} width={64} height={12} rx={5} {...solid} opacity={0.8} />
      </g>);
    case "kjeldahl":
      return (<g>
        <rect x={258} y={160} width={70} height={62} rx={10} {...solid} opacity={0.75} />
        {[276, 293, 310].map((x) => <rect key={x} x={x - 6} y={105} width={12} height={62} rx={6} {...inner} />)}
        <path d="M328 95 L352 95 L352 150" {...line} />
        <rect x={340} y={88} width={26} height={72} rx={11} {...inner} />
        <path d="M346 100 q7 9 14 0 q-7 11 -14 20 q7 9 14 0" {...line} opacity={0.7} />
        <path d="M352 160 L352 188 L338 222 L378 222 L364 188 L364 172" {...inner} />
        <path d="M344 210 L372 210 L378 222 L338 222 Z" {...solid} opacity={0.45} />
      </g>);
    case "distillation":
      return (<g>
        <circle cx={292} cy={180} r={36} {...inner} />
        <path d="M262 196 q30 16 60 0 l-6 20 q-24 10 -48 0 Z" {...solid} opacity={0.4} />
        <rect x={258} y={220} width={68} height={14} rx={6} {...solid} opacity={0.8} />
        <path d="M292 144 L292 100 L338 72" {...line} />
        <rect x={330} y={58} width={30} height={105} rx={13} {...inner} transform="rotate(28 345 110)" />
        <path d="M368 150 L368 185" stroke={c} strokeWidth={3} strokeLinecap="round" />
        <path d="M344 190 L392 190 L386 232 L350 232 Z" {...inner} />
        <circle cx={320} cy={66} r={8} {...solid} opacity={0.6} />
      </g>);
    case "digester":
      return (<g>
        <rect x={258} y={140} width={124} height={88} rx={12} {...body} />
        {[282, 306, 330, 354].map((x) => (<g key={x}>
          <rect x={x - 8} y={82} width={16} height={70} rx={7} {...inner} />
          <rect x={x - 10} y={72} width={20} height={14} rx={5} {...solid} opacity={0.8} />
        </g>))}
        <rect x={282} y={182} width={76} height={24} rx={6} {...inner} />
        <path d="M292 60 q6 -12 0 -22 M320 60 q6 -12 0 -22 M348 60 q6 -12 0 -22" {...line} opacity={0.55} />
      </g>);
    case "alcohol":
      return (<g>
        <path d="M262 60 L262 130 L306 130 L306 60" {...inner} />
        <path d="M266 92 L302 92" stroke={c} strokeWidth={2} opacity={0.7} />
        <line x1={330} y1={48} x2={330} y2={140} stroke={c} strokeWidth={5} strokeLinecap="round" />
        <circle cx={330} cy={82} r={11} {...inner} />
        <path d="M318 150 L318 168 L300 222 L356 222 L338 168 L338 150 Z" {...inner} />
        <path d="M308 200 L348 200 L356 222 L300 222 Z" {...solid} opacity={0.4} />
        {[316, 332, 344].map((x) => <circle key={x} cx={x} cy={192} r={4} {...solid} opacity={0.8} />)}
      </g>);
    case "microscope":
      return (<g>
        <rect x={288} y={42} width={20} height={42} rx={7} {...solid} opacity={0.85} transform="rotate(18 298 63)" />
        <path d="M306 78 L330 130" stroke={c} strokeWidth={13} strokeLinecap="round" />
        <circle cx={334} cy={138} r={13} {...solid} opacity={0.8} />
        {[318, 334, 350].map((x) => <rect key={x} x={x - 5} y={146} width={10} height={18} rx={3} {...solid} opacity={0.65} />)}
        <rect x={272} y={172} width={104} height={11} rx={4} {...solid} opacity={0.85} />
        <rect x={306} y={163} width={30} height={8} rx={3} {...inner} />
        <circle cx={321} cy={198} r={11} {...inner} />
        <path d="M352 130 C378 165 378 210 360 232" {...line} />
        <rect x={264} y={230} width={118} height={13} rx={6} {...solid} opacity={0.85} />
        <circle cx={366} cy={158} r={9} {...inner} />
      </g>);
    case "stirrer":
      return (<g>
        <path d="M292 62 L292 92 L274 152 L274 168 L366 168 L366 152 L348 92 L348 62" {...inner} />
        <path d="M282 138 L358 138 L366 152 L366 168 L274 168 L274 152 Z" {...solid} opacity={0.3} />
        <rect x={304} y={146} width={32} height={9} rx={4} {...solid} />
        <path d="M296 122 q24 12 48 0" {...line} opacity={0.6} />
        <rect x={262} y={168} width={116} height={58} rx={12} {...body} />
        <circle cx={296} cy={197} r={12} {...inner} /><circle cx={344} cy={197} r={12} {...inner} />
      </g>);
    case "bath":
      return (<g>
        <path d="M258 92 L382 92 L374 228 L266 228 Z" {...body} />
        <path d="M264 122 L376 122 L372 220 L268 220 Z" {...solid} opacity={0.22} />
        {[292, 320, 348].map((x) => (<g key={x}>
          <rect x={x - 8} y={62} width={16} height={92} rx={7} {...inner} />
          <rect x={x - 6} y={118} width={12} height={30} {...solid} opacity={0.4} />
        </g>))}
        <rect x={286} y={196} width={68} height={20} rx={6} {...inner} />
        <path d="M282 52 q6 -11 0 -20 M320 52 q6 -11 0 -20 M358 52 q6 -11 0 -20" {...line} opacity={0.5} />
      </g>);
    case "pump":
      return (<g>
        <rect x={262} y={118} width={82} height={92} rx={14} {...body} />
        <circle cx={303} cy={164} r={27} {...inner} />
        <circle cx={303} cy={164} r={8} {...solid} />
        {[0, 72, 144, 216, 288].map((a) => {
          const r = (a * Math.PI) / 180;
          return <line key={a} x1={303} y1={164} x2={303 + Math.cos(r) * 24} y2={164 + Math.sin(r) * 24} stroke={c} strokeWidth={4} strokeLinecap="round" opacity={0.7} />;
        })}
        <rect x={344} y={132} width={42} height={62} rx={10} {...inner} />
        <circle cx={365} cy={82} r={19} {...body} />
        <path d="M365 82 L376 70" stroke={c} strokeWidth={3} strokeLinecap="round" />
        <path d="M285 118 C285 92 262 92 252 78" {...line} />
        <rect x={258} y={210} width={132} height={13} rx={6} {...solid} opacity={0.8} />
      </g>);
    case "shower":
      return (<g>
        <line x1={320} y1={38} x2={320} y2={225} stroke={c} strokeWidth={6} />
        <path d="M292 52 L348 52 L338 72 L302 72 Z" {...solid} opacity={0.85} />
        {[300, 313, 327, 340].map((x) => <path key={x} d={`M${x} 80 l-3 16 M${x} 106 l-3 16`} stroke={c} strokeWidth={2.5} strokeLinecap="round" opacity={0.6} />)}
        <path d="M320 95 L352 118" stroke={c} strokeWidth={4} strokeLinecap="round" />
        <circle cx={356} cy={122} r={7} {...solid} />
        <ellipse cx={298} cy={178} rx={24} ry={10} {...inner} />
        <ellipse cx={344} cy={178} rx={24} ry={10} {...inner} />
        <rect x={352} y={196} width={34} height={12} rx={5} {...solid} opacity={0.8} />
        <rect x={282} y={228} width={76} height={10} rx={5} {...solid} opacity={0.7} />
      </g>);
    case "petri":
      return (<g>
        <ellipse cx={320} cy={102} rx={62} ry={17} {...inner} />
        <path d="M258 102 L258 122 Q320 140 382 122 L382 102" {...body} />
        <ellipse cx={320} cy={148} rx={58} ry={15} {...solid} opacity={0.3} />
        <path d="M262 148 L262 172 Q320 190 378 172 L378 148" {...body} />
        {[[292, 144], [322, 152], [348, 143], [308, 158], [338, 159]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} {...solid} opacity={0.85} />)}
        <ellipse cx={320} cy={205} rx={52} ry={13} {...inner} />
        <ellipse cx={320} cy={222} rx={52} ry={13} {...inner} />
      </g>);
    case "loop":
      return (<g>
        <circle cx={298} cy={78} r={17} {...line} />
        <line x1={310} y1={92} x2={352} y2={168} stroke={c} strokeWidth={5} strokeLinecap="round" />
        <rect x={340} y={152} width={17} height={62} rx={8} {...solid} opacity={0.8} transform="rotate(-28 348 183)" />
        <path d="M258 205 q14 -26 30 -6 q12 -24 28 -4 q14 -22 28 -2" {...line} opacity={0.85} />
        <ellipse cx={312} cy={222} rx={58} ry={14} {...inner} />
        <path d="M262 168 q8 -16 0 -28 q14 10 10 28 q12 -6 8 -20 q12 14 4 28 Z" {...solid} opacity={0.55} />
      </g>);
    case "kit":
      return (<g>
        <rect x={278} y={58} width={84} height={158} rx={14} {...body} />
        <rect x={296} y={76} width={48} height={72} rx={8} {...inner} />
        <line x1={304} y1={104} x2={336} y2={104} stroke={c} strokeWidth={6} strokeLinecap="round" />
        <line x1={304} y1={130} x2={336} y2={130} stroke={c} strokeWidth={6} strokeLinecap="round" opacity={0.55} />
        <ellipse cx={320} cy={182} rx={17} ry={11} {...inner} />
        <rect x={252} y={196} width={30} height={42} rx={8} {...inner} />
        <rect x={258} y={184} width={18} height={14} rx={4} {...solid} opacity={0.8} />
        <circle cx={368} cy={92} r={17} {...inner} />
        <path d="M368 80 L368 92 L377 98" {...line} />
      </g>);
    case "swab":
      return (<g>
        <line x1={296} y1={62} x2={330} y2={150} stroke={c} strokeWidth={4} strokeLinecap="round" />
        <ellipse cx={293} cy={54} rx={11} ry={17} {...inner} transform="rotate(-22 293 54)" />
        <rect x={322} y={130} width={40} height={104} rx={13} {...body} />
        <path d="M326 178 L358 178 L356 226 Q342 234 328 226 Z" {...solid} opacity={0.3} />
        <rect x={318} y={116} width={48} height={18} rx={7} {...solid} opacity={0.85} />
        <rect x={252} y={140} width={52} height={52} rx={6} {...inner} strokeDasharray="5 4" />
        <path d="M258 166 h40 M278 146 v40" stroke={c} strokeWidth={1.5} opacity={0.6} />
      </g>);
    case "syringe":
      return (<g>
        <rect x={302} y={42} width={36} height={78} rx={7} {...inner} />
        {[60, 78, 96].map((y) => <line key={y} x1={306} y1={y} x2={320} y2={y} stroke={c} strokeWidth={1.5} />)}
        <rect x={314} y={28} width={12} height={20} {...solid} opacity={0.8} />
        <rect x={292} y={118} width={56} height={14} rx={6} {...solid} opacity={0.8} />
        <circle cx={320} cy={162} r={27} {...body} />
        <circle cx={320} cy={162} r={17} {...inner} />
        <path d="M320 189 L320 208" stroke={c} strokeWidth={5} strokeLinecap="round" />
        {[306, 320, 334].map((x) => <path key={x} d={`M${x} 218 q5 9 0 14 q-5 -5 0 -14`} {...solid} opacity={0.7} />)}
      </g>);
    case "clipper":
      return (<g>
        <path d="M292 62 L348 62 L338 108 L302 108 Z" {...solid} opacity={0.85} />
        <path d="M302 108 L282 205 M338 108 L358 205" stroke={c} strokeWidth={11} strokeLinecap="round" />
        <circle cx={320} cy={128} r={9} {...body} />
        <path d="M296 158 q24 14 48 0" {...line} opacity={0.7} />
        <path d="M268 205 L300 205 L306 238 L262 238 Z" {...inner} />
        <path d="M266 220 L302 220" stroke={c} strokeWidth={2} opacity={0.7} />
      </g>);
    case "colony":
      return (<g>
        <rect x={262} y={118} width={116} height={104} rx={14} {...body} />
        <ellipse cx={320} cy={152} rx={46} ry={15} {...inner} />
        {[[298, 148], [322, 156], [342, 147], [312, 143]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4.5} {...solid} opacity={0.85} />)}
        <path d="M282 140 h76 M282 152 h76 M282 164 h76 M300 136 v32 M320 134 v36 M340 136 v32" stroke={c} strokeWidth={1} opacity={0.45} />
        <circle cx={320} cy={78} r={30} {...inner} />
        <line x1={342} y1={100} x2={366} y2={128} stroke={c} strokeWidth={7} strokeLinecap="round" />
        <rect x={292} y={192} width={56} height={20} rx={5} {...solid} opacity={0.85} />
      </g>);
    case "refractometer":
      return (<g>
        <path d="M282 78 L358 78 L348 128 L292 128 Z" {...body} />
        <rect x={296} y={90} width={48} height={24} rx={5} {...inner} />
        <path d="M320 52 q9 13 0 20 q-9 -7 0 -20" {...solid} opacity={0.75} />
        <path d="M300 128 L340 128 L352 205 L288 205 Z" {...inner} />
        <path d="M298 168 L344 158" stroke={c} strokeWidth={3} />
        <rect x={288} y={205} width={64} height={26} rx={8} {...solid} opacity={0.8} />
        <circle cx={320} cy={218} r={7} fill="#fff" opacity={0.9} />
      </g>);
    case "texture":
      return (<g>
        <rect x={272} y={42} width={96} height={34} rx={10} {...body} />
        <circle cx={320} cy={59} r={10} {...inner} />
        <line x1={320} y1={76} x2={320} y2={132} stroke={c} strokeWidth={6} />
        <path d="M296 132 L344 132 L334 158 L306 158 Z" {...solid} opacity={0.8} />
        <rect x={292} y={182} width={56} height={30} rx={8} {...inner} />
        <rect x={262} y={212} width={116} height={16} rx={6} {...solid} opacity={0.8} />
        <path d="M356 92 h34 v44 h-34 M362 128 L374 104 L384 118" {...line} opacity={0.7} />
        <path d="M320 158 L320 180 M310 170 L320 182 L330 170" {...line} opacity={0.7} />
      </g>);
    case "viscometer":
      return (<g>
        <rect x={272} y={48} width={96} height={58} rx={12} {...body} />
        <rect x={288} y={62} width={64} height={26} rx={5} {...solid} opacity={0.85} />
        <line x1={320} y1={106} x2={320} y2={168} stroke={c} strokeWidth={4} />
        <path d="M320 168 m-17 0 a17 10 0 1 0 34 0 a17 10 0 1 0 -34 0" {...line} />
        <path d="M278 158 L362 158 L354 232 L286 232 Z" {...inner} />
        <path d="M283 188 L357 188" stroke={c} strokeWidth={2} opacity={0.7} />
        <path d="M368 180 q10 14 0 24 M368 204 q-8 10 0 18" {...line} opacity={0.6} />
      </g>);
  }
}

const LEFT_Y = [62, 132, 202];
const RIGHT_Y = [62, 132, 202];

export function LabEquipmentDiagram({ id }: { id: string }) {
  const spec = SPECS[id];
  if (!spec) return null;
  const anchors = ANCHORS[spec.art];
  return (
    <figure className="my-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
      <figcaption className="mb-2 text-sm font-bold text-slate-800">
        {spec.title} — Outside View &amp; Inside Parts
      </figcaption>
      <div className="overflow-x-auto">
        <div className="min-w-[340px]">
          <svg viewBox="0 0 640 262" className="h-auto w-full max-w-[640px] text-slate-700" role="img" aria-label={`${spec.title} labelled diagram`}>
            <Artwork art={spec.art} c={spec.color} />
            {spec.parts.map((part, i) => {
              const left = i < 3;
              const y = left ? LEFT_Y[i] : RIGHT_Y[i - 3];
              const [ax, ay] = anchors[i];
              const lx = left ? 238 : 402;
              return (
                <g key={part}>
                  <line x1={lx} y1={y - 4} x2={ax} y2={ay} stroke="currentColor" strokeWidth={1} opacity={0.55} />
                  <circle cx={ax} cy={ay} r={3} fill={spec.color} />
                  <text x={left ? 234 : 406} y={y} textAnchor={left ? "end" : "start"} style={{ fontSize: 12.5, fill: "currentColor", fontWeight: 600 }}>
                    {part}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-slate-500">{spec.caption}</p>
    </figure>
  );
}
