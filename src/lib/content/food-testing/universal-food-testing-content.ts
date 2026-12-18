import { FoodTestItem } from "./types";

// Universal food testing SOPs added 2026-12-18: proximate, oils/fats, additives,
// contaminants, physical/sensory, shelf-life and packaging migration.
// Limits are intentionally product-specific pointers: verify current FSSAI/IS/AOAC standard before release decisions.

export const UNIVERSAL_FOOD_TESTS: FoodTestItem[] = [
  {
    "id": "uni-moisture",
    "category": "Universal Food Testing",
    "testType": "Physical",
    "productName": "Universal Food Products",
    "testName": "Moisture & Total Solids — Hot-Air Oven and Karl Fischer",
    "shortSummary": "Water content for shelf life, texture, labelling and legal composition.",
    "detailedScientificRationale": "Excess moisture raises water activity, mould growth and caking; over-drying in oven can lose volatiles or decompose sugars, so method choice matters.",
    "detailedTestPrinciple": "Oven drying removes free water by evaporation to constant mass. Karl Fischer titration reacts water stoichiometrically with iodine in presence of SO2 and base, giving specific water even in fatty/sugary foods.",
    "formulaBreakdown": {
      "formula": "Moisture % = (W1-W2)/(W1-W0) x 100; Total solids % = 100 - Moisture %",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Dish 20.000 g, dish+wet 25.000 g, dish+dry 24.750 g: moisture = 0.250/5.000 x 100 = 5.00%; TS = 95.00%.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 925.10 / 930.15; IS 11623 (general)",
    "reagentsAndApparatus": [
      "Hot-air/vacuum oven 105°C",
      "Desiccator with silica gel",
      "Analytical balance 0.1 mg",
      "Karl Fischer titrator + reagent",
      "Dry methanol/formamide solvent"
    ],
    "prescribedLimit": "Product-specific FSSAI/IS limit — verify current standard for the exact food category.",
    "riskIfFailed": "Mould, fermentation, loss of crispness, short shelf life and label non-compliance.",
    "procedureSteps": [
      "Homogenise sample; weigh 2-5 g in pre-dried dish",
      "Dry at 105°C (vacuum 70°C for heat-sensitive foods) to constant mass",
      "Cool in desiccator 30 min and reweigh",
      "For KF: standardise with water standard, inject weighed sample, titrate to electrometric end-point",
      "Run duplicate; difference should be within method repeatability",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Homogenise sample; weigh 2-5 g in pre-dried dish",
        "action": "Homogenise sample; weigh 2-5 g in pre-dried dish",
        "scientificMechanism": "Oven drying removes free water by evaporation to constant mass. Karl Fischer titration reacts water stoichiometrically with iodine in presence of SO2 and base, giving specific water even in fatty/sugary foods."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Dry at 105°C (vacuum 70°C for heat-sensitive foods) to const",
        "action": "Dry at 105°C (vacuum 70°C for heat-sensitive foods) to constant mass",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Cool in desiccator 30 min and reweigh",
        "action": "Cool in desiccator 30 min and reweigh",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "For KF",
        "action": "For KF: standardise with water standard, inject weighed sample, titrate to electrometric end-point",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Hot dish weighed before cooling absorbs moisture; sugar-rich samples caramelise at 105°C — use vacuum oven or Karl Fischer."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Product-specific FSSAI/IS limit — verify current standard for the exact food category. Mould, fermentation, loss of crispness, short shelf life and label non-compliance."
      }
    ]
  },
  {
    "id": "uni-ash",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Total Ash & Acid-Insoluble Ash — Muffle Furnace",
    "shortSummary": "Mineral residue and sand/silica contamination indicator.",
    "detailedScientificRationale": "Ash supports nutrition labelling and detects added mineral matter; high acid-insoluble ash indicates dirt, sand or poor cleaning of spices/grains.",
    "detailedTestPrinciple": "Organic matter is burnt at 550°C leaving inorganic oxides/carbonates as ash. Acid-insoluble ash is the residue after boiling ash in dilute HCl, mainly silica/sand.",
    "formulaBreakdown": {
      "formula": "Ash % = ash mass / sample mass x 100; AIA % = acid-insoluble residue / sample x 100",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "5.000 g spice gives 0.350 g ash = 7.00% ash; AIA residue 0.040 g = 0.80%.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 923.03; IS 11623",
    "reagentsAndApparatus": [
      "Muffle furnace 550°C",
      "Silica/porcelain crucibles",
      "Dilute HCl (1+2.5)",
      "Ashless filter paper",
      "Desiccator"
    ],
    "prescribedLimit": "Product-specific; spices and cereals have strict AIA limits in FSSAI standards — verify current limit.",
    "riskIfFailed": "Adulteration with sand/earth, poor hygiene, gritty mouthfeel and regulatory failure.",
    "procedureSteps": [
      "Char 5 g sample gently on flame",
      "Ash in muffle furnace at 550°C to white/grey ash, cool and weigh",
      "For AIA: boil ash with dilute HCl 5 min, filter, wash acid-free",
      "Ignite filter + residue, cool, weigh",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Char 5 g sample gently on flame",
        "action": "Char 5 g sample gently on flame",
        "scientificMechanism": "Organic matter is burnt at 550°C leaving inorganic oxides/carbonates as ash. Acid-insoluble ash is the residue after boiling ash in dilute HCl, mainly silica/sand."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Ash in muffle furnace at 550°C to white/grey ash, cool and w",
        "action": "Ash in muffle furnace at 550°C to white/grey ash, cool and weigh",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "For AIA",
        "action": "For AIA: boil ash with dilute HCl 5 min, filter, wash acid-free",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Ignite filter + residue, cool, weigh",
        "action": "Ignite filter + residue, cool, weigh",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Furnace above 600°C volatilises chlorides and fuses ash; always cool in desiccator before weighing."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Product-specific; spices and cereals have strict AIA limits in FSSAI standards — verify current limit. Adulteration with sand/earth, poor hygiene, gritty mouthfeel and regulatory failure."
      }
    ]
  },
  {
    "id": "uni-protein",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Crude Protein — Kjeldahl and Dumas Combustion",
    "shortSummary": "Nitrogen-based protein for nutrition labelling and quality grading.",
    "detailedScientificRationale": "Protein value drives label declaration, wheat quality and milk solids; conversion factor depends on food (6.25 general, 6.38 milk, 5.70 wheat).",
    "detailedTestPrinciple": "Kjeldahl: acid digestion converts organic N to ammonium sulphate, alkali liberates NH3 which is distilled into boric acid and titrated. Dumas: combustion converts N to N2 measured by thermal conductivity.",
    "formulaBreakdown": {
      "formula": "N % = (V-B) x N_HCl x 1.4007 / sample g; Protein % = N % x factor",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Titre 18.0 mL, blank 0.4 mL, 0.1 N HCl, 1.000 g: N = 17.6 x 0.1 x 1.4007 = 2.465%; protein = 2.465 x 6.25 = 15.41%.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 981.10 / 990.03; IS 7219",
    "reagentsAndApparatus": [
      "Kjeldahl digestion/distillation unit",
      "Conc. H2SO4, catalyst tablets",
      "40% NaOH, 4% boric acid",
      "Standard HCl 0.1 N, mixed indicator",
      "Dumas analyser (alternative)"
    ],
    "prescribedLimit": "Declare per FSSAI labelling; verify product standard minimum where applicable.",
    "riskIfFailed": "Under-declared nutrition, poor dough/milk quality, economic adulteration missed.",
    "procedureSteps": [
      "Digest 0.5-1 g sample with H2SO4 + catalyst until clear",
      "Cool, dilute, make alkaline with NaOH and distil NH3 into boric acid",
      "Titrate with standard HCl; run blank",
      "Calculate N and multiply by food-specific factor",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Digest 0.5-1 g sample with H2SO4 + catalyst until clear",
        "action": "Digest 0.5-1 g sample with H2SO4 + catalyst until clear",
        "scientificMechanism": "Kjeldahl: acid digestion converts organic N to ammonium sulphate, alkali liberates NH3 which is distilled into boric acid and titrated. Dumas: combustion converts N to N2 measured by thermal conductivity."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Cool, dilute, make alkaline with NaOH and distil NH3 into bo",
        "action": "Cool, dilute, make alkaline with NaOH and distil NH3 into boric acid",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Titrate with standard HCl; run blank",
        "action": "Titrate with standard HCl; run blank",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Calculate N and multiply by food-specific factor",
        "action": "Calculate N and multiply by food-specific factor",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Incomplete digestion or NH3 loss from loose joints lowers result; non-protein nitrogen inflates crude protein."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Declare per FSSAI labelling; verify product standard minimum where applicable. Under-declared nutrition, poor dough/milk quality, economic adulteration missed."
      }
    ]
  },
  {
    "id": "uni-fat",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Total Fat — Soxhlet Extraction",
    "shortSummary": "Fat content for energy, texture, rancidity risk and labelling.",
    "detailedScientificRationale": "Fat is the most energy-dense nutrient and oxidation substrate; accurate fat is essential for label and frying-oil uptake studies.",
    "detailedTestPrinciple": "Non-polar solvent (petroleum ether/hexane) repeatedly siphons through dried sample in Soxhlet, dissolving triglycerides; solvent is evaporated and residue weighed.",
    "formulaBreakdown": {
      "formula": "Fat % = extracted fat mass / sample mass x 100",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "5.000 g biscuit gives 0.900 g fat = 18.00% fat.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 920.39 / 945.16; IS 11623",
    "reagentsAndApparatus": [
      "Soxhlet apparatus + thimble",
      "Petroleum ether 40-60°C / hexane",
      "Heating mantle, condenser",
      "Drying oven, desiccator"
    ],
    "prescribedLimit": "Product-specific FSSAI limit/declaration; trans fat separately regulated.",
    "riskIfFailed": "Wrong energy label, greasy/rancid product, frying cost loss.",
    "procedureSteps": [
      "Dry and grind sample; weigh 2-5 g into thimble",
      "Extract 6-8 h (about 60 siphon cycles)",
      "Evaporate solvent, dry flask at 105°C, cool and weigh",
      "For bound fat (milk/bakery) use acid hydrolysis/Mojonnier instead",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Dry and grind sample; weigh 2-5 g into thimble",
        "action": "Dry and grind sample; weigh 2-5 g into thimble",
        "scientificMechanism": "Non-polar solvent (petroleum ether/hexane) repeatedly siphons through dried sample in Soxhlet, dissolving triglycerides; solvent is evaporated and residue weighed."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Extract 6-8 h (about 60 siphon cycles)",
        "action": "Extract 6-8 h (about 60 siphon cycles)",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Evaporate solvent, dry flask at 105°C, cool and weigh",
        "action": "Evaporate solvent, dry flask at 105°C, cool and weigh",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "For bound fat (milk/bakery) use acid hydrolysis/Mojonnier in",
        "action": "For bound fat (milk/bakery) use acid hydrolysis/Mojonnier instead",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Wet sample blocks solvent penetration — dry first. Petroleum ether is flammable: no open flame, fume hood only."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Product-specific FSSAI limit/declaration; trans fat separately regulated. Wrong energy label, greasy/rancid product, frying cost loss."
      }
    ]
  },
  {
    "id": "uni-fibre",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Crude Fibre & Dietary Fibre",
    "shortSummary": "Indigestible plant cell-wall fraction for nutrition and bran quality.",
    "detailedScientificRationale": "Fibre claims affect label and health positioning; crude fibre underestimates total dietary fibre, so claim method must match regulation.",
    "detailedTestPrinciple": "Crude fibre: sequential boiling in dilute acid and alkali dissolves digestible matter; residue is dried, weighed and ashed. Dietary fibre (enzymatic-gravimetric) uses amylase/protease/amyloglucosidase then ethanol precipitation.",
    "formulaBreakdown": {
      "formula": "Crude fibre % = (dry residue - ash) / sample x 100",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "2.000 g atta: residue 0.050 g, ash 0.006 g: fibre = 0.044/2 x 100 = 2.20%.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 962.09 (crude); AOAC 985.29 (dietary)",
    "reagentsAndApparatus": [
      "Reflux apparatus",
      "1.25% H2SO4 and 1.25% NaOH",
      "Gooch crucible, muffle furnace",
      "Enzymes for dietary fibre method"
    ],
    "prescribedLimit": "Use FSSAI labelling definition for fibre claims; verify claim conditions.",
    "riskIfFailed": "Misleading fibre claim, poor bran/atta quality assessment.",
    "procedureSteps": [
      "Defat sample if fat >1%",
      "Boil 30 min in dilute acid, filter and wash neutral",
      "Boil 30 min in dilute alkali, filter, wash, dry and weigh",
      "Ash residue and subtract",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Defat sample if fat >1%",
        "action": "Defat sample if fat >1%",
        "scientificMechanism": "Crude fibre: sequential boiling in dilute acid and alkali dissolves digestible matter; residue is dried, weighed and ashed. Dietary fibre (enzymatic-gravimetric) uses amylase/protease/amyloglucosidase then ethanol precipitation."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Boil 30 min in dilute acid, filter and wash neutral",
        "action": "Boil 30 min in dilute acid, filter and wash neutral",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Boil 30 min in dilute alkali, filter, wash, dry and weigh",
        "action": "Boil 30 min in dilute alkali, filter, wash, dry and weigh",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Ash residue and subtract",
        "action": "Ash residue and subtract",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Vigorous boiling breaks fibre and lowers result; keep gentle reflux and exact timing."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Use FSSAI labelling definition for fibre claims; verify claim conditions. Misleading fibre claim, poor bran/atta quality assessment."
      }
    ]
  },
  {
    "id": "uni-carb-energy",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Carbohydrate by Difference & Energy Calculation",
    "shortSummary": "Label carbohydrate and calorie declaration from proximate analysis.",
    "detailedScientificRationale": "This is the standard labelling calculation; errors in every proximate test accumulate into carbohydrate and energy.",
    "detailedTestPrinciple": "Carbohydrate = 100 - (moisture + protein + fat + ash + fibre where applicable). Energy uses Atwater factors: protein 4, carbohydrate 4, fat 9, fibre 2, alcohol 7 kcal/g.",
    "formulaBreakdown": {
      "formula": "Carb % = 100 - (M+P+F+Ash+Fibre); Energy kcal/100g = 4P + 4C + 9F + 2Fibre",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "M5 P10 F18 Ash2 Fibre3: carb = 62%; energy = 40+248+162+6 = 456 kcal/100 g.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "FSSAI Labelling & Display Regulations; AOAC proximate methods",
    "reagentsAndApparatus": [
      "Proximate results: moisture, protein, fat, ash, fibre",
      "Calculator / LIMS spreadsheet"
    ],
    "prescribedLimit": "FSSAI labelling tolerance applies — verify current tolerance for declared nutrients.",
    "riskIfFailed": "Wrong calorie label, regulatory notice, consumer distrust.",
    "procedureSteps": [
      "Complete proximate analysis in duplicate",
      "Subtract sum from 100 for carbohydrate",
      "Apply Atwater factors",
      "Round per labelling rules and compare with declared values",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Complete proximate analysis in duplicate",
        "action": "Complete proximate analysis in duplicate",
        "scientificMechanism": "Carbohydrate = 100 - (moisture + protein + fat + ash + fibre where applicable). Energy uses Atwater factors: protein 4, carbohydrate 4, fat 9, fibre 2, alcohol 7 kcal/g."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Subtract sum from 100 for carbohydrate",
        "action": "Subtract sum from 100 for carbohydrate",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Apply Atwater factors",
        "action": "Apply Atwater factors",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Round per labelling rules and compare with declared values",
        "action": "Round per labelling rules and compare with declared values",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Double-counting fibre inside carbohydrate inflates energy; state clearly whether carb includes fibre."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "FSSAI labelling tolerance applies — verify current tolerance for declared nutrients. Wrong calorie label, regulatory notice, consumer distrust."
      }
    ]
  },
  {
    "id": "uni-sugar-brix",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Total & Reducing Sugars, Brix / TSS",
    "shortSummary": "Sweetness, syrup strength, fruit content and fermentation control.",
    "detailedScientificRationale": "Brix controls jam/juice/syrup consistency and legal fruit-solids; sugar profile detects added sugar vs fruit sugar.",
    "detailedTestPrinciple": "Refractometer Brix measures refractive index as sucrose-equivalent soluble solids. Lane-Eynon titration: reducing sugars reduce alkaline copper (Fehling) to Cu2O; total sugar after acid inversion of sucrose.",
    "formulaBreakdown": {
      "formula": "Reducing sugar % = factor x dilution x 100 / (titre x sample); Sucrose % = (total - reducing) x 0.95",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Juice reads 12.5 Brix at 20°C = 12.5 g soluble solids/100 g approx.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 932.14 / 923.09; IS 11623",
    "reagentsAndApparatus": [
      "Abbe/hand refractometer 20°C",
      "Fehling A & B, methylene blue",
      "Standard invert sugar solution",
      "Dilute HCl, NaOH, volumetric glassware"
    ],
    "prescribedLimit": "Jam/juice TSS minima are product-specific in FSSAI standards — verify.",
    "riskIfFailed": "Thin/watery product, fermentation, under-declared sugar.",
    "procedureSteps": [
      "Calibrate refractometer with distilled water (0 Brix at 20°C)",
      "Read sample Brix, apply temperature correction",
      "For sugars: clarify extract, titrate boiling Fehling to brick-red end-point",
      "Invert sucrose with acid, neutralise, titrate total sugar",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Calibrate refractometer with distilled water (0 Brix at 20°C",
        "action": "Calibrate refractometer with distilled water (0 Brix at 20°C)",
        "scientificMechanism": "Refractometer Brix measures refractive index as sucrose-equivalent soluble solids. Lane-Eynon titration: reducing sugars reduce alkaline copper (Fehling) to Cu2O; total sugar after acid inversion of sucrose."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Read sample Brix, apply temperature correction",
        "action": "Read sample Brix, apply temperature correction",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "For sugars",
        "action": "For sugars: clarify extract, titrate boiling Fehling to brick-red end-point",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Invert sucrose with acid, neutralise, titrate total sugar",
        "action": "Invert sucrose with acid, neutralise, titrate total sugar",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Coloured/turbid samples blur refractometer boundary — clarify and temperature-equilibrate."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Jam/juice TSS minima are product-specific in FSSAI standards — verify. Thin/watery product, fermentation, under-declared sugar."
      }
    ]
  },
  {
    "id": "uni-salt",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Salt (Sodium Chloride) — Mohr Titration",
    "shortSummary": "Seasoning, preservation and sodium labelling.",
    "detailedScientificRationale": "Salt controls taste, water activity and microbial stability; excess sodium is a labelling/health concern.",
    "detailedTestPrinciple": "Chloride is titrated with standard silver nitrate using potassium chromate indicator; white AgCl precipitates first, then brick-red Ag2CrO4 marks end-point.",
    "formulaBreakdown": {
      "formula": "NaCl % = (V-B) x N x 5.844 / sample g (for aliquot, include dilution factor)",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Titre 8.5 mL 0.1 N, blank 0.2, 5 g in 250 mL, 25 mL aliquot: NaCl = 8.3 x 0.1 x 5.844 x 10 / 5 = 9.70% in brine-type sample; scale per aliquot.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 937.09 / 935.47",
    "reagentsAndApparatus": [
      "Standard AgNO3 0.1 N",
      "5% K2CrO4 indicator",
      "Dilute HNO3 / CaCO3 for neutralisation",
      "Burette, conical flask"
    ],
    "prescribedLimit": "Product-specific; declare sodium per labelling rules.",
    "riskIfFailed": "Bland or over-salted product, preservation failure, sodium mislabelling.",
    "procedureSteps": [
      "Extract 5 g sample in hot water, make to volume",
      "Neutralise extract to pH 6.5-9",
      "Add chromate indicator, titrate to first permanent brick-red tint",
      "Run blank",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Extract 5 g sample in hot water, make to volume",
        "action": "Extract 5 g sample in hot water, make to volume",
        "scientificMechanism": "Chloride is titrated with standard silver nitrate using potassium chromate indicator; white AgCl precipitates first, then brick-red Ag2CrO4 marks end-point."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Neutralise extract to pH 6.5-9",
        "action": "Neutralise extract to pH 6.5-9",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Add chromate indicator, titrate to first permanent brick-red",
        "action": "Add chromate indicator, titrate to first permanent brick-red tint",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Run blank",
        "action": "Run blank",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Acidic extract dissolves silver chromate and delays end-point — neutralise first. Protect AgNO3 from light."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Product-specific; declare sodium per labelling rules. Bland or over-salted product, preservation failure, sodium mislabelling."
      }
    ]
  },
  {
    "id": "uni-acidity-ph",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Titratable Acidity & pH",
    "shortSummary": "Freshness, fermentation endpoint and safety hurdle.",
    "detailedScientificRationale": "pH alone does not show buffering; both together predict flavour, curd setting, pickle safety and spoilage.",
    "detailedTestPrinciple": "pH measures free hydrogen-ion activity with glass electrode. Titratable acidity measures total acid neutralised by standard alkali to phenolphthalein/pH 8.3 end-point, expressed as dominant acid (lactic/citric/acetic).",
    "formulaBreakdown": {
      "formula": "Acidity % = V x N x Eq.wt x 100 / (1000 x sample); lactic acid eq wt 90, citric 64, acetic 60",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "10 mL milk, 1.8 mL 0.1 N NaOH: lactic acidity = 1.8 x 0.1 x 90 x 100/(1000 x 10) = 0.162%.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 947.05; IS 11623",
    "reagentsAndApparatus": [
      "Calibrated pH meter (buffers 4,7,10)",
      "Standard NaOH 0.1 N",
      "Phenolphthalein indicator",
      "Burette"
    ],
    "prescribedLimit": "Product-specific FSSAI range — verify (e.g. fermented/pickled foods).",
    "riskIfFailed": "Sour/spoiled flavour, unsafe low-acid canned food, poor curd texture.",
    "procedureSteps": [
      "Calibrate pH meter with two buffers bracketing sample",
      "Measure pH at 25°C with stirring",
      "Titrate known volume/mass with NaOH to faint pink (30 s)",
      "Express as % dominant acid",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Calibrate pH meter with two buffers bracketing sample",
        "action": "Calibrate pH meter with two buffers bracketing sample",
        "scientificMechanism": "pH measures free hydrogen-ion activity with glass electrode. Titratable acidity measures total acid neutralised by standard alkali to phenolphthalein/pH 8.3 end-point, expressed as dominant acid (lactic/citric/acetic)."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Measure pH at 25°C with stirring",
        "action": "Measure pH at 25°C with stirring",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Titrate known volume/mass with NaOH to faint pink (30 s)",
        "action": "Titrate known volume/mass with NaOH to faint pink (30 s)",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Express as % dominant acid",
        "action": "Express as % dominant acid",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "CO2 absorption lowers pH of alkaline samples; measure promptly and rinse electrode between samples."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Product-specific FSSAI range — verify (e.g. fermented/pickled foods). Sour/spoiled flavour, unsafe low-acid canned food, poor curd texture."
      }
    ]
  },
  {
    "id": "uni-aw",
    "category": "Universal Food Testing",
    "testType": "Physical",
    "productName": "Universal Food Products",
    "testName": "Water Activity (aw)",
    "shortSummary": "Microbial stability predictor for dried, bakery and snack foods.",
    "detailedScientificRationale": "Most bacteria need aw >0.90, yeasts >0.88, moulds >0.80; lowering aw is a key preservation hurdle with pH and preservatives.",
    "detailedTestPrinciple": "aw = equilibrium relative humidity/100 of food in sealed chamber, measured by chilled-mirror dew point or capacitance sensor.",
    "formulaBreakdown": {
      "formula": "aw = ERH% / 100 = p/p0",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Biscuit ERH 42% at 25°C: aw = 0.42 — mould-safe if packaging barrier is good.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 978.18; ISO 18787",
    "reagentsAndApparatus": [
      "Water activity meter",
      "Saturated salt standards for calibration",
      "Sample cups, sealed chamber"
    ],
    "prescribedLimit": "No universal limit; design target by product shelf-life study.",
    "riskIfFailed": "Mould growth, texture loss, unexpected spoilage before expiry.",
    "procedureSteps": [
      "Calibrate with saturated salt standards",
      "Fill cup half, seal, equilibrate at 25°C",
      "Read aw when stable (drift <0.001/min)",
      "Clean sensor chamber after fatty samples",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Calibrate with saturated salt standards",
        "action": "Calibrate with saturated salt standards",
        "scientificMechanism": "aw = equilibrium relative humidity/100 of food in sealed chamber, measured by chilled-mirror dew point or capacitance sensor."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Fill cup half, seal, equilibrate at 25°C",
        "action": "Fill cup half, seal, equilibrate at 25°C",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Read aw when stable (drift <0.001/min)",
        "action": "Read aw when stable (drift <0.001/min)",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Clean sensor chamber after fatty samples",
        "action": "Clean sensor chamber after fatty samples",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Temperature drift and dirty sensor cause false readings; equilibrate sample and instrument together."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "No universal limit; design target by product shelf-life study. Mould growth, texture loss, unexpected spoilage before expiry."
      }
    ]
  },
  {
    "id": "uni-pv",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Peroxide Value (PV) — Primary Oxidation",
    "shortSummary": "Early rancidity in oils, fats, snacks and milk powder.",
    "detailedScientificRationale": "PV rises early in oxidation then falls as peroxides break down, so pair PV with p-anisidine/Totox for full picture.",
    "detailedTestPrinciple": "Peroxides oxidise iodide to iodine in acetic acid-chloroform; liberated iodine is titrated with sodium thiosulphate using starch indicator.",
    "formulaBreakdown": {
      "formula": "PV (meq O2/kg) = (V-B) x N x 1000 / sample g",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Titre 3.2 mL, blank 0.2, 0.01 N, 5 g: PV = 3.0 x 0.01 x 1000/5 = 6.0 meq/kg.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 965.33; AOCS Cd 8-53; IS 548",
    "reagentsAndApparatus": [
      "Acetic acid-chloroform 3:2",
      "Saturated KI solution",
      "Standard Na2S2O3 0.01/0.1 N",
      "Starch indicator, dark bottles"
    ],
    "prescribedLimit": "Fresh edible oils typically low; product FSSAI limit — verify current standard.",
    "riskIfFailed": "Rancid odour, vitamin loss, consumer rejection.",
    "procedureSteps": [
      "Weigh 5 g oil/fat, dissolve in solvent",
      "Add KI, keep dark 1 min with shaking",
      "Add water, titrate iodine with thiosulphate to starch end-point",
      "Blank correction essential",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Weigh 5 g oil/fat, dissolve in solvent",
        "action": "Weigh 5 g oil/fat, dissolve in solvent",
        "scientificMechanism": "Peroxides oxidise iodide to iodine in acetic acid-chloroform; liberated iodine is titrated with sodium thiosulphate using starch indicator."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Add KI, keep dark 1 min with shaking",
        "action": "Add KI, keep dark 1 min with shaking",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Add water, titrate iodine with thiosulphate to starch end-po",
        "action": "Add water, titrate iodine with thiosulphate to starch end-point",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Blank correction essential",
        "action": "Blank correction essential",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Light/air during test creates peroxides — work quickly, dark, and standardise thiosulphate."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Fresh edible oils typically low; product FSSAI limit — verify current standard. Rancid odour, vitamin loss, consumer rejection."
      }
    ]
  },
  {
    "id": "uni-ffa",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Free Fatty Acids / Acid Value",
    "shortSummary": "Hydrolytic rancidity and oil refining quality.",
    "detailedScientificRationale": "High FFA shows moisture/enzyme hydrolysis, poor storage of oilseeds and frying-oil degradation.",
    "detailedTestPrinciple": "Free fatty acids are neutralised with standard alkali in neutralised alcohol with phenolphthalein end-point; expressed as % oleic acid or acid value mg KOH/g.",
    "formulaBreakdown": {
      "formula": "Acid value = V x N x 56.1 / sample g; FFA % as oleic = acid value x 0.503",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Titre 2.0 mL 0.1 N, 10 g: AV = 2 x 0.1 x 56.1/10 = 1.12 mg KOH/g; FFA = 0.56%.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 940.28; IS 548",
    "reagentsAndApparatus": [
      "Neutralised ethyl alcohol",
      "Standard NaOH/KOH 0.1 N",
      "Phenolphthalein",
      "Conical flask, water bath"
    ],
    "prescribedLimit": "Product-specific FSSAI acid value limits — verify.",
    "riskIfFailed": "Soapy/bitter taste, smoking oil, refining loss.",
    "procedureSteps": [
      "Weigh 5-10 g oil",
      "Add hot neutral alcohol, shake to dissolve",
      "Titrate to faint pink persisting 30 s",
      "Blank correction",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Weigh 5-10 g oil",
        "action": "Weigh 5-10 g oil",
        "scientificMechanism": "Free fatty acids are neutralised with standard alkali in neutralised alcohol with phenolphthalein end-point; expressed as % oleic acid or acid value mg KOH/g."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Add hot neutral alcohol, shake to dissolve",
        "action": "Add hot neutral alcohol, shake to dissolve",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Titrate to faint pink persisting 30 s",
        "action": "Titrate to faint pink persisting 30 s",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Blank correction",
        "action": "Blank correction",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Dark oils hide end-point — use potentiometric titration or thymolphthalein."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Product-specific FSSAI acid value limits — verify. Soapy/bitter taste, smoking oil, refining loss."
      }
    ]
  },
  {
    "id": "uni-iv-sv",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Iodine Value & Saponification Value",
    "shortSummary": "Oil unsaturation and average fatty-acid chain length; identity/purity.",
    "detailedScientificRationale": "IV predicts oxidation susceptibility and drying behaviour; SV detects adulteration with mineral oil or wrong fat.",
    "detailedTestPrinciple": "Iodine value (Wijs): ICl adds across double bonds, excess reacted with KI and titrated. Saponification value: reflux with alcoholic KOH, back-titrate excess — mg KOH to saponify 1 g fat.",
    "formulaBreakdown": {
      "formula": "IV = (B-V) x N x 12.69 / sample g; SV = (B-V) x N x 56.1 / sample g",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "IV blank 45, sample 20 mL, 0.1 N, 0.25 g: IV = 25 x 0.1 x 12.69/0.25 = 126.9 (soybean-type oil).",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 920.158 / 920.160; IS 548",
    "reagentsAndApparatus": [
      "Wijs solution, KI, thiosulphate",
      "Alcoholic KOH 0.5 N, reflux condenser",
      "Standard HCl 0.5 N",
      "Starch, phenolphthalein"
    ],
    "prescribedLimit": "Identity ranges per oil in FSSAI standards — verify.",
    "riskIfFailed": "Adulterated oil, wrong frying performance, rapid rancidity.",
    "procedureSteps": [
      "IV: dissolve oil in chloroform, add Wijs, dark 30 min, add KI, titrate",
      "SV: reflux fat with alcoholic KOH 1 h",
      "Back-titrate excess KOH with HCl, blank in parallel",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "IV",
        "action": "IV: dissolve oil in chloroform, add Wijs, dark 30 min, add KI, titrate",
        "scientificMechanism": "Iodine value (Wijs): ICl adds across double bonds, excess reacted with KI and titrated. Saponification value: reflux with alcoholic KOH, back-titrate excess — mg KOH to saponify 1 g fat."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "SV",
        "action": "SV: reflux fat with alcoholic KOH 1 h",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Back-titrate excess KOH with HCl, blank in parallel",
        "action": "Back-titrate excess KOH with HCl, blank in parallel",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Wijs reagent is moisture-sensitive and corrosive; keep dark and use fume hood."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Identity ranges per oil in FSSAI standards — verify. Adulterated oil, wrong frying performance, rapid rancidity."
      }
    ]
  },
  {
    "id": "uni-ri-mp-sg",
    "category": "Universal Food Testing",
    "testType": "Physical",
    "productName": "Universal Food Products",
    "testName": "Refractive Index, Melting Point & Specific Gravity",
    "shortSummary": "Fat/oil identity, purity and temperature behaviour.",
    "detailedScientificRationale": "These rapid physical constants fingerprint ghee/oils and detect mineral-oil or foreign-fat adulteration.",
    "detailedTestPrinciple": "Refractive index bends light at prism interface and rises with unsaturation/chain length. Slip melting point is temperature fat column rises in capillary. Specific gravity compares mass of equal volumes vs water.",
    "formulaBreakdown": {
      "formula": "Specific gravity = (sample-filled - empty)/(water-filled - empty)",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Pycnometer empty 20 g, water 45 g, oil 42.8 g: SG = 22.8/25 = 0.912.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 921.08; IS 548",
    "reagentsAndApparatus": [
      "Abbe refractometer with thermostat",
      "Capillary tubes, water bath",
      "Pycnometer / density meter",
      "Thermometer 0.1°C"
    ],
    "prescribedLimit": "Identity ranges product-specific in FSSAI standards — verify.",
    "riskIfFailed": "Adulterated ghee/oil, wrong texture in bakery/chocolate.",
    "procedureSteps": [
      "Equilibrate oil at specified temperature (e.g. 40°C for fats)",
      "Read RI, clean prism with solvent",
      "Fill capillary with melted fat, chill, heat slowly for slip point",
      "Weigh pycnometer empty/water/sample at same temperature",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Equilibrate oil at specified temperature (e.g. 40°C for fats",
        "action": "Equilibrate oil at specified temperature (e.g. 40°C for fats)",
        "scientificMechanism": "Refractive index bends light at prism interface and rises with unsaturation/chain length. Slip melting point is temperature fat column rises in capillary. Specific gravity compares mass of equal volumes vs water."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Read RI, clean prism with solvent",
        "action": "Read RI, clean prism with solvent",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Fill capillary with melted fat, chill, heat slowly for slip ",
        "action": "Fill capillary with melted fat, chill, heat slowly for slip point",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Weigh pycnometer empty/water/sample at same temperature",
        "action": "Weigh pycnometer empty/water/sample at same temperature",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Temperature error of 1°C shifts RI noticeably — thermostat control is mandatory."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Identity ranges product-specific in FSSAI standards — verify. Adulterated ghee/oil, wrong texture in bakery/chocolate."
      }
    ]
  },
  {
    "id": "uni-viscosity-texture",
    "category": "Universal Food Testing",
    "testType": "Physical",
    "productName": "Universal Food Products",
    "testName": "Viscosity, Consistency & Texture Profile",
    "shortSummary": "Mouthfeel, pumping, spreadability and crispness control.",
    "detailedScientificRationale": "Texture is a primary consumer quality attribute for sauces, curd, cheese, biscuits and snacks.",
    "detailedTestPrinciple": "Rotational viscometer measures torque to rotate spindle at set rpm; Bostwick consistometer measures flow distance in 30 s. Texture analyser records force-deformation for hardness, fracturability, springiness.",
    "formulaBreakdown": {
      "formula": "Viscosity reported as cP (mPa.s) at stated spindle/rpm/temperature; hardness = peak force (N)",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Ketchup Bostwick 6 cm/30 s at 25°C indicates thick consistency; compare with specification range.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 967.16 (consistency); instrument SOP",
    "reagentsAndApparatus": [
      "Brookfield viscometer + spindles",
      "Bostwick consistometer",
      "Texture analyser + probes",
      "Temperature bath"
    ],
    "prescribedLimit": "Internal specification from shelf-life/consumer study; no universal limit.",
    "riskIfFailed": "Watery sauce, hard biscuit, pumping/ filling problems.",
    "procedureSteps": [
      "Equilibrate sample temperature",
      "Select spindle/speed for 20-80% torque range",
      "Read viscosity after fixed time; report spindle, rpm, temperature",
      "Texture: compress/fracture replicate pieces, record peak force",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Equilibrate sample temperature",
        "action": "Equilibrate sample temperature",
        "scientificMechanism": "Rotational viscometer measures torque to rotate spindle at set rpm; Bostwick consistometer measures flow distance in 30 s. Texture analyser records force-deformation for hardness, fracturability, springiness."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Select spindle/speed for 20-80% torque range",
        "action": "Select spindle/speed for 20-80% torque range",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Read viscosity after fixed time; report spindle, rpm, temper",
        "action": "Read viscosity after fixed time; report spindle, rpm, temperature",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Texture",
        "action": "Texture: compress/fracture replicate pieces, record peak force",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Viscosity without temperature/spindle/speed is meaningless — always report conditions."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Internal specification from shelf-life/consumer study; no universal limit. Watery sauce, hard biscuit, pumping/ filling problems."
      }
    ]
  },
  {
    "id": "uni-colour-sensory",
    "category": "Universal Food Testing",
    "testType": "Physical",
    "productName": "Universal Food Products",
    "testName": "Colour Measurement & Sensory Evaluation",
    "shortSummary": "Appearance, flavour acceptance and shelf-life endpoint.",
    "detailedScientificRationale": "Instrumental colour detects browning/bleaching; trained sensory panel is final arbiter of acceptance.",
    "detailedTestPrinciple": "Colorimeter measures L* lightness, a* red-green, b* yellow-blue under standard illuminant. Sensory panels score attributes on hedonic/descriptive scales under controlled conditions.",
    "formulaBreakdown": {
      "formula": "Delta E = sqrt((dL*)^2+(da*)^2+(db*)^2); >3 is clearly visible difference",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Fresh L*70 a*2 b*20 vs stored L*66 a*4 b*24: dE = sqrt(16+4+16)=6.0 — visible darkening.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "CIE L*a*b* system; IS 6273 sensory methods",
    "reagentsAndApparatus": [
      "Colour spectrophotometer/colorimeter",
      "White calibration tile",
      "Sensory booths, coded cups, palate cleansers",
      "Trained panel (8-12 assessors)"
    ],
    "prescribedLimit": "Internal specification; sensory cut-off from consumer study.",
    "riskIfFailed": "Browning, flavour fade, market rejection despite chemical pass.",
    "procedureSteps": [
      "Calibrate colorimeter with white tile",
      "Measure replicate spots, average L*a*b*",
      "Sensory: random 3-digit codes, balanced serving order",
      "Score appearance, aroma, taste, texture, overall acceptance",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Calibrate colorimeter with white tile",
        "action": "Calibrate colorimeter with white tile",
        "scientificMechanism": "Colorimeter measures L* lightness, a* red-green, b* yellow-blue under standard illuminant. Sensory panels score attributes on hedonic/descriptive scales under controlled conditions."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Measure replicate spots, average L*a*b*",
        "action": "Measure replicate spots, average L*a*b*",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Sensory",
        "action": "Sensory: random 3-digit codes, balanced serving order",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Score appearance, aroma, taste, texture, overall acceptance",
        "action": "Score appearance, aroma, taste, texture, overall acceptance",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Panel fatigue and order bias distort scores — randomise, limit samples per session."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Internal specification; sensory cut-off from consumer study. Browning, flavour fade, market rejection despite chemical pass."
      }
    ]
  },
  {
    "id": "uni-preservatives",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Preservatives — Benzoate, Sorbate & Sulphur Dioxide",
    "shortSummary": "Legal additive compliance and antimicrobial efficacy.",
    "detailedScientificRationale": "Preservatives must be high enough to work but below legal maxima; SO2 also destroys thiamine and affects asthmatics.",
    "detailedTestPrinciple": "HPLC-UV separates benzoic/sorbic acids; SO2 is distilled (Monier-Williams) into H2O2, oxidised to sulphuric acid and titrated.",
    "formulaBreakdown": {
      "formula": "Result mg/kg from calibration: conc x volume x dilution / sample mass",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Extract reads 25 mg/L, 100 mL from 10 g: 25 x 0.1/0.01 = 250 mg/kg.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 983.16 / 892.02; FSSAI Food Additives Regulations",
    "reagentsAndApparatus": [
      "HPLC-UV, C18 column",
      "Benzoate/sorbate standards",
      "Monier-Williams distillation apparatus",
      "Standard NaOH, H2O2 trap"
    ],
    "prescribedLimit": "Strict product-specific FSSAI maxima — verify current additive schedule.",
    "riskIfFailed": "Mould/yeast spoilage or illegal overuse, labelling violation.",
    "procedureSteps": [
      "Extract sample in acidified methanol/water, filter",
      "HPLC quantify against calibration curve",
      "SO2: acid-distil into peroxide trap, titrate acid formed",
      "Confirm identity by retention time + spectrum",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Extract sample in acidified methanol/water, filter",
        "action": "Extract sample in acidified methanol/water, filter",
        "scientificMechanism": "HPLC-UV separates benzoic/sorbic acids; SO2 is distilled (Monier-Williams) into H2O2, oxidised to sulphuric acid and titrated."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "HPLC quantify against calibration curve",
        "action": "HPLC quantify against calibration curve",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "SO2",
        "action": "SO2: acid-distil into peroxide trap, titrate acid formed",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Confirm identity by retention time + spectrum",
        "action": "Confirm identity by retention time + spectrum",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Sorbate/benzoate peaks overlap in dirty extracts — clean-up and matrix-matched standards improve recovery."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Strict product-specific FSSAI maxima — verify current additive schedule. Mould/yeast spoilage or illegal overuse, labelling violation."
      }
    ]
  },
  {
    "id": "uni-sweetener-colour",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Artificial Sweeteners & Synthetic Colours",
    "shortSummary": "Additive legality, label declaration and consumer safety.",
    "detailedScientificRationale": "Only permitted additives in permitted foods at permitted levels; undeclared sweetener/colour is adulteration.",
    "detailedTestPrinciple": "HPLC separates aspartame, sucralose, saccharin, acesulfame-K; colours identified by HPLC-UV/Vis spectrum or paper chromatography against permitted dye standards.",
    "formulaBreakdown": {
      "formula": "mg/kg from calibration with recovery correction",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Aspartame peak equals 40 mg/L in 50 mL extract of 5 g: 40 x 0.05/0.005 = 400 mg/kg.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 979.08; FSSAI Food Additives Regulations",
    "reagentsAndApparatus": [
      "HPLC-UV/Vis or LC-MS",
      "Sweetener/colour reference standards",
      "SPE cartridges",
      "pH-adjusted extraction solvents"
    ],
    "prescribedLimit": "Only FSSAI-permitted additives/levels — verify current schedule.",
    "riskIfFailed": "Illegal additive use, allergy/PKU risk from undeclared aspartame.",
    "procedureSteps": [
      "Extract and clean up sample",
      "Separate by HPLC, match retention + spectrum",
      "Quantify by calibration curve",
      "Screen for non-permitted dyes (e.g. Sudan, metanil yellow) where relevant",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Extract and clean up sample",
        "action": "Extract and clean up sample",
        "scientificMechanism": "HPLC separates aspartame, sucralose, saccharin, acesulfame-K; colours identified by HPLC-UV/Vis spectrum or paper chromatography against permitted dye standards."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Separate by HPLC, match retention + spectrum",
        "action": "Separate by HPLC, match retention + spectrum",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Quantify by calibration curve",
        "action": "Quantify by calibration curve",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Screen for non-permitted dyes (e.g. Sudan, metanil yellow) w",
        "action": "Screen for non-permitted dyes (e.g. Sudan, metanil yellow) where relevant",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Aspartame degrades with heat/pH — analyse promptly and keep extracts cool."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Only FSSAI-permitted additives/levels — verify current schedule. Illegal additive use, allergy/PKU risk from undeclared aspartame."
      }
    ]
  },
  {
    "id": "uni-heavy-metals",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Heavy Metals — Lead, Cadmium, Arsenic, Mercury (ICP-MS/OES)",
    "shortSummary": "Toxic element safety in foods, water and spices.",
    "detailedScientificRationale": "Pb/Cd/As/Hg accumulate in body; spices, rice, seafood and water are higher-risk matrices.",
    "detailedTestPrinciple": "Acid digestion destroys matrix; ICP-MS ionises elements in argon plasma and counts ions by mass/charge at ppb level. Mercury often by cold-vapour AAS/AFS.",
    "formulaBreakdown": {
      "formula": "mg/kg = solution ug/L x volume L / sample kg, blank corrected",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Pb reads 20 ug/L, 50 mL digest, 0.5 g: 20 x 0.05/0.0005 = 2000 ug/kg = 2.0 mg/kg — investigate source.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 2015.01; FSSAI Contaminants Regulations",
    "reagentsAndApparatus": [
      "Microwave digestion system",
      "ICP-MS / ICP-OES",
      "Certified reference material",
      "Trace-metal grade acids"
    ],
    "prescribedLimit": "FSSAI contaminant limits product-specific — verify current limits.",
    "riskIfFailed": "Chronic toxicity, export rejection, brand damage.",
    "procedureSteps": [
      "Digest 0.5 g with HNO3/H2O2 in microwave",
      "Dilute, add internal standard",
      "Calibrate with multi-element standards, run CRM and blank",
      "Report mg/kg with LOQ and uncertainty",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Digest 0.5 g with HNO3/H2O2 in microwave",
        "action": "Digest 0.5 g with HNO3/H2O2 in microwave",
        "scientificMechanism": "Acid digestion destroys matrix; ICP-MS ionises elements in argon plasma and counts ions by mass/charge at ppb level. Mercury often by cold-vapour AAS/AFS."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Dilute, add internal standard",
        "action": "Dilute, add internal standard",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Calibrate with multi-element standards, run CRM and blank",
        "action": "Calibrate with multi-element standards, run CRM and blank",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Report mg/kg with LOQ and uncertainty",
        "action": "Report mg/kg with LOQ and uncertainty",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Contamination from dust/reagents dominates at ppb — acid-washed vessels and blanks are essential. Safety: pressure digestion only by trained staff."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "FSSAI contaminant limits product-specific — verify current limits. Chronic toxicity, export rejection, brand damage."
      }
    ]
  },
  {
    "id": "uni-pesticide",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Pesticide Residues — GC-MS/MS & LC-MS/MS (QuEChERS)",
    "shortSummary": "Multi-residue safety in fruits, vegetables, cereals and spices.",
    "detailedScientificRationale": "Residues must be below MRL for each pesticide-commodity pair; export markets often stricter.",
    "detailedTestPrinciple": "QuEChERS extracts pesticides into acetonitrile with salts, dispersive SPE clean-up, then GC-MS/MS (volatile) and LC-MS/MS (polar) quantify hundreds of residues by MRM transitions.",
    "formulaBreakdown": {
      "formula": "mg/kg from calibration; recovery 70-120% acceptable in validation",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Spike recovery 90% at 0.01 mg/kg shows method fit at MRL level.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 2007.01 QuEChERS; EN 15662",
    "reagentsAndApparatus": [
      "QuEChERS kits, centrifuge",
      "GC-MS/MS and LC-MS/MS",
      "Pesticide reference standards",
      "Matrix-matched calibration"
    ],
    "prescribedLimit": "MRL per pesticide-commodity in FSSAI/Codex — verify current MRL.",
    "riskIfFailed": "Illegal residue, export consignment rejection, health risk.",
    "procedureSteps": [
      "Homogenise 10 g, extract with acetonitrile + salts",
      "dSPE clean-up with MgSO4/PSA/C18",
      "Split extract to GC and LC systems",
      "Quantify vs matrix-matched standards, confirm ion ratios",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Homogenise 10 g, extract with acetonitrile + salts",
        "action": "Homogenise 10 g, extract with acetonitrile + salts",
        "scientificMechanism": "QuEChERS extracts pesticides into acetonitrile with salts, dispersive SPE clean-up, then GC-MS/MS (volatile) and LC-MS/MS (polar) quantify hundreds of residues by MRM transitions."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "dSPE clean-up with MgSO4/PSA/C18",
        "action": "dSPE clean-up with MgSO4/PSA/C18",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Split extract to GC and LC systems",
        "action": "Split extract to GC and LC systems",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Quantify vs matrix-matched standards, confirm ion ratios",
        "action": "Quantify vs matrix-matched standards, confirm ion ratios",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Matrix effects suppress/enhance LC-MS signal — matrix-matched calibration is mandatory."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "MRL per pesticide-commodity in FSSAI/Codex — verify current MRL. Illegal residue, export consignment rejection, health risk."
      }
    ]
  },
  {
    "id": "uni-mycotoxin",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Mycotoxins — Aflatoxin & Ochratoxin",
    "shortSummary": "Fungal toxin safety in groundnut, maize, spices, milk (aflatoxin M1).",
    "detailedScientificRationale": "Aflatoxin B1 is a potent carcinogen; sorting/drying prevention is cheaper than testing finished lots.",
    "detailedTestPrinciple": "Immunoaffinity column selectively binds aflatoxins, eluted and quantified by HPLC-fluorescence after derivatisation, or LC-MS/MS multi-toxin method. ELISA for screening.",
    "formulaBreakdown": {
      "formula": "ug/kg from calibration x dilution / sample mass",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Total aflatoxin 12 ug/kg in groundnut — compare with current FSSAI/export limit before release.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 991.31 / 2005.08; FSSAI Contaminants Regulations",
    "reagentsAndApparatus": [
      "Immunoaffinity columns",
      "HPLC-FLD or LC-MS/MS",
      "Aflatoxin standards (toxic — handle with care)",
      "Blender, filtration apparatus"
    ],
    "prescribedLimit": "Very low ug/kg limits, product-specific — verify current FSSAI limit.",
    "riskIfFailed": "Carcinogen exposure, export rejection, lot destruction.",
    "procedureSteps": [
      "Grind and extract large representative sample (toxin is heterogeneous)",
      "Clean extract on immunoaffinity column",
      "Elute, derivatise if needed, HPLC quantify B1/B2/G1/G2",
      "Report total and B1 separately",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Grind and extract large representative sample (toxin is hete",
        "action": "Grind and extract large representative sample (toxin is heterogeneous)",
        "scientificMechanism": "Immunoaffinity column selectively binds aflatoxins, eluted and quantified by HPLC-fluorescence after derivatisation, or LC-MS/MS multi-toxin method. ELISA for screening."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Clean extract on immunoaffinity column",
        "action": "Clean extract on immunoaffinity column",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Elute, derivatise if needed, HPLC quantify B1/B2/G1/G2",
        "action": "Elute, derivatise if needed, HPLC quantify B1/B2/G1/G2",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Report total and B1 separately",
        "action": "Report total and B1 separately",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Sampling error exceeds analytical error — take large aggregate sample and grind entire laboratory sample. Standards are highly toxic."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Very low ug/kg limits, product-specific — verify current FSSAI limit. Carcinogen exposure, export rejection, lot destruction."
      }
    ]
  },
  {
    "id": "uni-allergen",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Allergen Testing — ELISA & Lateral Flow",
    "shortSummary": "Gluten, milk, peanut, soy, egg cross-contact control.",
    "detailedScientificRationale": "Allergen labelling and cleaning validation protect allergic consumers; gluten-free claims need quantitative proof.",
    "detailedTestPrinciple": "Sandwich ELISA: capture antibody binds allergen protein, enzyme-labelled antibody produces colour proportional to concentration. Lateral flow gives rapid yes/no at line.",
    "formulaBreakdown": {
      "formula": "Gluten mg/kg from curve; gluten-free threshold is 20 mg/kg in Codex/FSSAI claim rules — verify.",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Gluten-free: max 20 mg/kg gluten — verify current claim rule.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 2012.01 (gluten R5 ELISA); FSSAI labelling allergen rules",
    "reagentsAndApparatus": [
      "ELISA kits (gluten/milk/peanut/soy/egg)",
      "Microplate reader",
      "Lateral flow strips for line checks",
      "Extraction buffers"
    ],
    "prescribedLimit": "Result 8 mg/kg gluten supports gluten-free claim if sampling representative.",
    "riskIfFailed": "Anaphylaxis risk, recall, false free-from claim.",
    "procedureSteps": [
      "Extract sample per kit protocol",
      "Run standards, blank, positive control and samples in duplicate",
      "Develop colour, stop, read absorbance",
      "Calculate mg/kg from standard curve",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Extract sample per kit protocol",
        "action": "Extract sample per kit protocol",
        "scientificMechanism": "Sandwich ELISA: capture antibody binds allergen protein, enzyme-labelled antibody produces colour proportional to concentration. Lateral flow gives rapid yes/no at line."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Run standards, blank, positive control and samples in duplic",
        "action": "Run standards, blank, positive control and samples in duplicate",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Develop colour, stop, read absorbance",
        "action": "Develop colour, stop, read absorbance",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Calculate mg/kg from standard curve",
        "action": "Calculate mg/kg from standard curve",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Heat-processed allergens may lose antibody binding — choose kit validated for matrix."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Result 8 mg/kg gluten supports gluten-free claim if sampling representative. Anaphylaxis risk, recall, false free-from claim."
      }
    ]
  },
  {
    "id": "uni-gmo",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "GMO Screening — PCR Basics",
    "shortSummary": "GM ingredient detection for labelling/export compliance.",
    "detailedScientificRationale": "India permits limited GM imports/processing with approvals; export buyers often require non-GMO certification.",
    "detailedTestPrinciple": "DNA extracted, PCR amplifies screening elements (35S promoter, NOS terminator) and event-specific sequences; real-time PCR quantifies % GM vs reference gene.",
    "formulaBreakdown": {
      "formula": "GM % = GM copy number / reference gene copy number x 100",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Screen positive, event quantified 0.4% — compare with buyer/regulatory threshold.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "ISO 21569 / 21570; AOAC GMO methods",
    "reagentsAndApparatus": [
      "DNA extraction kit",
      "Real-time PCR instrument",
      "Primers/probes, positive/negative controls",
      "Inhibition control"
    ],
    "prescribedLimit": "Thresholds vary by market/approval — verify current FSSAI/GEAC rules.",
    "riskIfFailed": "Unapproved GM presence, export rejection.",
    "procedureSteps": [
      "Extract DNA, check purity/quantity",
      "Screen 35S/NOS; if positive, event-specific PCR",
      "Quantify against certified reference material",
      "Include extraction blank and inhibition control",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Extract DNA, check purity/quantity",
        "action": "Extract DNA, check purity/quantity",
        "scientificMechanism": "DNA extracted, PCR amplifies screening elements (35S promoter, NOS terminator) and event-specific sequences; real-time PCR quantifies % GM vs reference gene."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Screen 35S/NOS; if positive, event-specific PCR",
        "action": "Screen 35S/NOS; if positive, event-specific PCR",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Quantify against certified reference material",
        "action": "Quantify against certified reference material",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Include extraction blank and inhibition control",
        "action": "Include extraction blank and inhibition control",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "PCR contamination causes false positives — separate pre/post-PCR areas and controls every run."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Thresholds vary by market/approval — verify current FSSAI/GEAC rules. Unapproved GM presence, export rejection."
      }
    ]
  },
  {
    "id": "uni-shelflife",
    "category": "Universal Food Testing",
    "testType": "Physical",
    "productName": "Universal Food Products",
    "testName": "Shelf-Life & Accelerated Stability Study",
    "shortSummary": "Expiry/best-before dating with scientific evidence.",
    "detailedScientificRationale": "Best-before must be evidence-based; accelerated data supports but does not replace real-time confirmation.",
    "detailedTestPrinciple": "Store product at real-time and accelerated conditions (e.g. 37-45°C, high RH), test chemical/micro/sensory markers over time, model degradation rate (Q10/Arrhenius) to predict shelf life.",
    "formulaBreakdown": {
      "formula": "Q10 approx 2: rate doubles per 10°C rise (rule of thumb, verify per product)",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "PV limit reached in 3 months at 37°C; Q10=2 predicts about 6 months at 27°C — confirm real-time.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "FSSAI Labelling Regulations; ICH-style stability principles adapted to food",
    "reagentsAndApparatus": [
      "Stability chambers",
      "Sampling plan with pull points",
      "Marker tests: PV, aw, moisture, micro, sensory",
      "Packaging barrier data (OTR/WVTR)"
    ],
    "prescribedLimit": "FSSAI shelf-life labelling rules; date must be supported by study.",
    "riskIfFailed": "Premature spoilage, returns, or unnecessarily short date losing sales.",
    "procedureSteps": [
      "Define failure criteria before study",
      "Store replicates at ambient + accelerated conditions",
      "Pull and test at planned intervals",
      "Plot marker vs time, estimate time to limit, confirm real-time",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Define failure criteria before study",
        "action": "Define failure criteria before study",
        "scientificMechanism": "Store product at real-time and accelerated conditions (e.g. 37-45°C, high RH), test chemical/micro/sensory markers over time, model degradation rate (Q10/Arrhenius) to predict shelf life."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Store replicates at ambient + accelerated conditions",
        "action": "Store replicates at ambient + accelerated conditions",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Pull and test at planned intervals",
        "action": "Pull and test at planned intervals",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Plot marker vs time, estimate time to limit, confirm real-ti",
        "action": "Plot marker vs time, estimate time to limit, confirm real-time",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Accelerated heat can change failure mechanism (fat melting) — do not extrapolate blindly."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "FSSAI shelf-life labelling rules; date must be supported by study. Premature spoilage, returns, or unnecessarily short date losing sales."
      }
    ]
  },
  {
    "id": "uni-migration",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Packaging Migration — Overall & Specific",
    "shortSummary": "Food-contact material safety for plastics, cans and laminates.",
    "detailedScientificRationale": "Migrants must stay below legal limits; fatty/acidic foods and heat increase migration.",
    "detailedTestPrinciple": "Food simulants (water, 3% acetic acid, 10%/50% ethanol, oil) contact packaging at time/temperature of use; overall migration weighed after evaporation, specific migrants (BPA, phthalates, metals) by GC/LC-MS or ICP.",
    "formulaBreakdown": {
      "formula": "Overall migration mg/dm2 = residue mg / contact area dm2",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Residue 4 mg from 1 dm2: 4 mg/dm2 — compare with current FSSAI packaging limit.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "FSSAI Packaging Regulations; IS 9845",
    "reagentsAndApparatus": [
      "Migration cells / filled packs",
      "Food simulants",
      "Analytical balance, oven",
      "GC-MS/LC-MS/ICP for specific migrants"
    ],
    "prescribedLimit": "FSSAI Food Packaging Regulations limits — verify current overall/specific limits.",
    "riskIfFailed": "Chemical contamination, taint, regulatory ban of packaging.",
    "procedureSteps": [
      "Select simulant matching food type",
      "Expose known area/volume at worst-case time-temperature",
      "Evaporate simulant, weigh residue for overall migration",
      "Analyse specific migrants instrumentally",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Select simulant matching food type",
        "action": "Select simulant matching food type",
        "scientificMechanism": "Food simulants (water, 3% acetic acid, 10%/50% ethanol, oil) contact packaging at time/temperature of use; overall migration weighed after evaporation, specific migrants (BPA, phthalates, metals) by GC/LC-MS or ICP."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Expose known area/volume at worst-case time-temperature",
        "action": "Expose known area/volume at worst-case time-temperature",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Evaporate simulant, weigh residue for overall migration",
        "action": "Evaporate simulant, weigh residue for overall migration",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Analyse specific migrants instrumentally",
        "action": "Analyse specific migrants instrumentally",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Wrong simulant underestimates migration — fatty food needs fatty simulant, acidic needs acetic acid."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "FSSAI Food Packaging Regulations limits — verify current overall/specific limits. Chemical contamination, taint, regulatory ban of packaging."
      }
    ]
  },
  {
    "id": "uni-honey-sugar",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Honey & Sugar Quality — HMF, Diastase, Sucrose, Purity",
    "shortSummary": "Honey authenticity and sugar grade quality.",
    "detailedScientificRationale": "Honey adulteration with syrups is common; combined markers plus isotope testing expose fraud.",
    "detailedTestPrinciple": "HMF by HPLC/UV rises with heat/storage; diastase enzyme activity falls with heating; sugar profile by HPLC detects syrup adulteration; polarimetry/Brix for sugar purity.",
    "formulaBreakdown": {
      "formula": "HMF mg/kg from calibration; fructose/glucose ratio indicates crystallisation tendency",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "HMF 12 mg/kg with active diastase suggests fresh, gently handled honey.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 980.23; FSSAI honey standard",
    "reagentsAndApparatus": [
      "HPLC-RI/UV",
      "Refractometer",
      "Polarimeter",
      "Diastase reagents, spectrophotometer"
    ],
    "prescribedLimit": "FSSAI honey standards (HMF, sucrose, moisture) — verify current limits.",
    "riskIfFailed": "Syrup-adulterated honey, fermented honey from high moisture.",
    "procedureSteps": [
      "Measure moisture by refractometer",
      "HMF and sugar profile by HPLC",
      "Diastase activity by starch-iodine method",
      "Compare profile with floral-source expectations",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Measure moisture by refractometer",
        "action": "Measure moisture by refractometer",
        "scientificMechanism": "HMF by HPLC/UV rises with heat/storage; diastase enzyme activity falls with heating; sugar profile by HPLC detects syrup adulteration; polarimetry/Brix for sugar purity."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "HMF and sugar profile by HPLC",
        "action": "HMF and sugar profile by HPLC",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Diastase activity by starch-iodine method",
        "action": "Diastase activity by starch-iodine method",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Compare profile with floral-source expectations",
        "action": "Compare profile with floral-source expectations",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Single marker can be gamed — use profile of HMF + diastase + sugars together."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "FSSAI honey standards (HMF, sucrose, moisture) — verify current limits. Syrup-adulterated honey, fermented honey from high moisture."
      }
    ]
  },
  {
    "id": "uni-fruitveg",
    "category": "Universal Food Testing",
    "testType": "Physical",
    "productName": "Universal Food Products",
    "testName": "Fruits & Vegetables — Maturity, TSS/Acid Ratio, Firmness, Residues",
    "shortSummary": "Harvest maturity and fresh-produce quality grading.",
    "detailedScientificRationale": "Correct maturity decides flavour, transport life and ripening behaviour; residues decide market acceptance.",
    "detailedTestPrinciple": "TSS by refractometer, acidity by titration, ratio indicates eating quality; firmness by penetrometer; colour charts; pesticide/heavy-metal testing for safety.",
    "formulaBreakdown": {
      "formula": "TSS/acid ratio = Brix / acidity %",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Mango Brix 18, acidity 0.30%: ratio 60 — sweet eating quality.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC 932.12; Codex fresh produce standards",
    "reagentsAndApparatus": [
      "Refractometer",
      "Penetrometer (8/11 mm tips)",
      "Titration setup for acidity",
      "Colour charts / colorimeter"
    ],
    "prescribedLimit": "Commodity grade standards (Agmark/FSSAI MRL) — verify.",
    "riskIfFailed": "Immature sour fruit, rapid decay, residue rejection.",
    "procedureSteps": [
      "Sample representative fruits from lot",
      "Measure TSS and titratable acidity, calculate ratio",
      "Firmness on peeled opposite cheeks",
      "Send composite sample for pesticide/heavy-metal screen",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Sample representative fruits from lot",
        "action": "Sample representative fruits from lot",
        "scientificMechanism": "TSS by refractometer, acidity by titration, ratio indicates eating quality; firmness by penetrometer; colour charts; pesticide/heavy-metal testing for safety."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Measure TSS and titratable acidity, calculate ratio",
        "action": "Measure TSS and titratable acidity, calculate ratio",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Firmness on peeled opposite cheeks",
        "action": "Firmness on peeled opposite cheeks",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Send composite sample for pesticide/heavy-metal screen",
        "action": "Send composite sample for pesticide/heavy-metal screen",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Single fruit misrepresents lot — sample across crates and positions."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "Commodity grade standards (Agmark/FSSAI MRL) — verify. Immature sour fruit, rapid decay, residue rejection."
      }
    ]
  },
  {
    "id": "uni-nutrition-vitamins",
    "category": "Universal Food Testing",
    "testType": "Chemical",
    "productName": "Universal Food Products",
    "testName": "Vitamins & Minerals for Fortified Foods",
    "shortSummary": "Fortification compliance: vitamin A/D, iron, iodine, folic acid.",
    "detailedScientificRationale": "Fortified staples (oil, milk, atta, salt) must deliver declared micronutrient through shelf life without excess.",
    "detailedTestPrinciple": "Vitamins by HPLC after saponification/extraction (fat-soluble) or LC-MS (water-soluble); minerals by ICP-OES/MS; iodine by titration/ICP-MS.",
    "formulaBreakdown": {
      "formula": "Result per 100 g vs declared; % retention = found/added x 100",
      "variables": [
        {
          "symbol": "V",
          "description": "Titre / measured value"
        },
        {
          "symbol": "B",
          "description": "Blank value"
        },
        {
          "symbol": "N",
          "description": "Normality of standard solution"
        }
      ],
      "practicalExample": "Salt iodine 22 mg/kg at retail vs production 30 mg/kg shows storage loss — check packaging.",
      "factorOrigin": "Factors come from molar masses and unit conversion; always show blank correction and dilution factor in the worksheet."
    },
    "referenceStandard": "AOAC vitamin methods; FSSAI Fortification Regulations",
    "reagentsAndApparatus": [
      "HPLC-UV/FLD",
      "ICP-OES/MS",
      "Vitamin/mineral standards, light protection",
      "Microwave digestion"
    ],
    "prescribedLimit": "FSSAI Fortification Regulations ranges — verify current levels.",
    "riskIfFailed": "Deficiency programme failure or excess intake.",
    "procedureSteps": [
      "Protect samples from light/oxygen",
      "Extract/saponify for vitamins, digest for minerals",
      "Quantify vs standards with recovery check",
      "Compare with fortification range including overage",
      "Record result with unit, method, temperature/conditions, analyst and duplicate agreement; compare with current product specification before release."
    ],
    "flowchartSteps": [
      {
        "stepNumber": 1,
        "phaseName": "Prepare",
        "title": "Protect samples from light/oxygen",
        "action": "Protect samples from light/oxygen",
        "scientificMechanism": "Vitamins by HPLC after saponification/extraction (fat-soluble) or LC-MS (water-soluble); minerals by ICP-OES/MS; iodine by titration/ICP-MS."
      },
      {
        "stepNumber": 2,
        "phaseName": "Measure",
        "title": "Extract/saponify for vitamins, digest for minerals",
        "action": "Extract/saponify for vitamins, digest for minerals",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 3,
        "phaseName": "Calculate",
        "title": "Quantify vs standards with recovery check",
        "action": "Quantify vs standards with recovery check",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      },
      {
        "stepNumber": 4,
        "phaseName": "Decide",
        "title": "Compare with fortification range including overage",
        "action": "Compare with fortification range including overage",
        "scientificMechanism": "Controlled condition ensures accuracy and repeatability; record actual value, not assumed value."
      }
    ],
    "factorsExplanation": [
      {
        "question": "Common errors and safety — what must be controlled?",
        "answer": "Vitamins degrade in light/air during analysis — amber glassware, antioxidants, quick work."
      },
      {
        "question": "How should the result be interpreted?",
        "answer": "FSSAI Fortification Regulations ranges — verify current levels. Deficiency programme failure or excess intake."
      }
    ]
  },
];
