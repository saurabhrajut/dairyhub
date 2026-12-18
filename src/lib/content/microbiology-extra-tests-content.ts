// Additional Microbiology test methods (2026-12-19 upgrade).
// Scientific SOPs added to the existing 17 tests: principle, media/incubation,
// procedure, worked calculation, interpretation, common errors and safety.
// Hindi principle in Hinglish; procedure/calculation in scientific English (lab standard).
export const microbiologyExtraTests = {
  "hi": [
    {
      "id": "ecoli",
      "title": "E. coli Count / Detection",
      "principle": "E. coli faecal contamination ka sabse pakka indicator hai. 44°C par lactose ferment karke gas, indole production aur TBX par blue-green colonies iski pehchan hain.",
      "procedure": "<h4>Media / Incubation</h4><p>TBX agar 44°C/24 h or EMB 37°C/24 h; MPN in EC broth 44°C</p><h4>Procedure</h4><p>Prepare decimal dilutions in buffered peptone water. Pour/spread plate on TBX, incubate 44±1°C for 24 h. Count blue-green colonies. Confirm doubtful colonies by indole test at 44°C (Kovac reagent red ring). For MPN, inoculate EC broth with Durham tubes, read acid+gas.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>42 blue-green colonies on 10^-2 plate (1 ml) = 42 x 100 = 4,200 CFU/ml. Report CFU/ml or MPN/ml with dilution used.</p><h4>Interpretation</h4><p>E. coli in pasteurised milk/products indicates post-pasteurisation faecal contamination - batch is unsafe. Verify current FSSAI microbiological criteria for the product before release; do not rely on old limits.</p><h4>Common Errors &amp; Safety</h4><p>Incubating TBX below 43°C allows other coliforms; overcrowded plates mask sheen. Handle as BSL-2, disinfect spills, autoclave plates before disposal.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "coliform_mpn",
      "title": "Coliform MPN Method",
      "principle": "Jab count kam ho ya sample turbid ho, positive tubes ke pattern se statistical estimate nikala jata hai.",
      "procedure": "<h4>Media / Incubation</h4><p>MacConkey broth (presumptive) 37°C/24-48 h; brilliant green bile broth confirmatory 37°C; EC broth 44°C for faecal coliform</p><h4>Procedure</h4><p>Inoculate 3 or 5 tubes each of 10, 1 and 0.1 ml (or dilutions) into MacConkey broth with Durham tubes. Incubate, record acid+gas positives, confirm in BGLB, read MPN from standard table.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>Pattern 3-2-0 (10,1,0.1 ml) gives MPN approx 93/100 ml from the standard 3-tube table. Always quote tube combination used.</p><h4>Interpretation</h4><p>Useful for water, raw milk grading and low-count products. Presumptive positives without confirmation overestimate coliforms.</p><h4>Common Errors &amp; Safety</h4><p>Gas from non-coliforms, missed small gas bubbles, wrong table for tube combination. Flame tube mouths, use sterile pipettes per dilution.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "staph_aureus",
      "title": "Staphylococcus aureus Count",
      "principle": "S. aureus zyada count par heat-stable enterotoxin banata hai jo pasteurisation se bhi nahi marta. Baird-Parker par black colonies + clear halo, coagulase se confirm.",
      "procedure": "<h4>Media / Incubation</h4><p>Baird-Parker agar + egg yolk tellurite, 37°C/24-48 h</p><h4>Procedure</h4><p>Spread 0.1 ml dilutions (or 1 ml over 3 plates for low counts). Incubate 37°C, examine at 24 and 48 h. Count typical black shiny colonies with halo, confirm selected colonies by tube coagulase (rabbit plasma clot).</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>28 typical colonies from 0.1 ml of 10^-2 dilution = 28 / (0.1 x 0.01) = 28,000 CFU/ml, corrected by proportion coagulase-positive.</p><h4>Interpretation</h4><p>High counts indicate handler contamination (skin/nose) and toxin risk in cheese, cream, ice cream. Verify current FSSAI criteria; toxin is not destroyed by reheating.</p><h4>Common Errors &amp; Safety</h4><p>Other staphylococci mimic colonies; tellurite-sensitive strains may be missed. Coagulase plasma must be fresh; BSL-2 handling.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "bacillus_cereus",
      "title": "Bacillus cereus Count",
      "principle": "Spore-forming pathogen hai; diarrhoea aur vomiting (cereulide toxin) karta hai. MYP par pink colonies + white halo pehchan hai.",
      "procedure": "<h4>Media / Incubation</h4><p>MYP agar 30°C/24-48 h; confirm haemolysis on blood agar</p><h4>Procedure</h4><p>Spread dilutions on MYP, incubate 30°C. Count pink colonies with white precipitate halo. Confirm by haemolytic activity and typical morphology (large Gram-positive rods with spores).</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>35 typical colonies, 0.1 ml of 10^-3 = 35/(0.1x0.001)=350,000 CFU/ml - high risk level, hold product.</p><h4>Interpretation</h4><p>Counts above roughly 10^5 CFU/g are associated with illness. Spores survive pasteurisation and cooking; control by rapid cooling and cold chain. Verify FSSAI criteria.</p><h4>Common Errors &amp; Safety</h4><p>B. thuringiensis and other Bacillus spp. look similar on MYP - confirmation matters. Do not taste suspect food.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "clostridium",
      "title": "Sulphite-Reducing Clostridia",
      "principle": "Anaerobic spore-formers sulphite ko sulphide me badal kar medium kala kar dete hain. Faecal contamination ka indicator hai.",
      "procedure": "<h4>Media / Incubation</h4><p>SPS agar or iron sulphite agar, anaerobic 37°C/24-48 h; TSC agar for C. perfringens</p><h4>Procedure</h4><p>Heat-shock sample if spore count required. Pour plates, overlay, incubate anaerobically (jar with gas pack + indicator). Count black colonies; confirm C. perfringens by stormy fermentation in iron milk / acid phosphatase per method.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>18 black colonies from 1 ml of 10^-1 = 180 CFU/ml. Report anaerobic conditions used.</p><h4>Interpretation</h4><p>Presence in cheese (late blowing by C. tyrobutyricum spores), cooked products and spices is a quality/safety concern. Verify product criteria.</p><h4>Common Errors &amp; Safety</h4><p>Oxygen leakage in jar gives false negatives - always use anaerobic indicator. Blackening also from other sulphite reducers.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "enterobacteriaceae_count",
      "title": "Enterobacteriaceae Count",
      "principle": "Coliform se bada hygiene indicator group hai; pasteurisation ke baad ki contamination pakadne me best hai.",
      "procedure": "<h4>Media / Incubation</h4><p>VRBG agar, pour plate + overlay, 37°C/24 h</p><h4>Procedure</h4><p>Pour 1 ml dilutions, overlay with VRBG to suppress spreading, incubate 37°C/24 h. Count pink-red colonies with precipitate zone; confirm oxidase-negative, glucose-fermenting if needed.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>64 colonies on 10^-2 plate = 6,400 CFU/ml Enterobacteriaceae.</p><h4>Interpretation</h4><p>Used in EU/FSSAI process hygiene criteria for pasteurised milk, ice cream, milk powder. Rising trend = sanitation failure even before coliforms appear.</p><h4>Common Errors &amp; Safety</h4><p>Overlay too hot kills cells; glucose fermenters from raw ingredients inflate counts in unpasteurised products.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "pseudomonas",
      "title": "Pseudomonas Count",
      "principle": "Refrigerated milk ka sabse bada spoiler hai; iske heat-stable enzymes UHT milk ko bhi gel/bitter kar dete hain.",
      "procedure": "<h4>Media / Incubation</h4><p>CFC agar 25°C/48 h (or cetrimide agar)</p><h4>Procedure</h4><p>Spread dilutions on CFC agar, incubate 25±1°C/48 h. Count colonies, note pigment/odour, confirm oxidase-positive. For raw milk, Pseudomonas count predicts keeping quality.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>90 colonies from 0.1 ml undiluted = 900 CFU/ml in pasteurised milk - investigate filler contamination.</p><h4>Interpretation</h4><p>Even low post-pasteurisation numbers shorten shelf life. Control water, fillers, gaskets and biofilms.</p><h4>Common Errors &amp; Safety</h4><p>CFC suppresses some strains; incubating at 37°C misses psychrotrophs. Pigment alone is not identification.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "lab_mrs",
      "title": "Lactic Acid Bacteria Count",
      "principle": "Fermentation ke hero bacteria hain. MRS agar par anaerobic incubation se count hota hai.",
      "procedure": "<h4>Media / Incubation</h4><p>MRS agar pH 5.7, 30-37°C/48-72 h anaerobic or microaerophilic; M17 for lactococci/streptococci</p><h4>Procedure</h4><p>Pour/spread dilutions of dahi, yoghurt, cheese, starter. Incubate anaerobically. Count small white/cream colonies. Use M17 at 30/37°C for Lactococcus/Streptococcus thermophilus in yoghurt.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>120 colonies on 10^-6 plate (1 ml) = 1.2 x 10^8 CFU/ml - typical good dahi/yoghurt range.</p><h4>Interpretation</h4><p>Low LAB in fermented products = weak culture, phage or antibiotic inhibition. Product standards specify minimum viable counts - verify current FSSAI standard.</p><h4>Common Errors &amp; Safety</h4><p>Aerobic incubation undercounts lactobacilli; MRS also grows some yeasts/leuconostocs. Record medium + atmosphere with result.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "phosphatase",
      "title": "Alkaline Phosphatase Test",
      "principle": "Pasteurisation sahi hua ya nahi, ye test batata hai. Enzyme bacha hai matlab raw milk mila ya heating kam hui.",
      "procedure": "<h4>Media / Incubation</h4><p>Disodium phenyl phosphate buffer pH 9.6, 37°C; or fluorometric (Fluorophos) method</p><h4>Procedure</h4><p>Add milk to buffered substrate, incubate 37°C, develop colour with Gibbs reagent / measure p-nitrophenol yellow against standards. Fluorometric method reports mU/L with low detection limit.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>Colour equivalent to 10 microgram phenol/ml or fluorometric value above the method cut-off (commonly 350 mU/L for cow milk) = positive. Use your validated cut-off.</p><h4>Interpretation</h4><p>Positive phosphatase in pasteurised milk/cream/ice-cream mix = process failure, hold batch and check pasteuriser records/FDV.</p><h4>Common Errors &amp; Safety</h4><p>Reactivated phosphatase in UHT/cream, microbial phosphatase, and flavourings can give false positives. Include raw and boiled controls.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "resazurin_test",
      "title": "Resazurin Test",
      "principle": "Rang badalne ki speed se raw milk quality grade hoti hai - platform par quick test hai.",
      "procedure": "<h4>Media / Incubation</h4><p>Resazurin tablet solution in milk, 37°C water bath, comparator disc</p><h4>Procedure</h4><p>Add 1 ml resazurin solution to 10 ml milk, incubate 37°C protected from light. Read disc number at fixed time (10 min / 1 h method) against comparator with blank tube.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>Disc 6 = excellent, 4-5 = good/fair, 1-2 = poor, 0 = very poor (grading per IS method in use). Record time and disc.</p><h4>Interpretation</h4><p>Used for raw milk reception grading and payment/acceptance decisions along with MBRT/SPC correlation.</p><h4>Common Errors &amp; Safety</h4><p>Light, temperature variation and mastitis milk distort results. Prepare dye solution fresh, protect from sunlight.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "water_micro",
      "title": "Water Microbiology Test",
      "principle": "Plant ka paani peene layak hona chahiye. 100 ml filter karke E. coli/coliform zero hona chahiye.",
      "procedure": "<h4>Media / Incubation</h4><p>m-Endo / chromogenic coliform agar, 37°C/24 h; TPC on PCA/yeast extract agar 22/37°C</p><h4>Procedure</h4><p>Filter 100 ml water aseptically, place membrane grid-up on agar without air bubbles, incubate. Count typical colonies; confirm E. coli. Sample from points of use, storage tank and RO outlet.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>0 colonies/100 ml = pass. 3 coliform colonies/100 ml = fail - disinfect, flush, resample.</p><h4>Interpretation</h4><p>IS 10500 potable water: E. coli absent in 100 ml. Water is a direct ingredient and final rinse - failures contaminate product.</p><h4>Common Errors &amp; Safety</h4><p>Chlorine carryover gives false negatives - use sodium thiosulphate bottles. Sample after flushing tap, do not touch membrane.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "commercial_sterility",
      "title": "Commercial Sterility Test",
      "principle": "UHT/sterilised pack band karke incubate karne se pata chalta hai andar koi jeev bacha to nahi.",
      "procedure": "<h4>Media / Incubation</h4><p>Incubate packs 30-37°C/7-14 days and 55°C for thermophiles; then pH, microscopy, plating on PCA/anaerobic media</p><h4>Procedure</h4><p>Select packs across the run, incubate unopened, inspect swelling/leakage. Aseptically open, check odour/pH vs control, plate aerobically and anaerobically, examine stained smear.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>pH drop >0.3 units vs control, swelling, or any growth on plating = non-sterile. No change + no growth = commercially sterile.</p><h4>Interpretation</h4><p>Failure means aseptic/retort process or seal integrity problem - hold entire batch, do not release on retest alone.</p><h4>Common Errors &amp; Safety</h4><p>Opening packs non-aseptically contaminates test. Incubation temperature must match product type (mesophile/thermophile).</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "imvic",
      "title": "IMViC Tests",
      "principle": "Faecal E. coli aur environmental coliform me farak karne ke 4 biochemical tests hain.",
      "procedure": "<h4>Media / Incubation</h4><p>Tryptone water, MR-VP broth, Simmons citrate agar, 37°C/24-48 h</p><h4>Procedure</h4><p>Inoculate pure culture into each medium. Indole: Kovac reagent red ring. MR: methyl red stays red (mixed acid). VP: alpha-naphthol+KOH red (acetoin). Citrate: green to blue with growth.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>E. coli: Indole +, MR +, VP -, Citrate -. Enterobacter/Klebsiella: -, -, +, + (typical patterns).</p><h4>Interpretation</h4><p>Confirms faecal origin of coliforms in water/milk investigations and identifies isolates from selective plates.</p><h4>Common Errors &amp; Safety</h4><p>Mixed cultures ruin patterns - always start from a single pure colony. Read VP within 15-30 min of reagents.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "gram_stain",
      "title": "Gram Staining",
      "principle": "Bacteria ki pehchan ka pehla step hai - purple Gram-positive, pink Gram-negative.",
      "procedure": "<h4>Media / Incubation</h4><p>Crystal violet, Gram iodine, alcohol/acetone, safranin; microscope oil immersion</p><h4>Procedure</h4><p>Prepare thin smear, heat-fix. Crystal violet 1 min, rinse; iodine 1 min; decolourise alcohol few seconds till runoff clear; safranin 30-60 s; rinse, dry, examine under oil immersion. Note shape, arrangement, spores.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>Purple cocci in chains = streptococci/lactococci; pink rods = coliforms/Pseudomonas; purple rods with spores = Bacillus/Clostridium.</p><h4>Interpretation</h4><p>Guides identification of isolates, starter purity checks and contamination investigations within minutes.</p><h4>Common Errors &amp; Safety</h4><p>Over-decolourisation makes Gram-positive look pink; old cultures stain Gram-variable. Use fresh culture and control slides.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "biochemical_tests",
      "title": "Catalase, Coagulase, Oxidase Tests",
      "principle": "Teen rapid enzyme tests jo identification turant aage badhate hain.",
      "procedure": "<h4>Media / Incubation</h4><p>3% H2O2, rabbit plasma, oxidase reagent (TMPD) on filter paper</p><h4>Procedure</h4><p>Catalase: colony + H2O2 drop, instant bubbles = positive (avoid blood agar carryover). Coagulase: culture + plasma at 37°C, clot in 4-24 h = positive. Oxidase: smear colony on reagent paper, purple in 10-30 s = positive.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>Staphylococci catalase+, streptococci catalase-. S. aureus coagulase+. Pseudomonas oxidase+, Enterobacteriaceae oxidase-.</p><h4>Interpretation</h4><p>Key branch points in identification of dairy isolates and confirmation of S. aureus from Baird-Parker plates.</p><h4>Common Errors &amp; Safety</h4><p>Metal loops cause false oxidase; H2O2 on blood agar false catalase. Always run known positive/negative controls.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "spore_count",
      "title": "Aerobic Spore Count",
      "principle": "Spores pasteurisation se bach jate hain; UHT aur powder ke liye inka count critical hai.",
      "procedure": "<h4>Media / Incubation</h4><p>Heat shock 80°C/10 min (method-specific), PCA 30-37°C/48-72 h; special media for flat-sour spores in powders</p><h4>Procedure</h4><p>Heat sample in water bath with come-up time controlled, cool rapidly, plate dilutions on PCA (add starch/milk as per method), incubate and count. For milk powder, reconstitute and apply specified heat treatment.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>22 colonies on 10^-2 plate = 2,200 spores/ml. Compare with raw milk and powder specifications.</p><h4>Interpretation</h4><p>High spore load in raw milk causes UHT gelation, flat-sour spoilage and powder defects. Control silage/feed, udder hygiene, plant biofilms.</p><h4>Common Errors &amp; Safety</h4><p>Heat shock conditions change recovery - follow one standard method consistently and record it.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "thermoduric",
      "title": "Thermoduric Count",
      "principle": "Lab pasteurisation ke baad bhi bachne wale bacteria equipment ki safai ka haal batate hain.",
      "procedure": "<h4>Media / Incubation</h4><p>Lab pasteurisation 63°C/30 min, then PCA 30-32°C/48-72 h</p><h4>Procedure</h4><p>Pasteurise milk sample in sealed tube in water bath, cool, plate on PCA like SPC. Count colonies = thermoduric count. Compare with SPC of same milk.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>Thermoduric 8,000/ml with SPC 50,000/ml = high survivor fraction, suspect plant biofilm / poor CIP.</p><h4>Interpretation</h4><p>Used to audit cleaning of milking machines, pipelines, pasteurisers. Rising trend needs sanitation review.</p><h4>Common Errors &amp; Safety</h4><p>Temperature control of lab pasteurisation is critical; overheating kills thermodurics and underestimates.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "psychrotroph",
      "title": "Psychrotroph Count",
      "principle": "Thande me badhne wale bacteria shelf life kharab karte hain, enzymes heat se bhi nahi marte.",
      "procedure": "<h4>Media / Incubation</h4><p>PCA 6.5°C/10 days reference; rapid alternative 21°C/25 h (pre-incubation methods as validated)</p><h4>Procedure</h4><p>Plate dilutions on PCA, incubate at 6.5±0.5°C for 10 days, count colonies. Rapid methods incubate raw milk first then plate - use only validated correlation.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>15 colonies on 10^-3 plate = 15,000 psychrotrophs/ml in raw milk - poor keeping quality expected.</p><h4>Interpretation</h4><p>Predicts shelf life and enzyme spoilage risk. Control raw milk cooling time/temperature and storage duration before processing.</p><h4>Common Errors &amp; Safety</h4><p>Long incubation risks plate drying/contamination - seal plates, dedicated incubator. Report method with result.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "cronobacter",
      "title": "Cronobacter Detection",
      "principle": "Infant formula powder ke liye sabse khatarnak pathogen hai; sookhe environment me bhi zinda rehta hai.",
      "procedure": "<h4>Media / Incubation</h4><p>Buffered peptone water pre-enrichment, mLST/vancomycin selective enrichment 44°C, CCI chromogenic agar 41.5°C</p><h4>Procedure</h4><p>Pre-enrich specified quantity (e.g. 10 g units) in BPW, selective enrichment, streak on CCI agar. Blue-green colonies are presumptive; confirm biochemically/PCR. Environmental monitoring of dry areas is essential.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>Report absent/present in the quantity tested per sampling plan. Any positive in infant formula = reject and investigate dry-area hygiene.</p><h4>Interpretation</h4><p>Zero tolerance approach in infant formula standards - verify current FSSAI/Codex criteria and sampling plan.</p><h4>Common Errors &amp; Safety</h4><p>BSL-2 handling. Dry cleaning only in powder areas; water introduction spreads Cronobacter.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "direct_microscopic_count",
      "title": "Direct Microscopic Count",
      "principle": "Minutes me total bacteria ka andaza deta hai, zinda aur mare dono gin leta hai.",
      "procedure": "<h4>Media / Incubation</h4><p>Breed smear slides, methylene blue stain, oil immersion microscope with calibrated field</p><h4>Procedure</h4><p>Spread 0.01 ml milk over 1 cm2, dry, defat, fix, stain. Count bacteria/clumps in representative fields, average, multiply by microscope factor.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>Average 12 clumps/field x microscope factor 500,000 = 6,000,000/ml approx. Calibrate factor for your microscope.</p><h4>Interpretation</h4><p>Rapid raw-milk grading and investigation of high SPC; not valid for pasteurised milk viability or legal counts where culture method is specified.</p><h4>Common Errors &amp; Safety</h4><p>Uneven smear, clumping and stain debris cause error. Count clumps as one unit consistently.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "atp_test",
      "title": "ATP Test",
      "principle": "Cleaning sahi hui ya nahi, seconds me pata chal jata hai - CIP verification ka rapid tool hai.",
      "procedure": "<h4>Media / Incubation</h4><p>ATP swabs (surface/water), luminometer, manufacturer RLU limits</p><h4>Procedure</h4><p>Swab defined area with consistent technique, activate reagent, read RLU immediately. Trend by point; investigate failures by re-cleaning and re-swabbing. Validate RLU limits against plate counts for your plant.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>Example: limit <150 RLU pass for a filler surface on one instrument - limits are device/plant specific, never copy another plant's numbers.</p><h4>Interpretation</h4><p>Real-time sanitation verification before production start; complements, not replaces, microbiological swab counts.</p><h4>Common Errors &amp; Safety</h4><p>Sanitiser residues and product type affect RLU. Same swab technique and area every time.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "petrifilm",
      "title": "Petrifilm Method",
      "principle": "Ready-made plates hain, media banane ki jhanjhat nahi - routine QC ke liye asaan hai.",
      "procedure": "<h4>Media / Incubation</h4><p>Petrifilm AC (30-32°C/48 h), CC/EC (37/44°C/24 h) per manufacturer</p><h4>Procedure</h4><p>Pipette 1 ml dilution onto film, roll spreader, let gel, incubate stacked. Count red colonies; coliform colonies show gas bubbles; E. coli blue with gas on EC film.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>86 red colonies on 10^-3 film = 86,000 CFU/ml. Countable range per film type (e.g. 25-250).</p><h4>Interpretation</h4><p>Validated alternative for SPC/coliform in many dairy labs; faster turnaround of lab work, no media preparation.</p><h4>Common Errors &amp; Safety</h4><p>Viscous samples spread poorly; count only within range. Follow manufacturer incubation exactly.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "pcr_screening",
      "title": "PCR Pathogen Screening",
      "principle": "Culture ke 3-5 din ki jagah ek din me pathogen ka presumptive result mil jata hai.",
      "procedure": "<h4>Media / Incubation</h4><p>Enrichment broth, DNA extraction, real-time PCR kit with internal amplification control</p><h4>Procedure</h4><p>Enrich sample as per validated kit, extract DNA, run real-time PCR with positive, negative and internal controls. Ct value with valid control = presumptive positive; confirm by culture where regulation requires.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>No Ct / no amplification with valid internal control = negative. Ct 28 with valid controls = presumptive positive, hold batch pending confirmation.</p><h4>Interpretation</h4><p>Rapid batch release decisions for milk powder, cheese, ice cream. Dead-cell DNA can give positive after heat treatment - enrichment step reduces this.</p><h4>Common Errors &amp; Safety</h4><p>PCR inhibitors in milk fat/calcium cause false negatives - internal control must pass. Separate pre/post-PCR areas to prevent amplicon contamination.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    }
  ],
  "en": [
    {
      "id": "ecoli",
      "title": "Escherichia coli Count / Detection",
      "principle": "E. coli is the definitive faecal indicator. It ferments lactose with gas at 44°C, produces indole from tryptophan and beta-glucuronidase giving blue-green colonies on TBX and green metallic sheen on EMB.",
      "procedure": "<h4>Media / Incubation</h4><p>TBX agar 44°C/24 h or EMB 37°C/24 h; MPN in EC broth 44°C</p><h4>Procedure</h4><p>Prepare decimal dilutions in buffered peptone water. Pour/spread plate on TBX, incubate 44±1°C for 24 h. Count blue-green colonies. Confirm doubtful colonies by indole test at 44°C (Kovac reagent red ring). For MPN, inoculate EC broth with Durham tubes, read acid+gas.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>42 blue-green colonies on 10^-2 plate (1 ml) = 42 x 100 = 4,200 CFU/ml. Report CFU/ml or MPN/ml with dilution used.</p><h4>Interpretation</h4><p>E. coli in pasteurised milk/products indicates post-pasteurisation faecal contamination - batch is unsafe. Verify current FSSAI microbiological criteria for the product before release; do not rely on old limits.</p><h4>Common Errors &amp; Safety</h4><p>Incubating TBX below 43°C allows other coliforms; overcrowded plates mask sheen. Handle as BSL-2, disinfect spills, autoclave plates before disposal.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "coliform_mpn",
      "title": "Coliform MPN (Most Probable Number)",
      "principle": "Statistical estimation from the pattern of positive (acid+gas) tubes across dilutions, used when counts are low or sample is turbid/coloured.",
      "procedure": "<h4>Media / Incubation</h4><p>MacConkey broth (presumptive) 37°C/24-48 h; brilliant green bile broth confirmatory 37°C; EC broth 44°C for faecal coliform</p><h4>Procedure</h4><p>Inoculate 3 or 5 tubes each of 10, 1 and 0.1 ml (or dilutions) into MacConkey broth with Durham tubes. Incubate, record acid+gas positives, confirm in BGLB, read MPN from standard table.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>Pattern 3-2-0 (10,1,0.1 ml) gives MPN approx 93/100 ml from the standard 3-tube table. Always quote tube combination used.</p><h4>Interpretation</h4><p>Useful for water, raw milk grading and low-count products. Presumptive positives without confirmation overestimate coliforms.</p><h4>Common Errors &amp; Safety</h4><p>Gas from non-coliforms, missed small gas bubbles, wrong table for tube combination. Flame tube mouths, use sterile pipettes per dilution.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "staph_aureus",
      "title": "Staphylococcus aureus Count",
      "principle": "S. aureus produces heat-stable enterotoxin when counts exceed about 10^5 CFU/g. On Baird-Parker agar it forms black colonies with clear lecithinase halo; coagulase confirms.",
      "procedure": "<h4>Media / Incubation</h4><p>Baird-Parker agar + egg yolk tellurite, 37°C/24-48 h</p><h4>Procedure</h4><p>Spread 0.1 ml dilutions (or 1 ml over 3 plates for low counts). Incubate 37°C, examine at 24 and 48 h. Count typical black shiny colonies with halo, confirm selected colonies by tube coagulase (rabbit plasma clot).</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>28 typical colonies from 0.1 ml of 10^-2 dilution = 28 / (0.1 x 0.01) = 28,000 CFU/ml, corrected by proportion coagulase-positive.</p><h4>Interpretation</h4><p>High counts indicate handler contamination (skin/nose) and toxin risk in cheese, cream, ice cream. Verify current FSSAI criteria; toxin is not destroyed by reheating.</p><h4>Common Errors &amp; Safety</h4><p>Other staphylococci mimic colonies; tellurite-sensitive strains may be missed. Coagulase plasma must be fresh; BSL-2 handling.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "bacillus_cereus",
      "title": "Bacillus cereus Count",
      "principle": "Spore-forming pathogen causing diarrhoeal and emetic (cereulide) food poisoning. On MYP agar it is mannitol-negative (pink) and lecithinase-positive (white halo).",
      "procedure": "<h4>Media / Incubation</h4><p>MYP agar 30°C/24-48 h; confirm haemolysis on blood agar</p><h4>Procedure</h4><p>Spread dilutions on MYP, incubate 30°C. Count pink colonies with white precipitate halo. Confirm by haemolytic activity and typical morphology (large Gram-positive rods with spores).</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>35 typical colonies, 0.1 ml of 10^-3 = 35/(0.1x0.001)=350,000 CFU/ml - high risk level, hold product.</p><h4>Interpretation</h4><p>Counts above roughly 10^5 CFU/g are associated with illness. Spores survive pasteurisation and cooking; control by rapid cooling and cold chain. Verify FSSAI criteria.</p><h4>Common Errors &amp; Safety</h4><p>B. thuringiensis and other Bacillus spp. look similar on MYP - confirmation matters. Do not taste suspect food.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "clostridium",
      "title": "Sulphite-Reducing Clostridia / C. perfringens",
      "principle": "Anaerobic spore-formers reduce sulphite to sulphide, blackening iron-containing media. C. perfringens indicates faecal contamination and causes food poisoning in cooked, slow-cooled foods.",
      "procedure": "<h4>Media / Incubation</h4><p>SPS agar or iron sulphite agar, anaerobic 37°C/24-48 h; TSC agar for C. perfringens</p><h4>Procedure</h4><p>Heat-shock sample if spore count required. Pour plates, overlay, incubate anaerobically (jar with gas pack + indicator). Count black colonies; confirm C. perfringens by stormy fermentation in iron milk / acid phosphatase per method.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>18 black colonies from 1 ml of 10^-1 = 180 CFU/ml. Report anaerobic conditions used.</p><h4>Interpretation</h4><p>Presence in cheese (late blowing by C. tyrobutyricum spores), cooked products and spices is a quality/safety concern. Verify product criteria.</p><h4>Common Errors &amp; Safety</h4><p>Oxygen leakage in jar gives false negatives - always use anaerobic indicator. Blackening also from other sulphite reducers.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "enterobacteriaceae_count",
      "title": "Enterobacteriaceae Count (VRBG)",
      "principle": "Broader hygiene indicator than coliforms: glucose-fermenting, oxidase-negative Gram-negative rods on VRBG. Detects post-pasteurisation contamination including non-lactose fermenters.",
      "procedure": "<h4>Media / Incubation</h4><p>VRBG agar, pour plate + overlay, 37°C/24 h</p><h4>Procedure</h4><p>Pour 1 ml dilutions, overlay with VRBG to suppress spreading, incubate 37°C/24 h. Count pink-red colonies with precipitate zone; confirm oxidase-negative, glucose-fermenting if needed.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>64 colonies on 10^-2 plate = 6,400 CFU/ml Enterobacteriaceae.</p><h4>Interpretation</h4><p>Used in EU/FSSAI process hygiene criteria for pasteurised milk, ice cream, milk powder. Rising trend = sanitation failure even before coliforms appear.</p><h4>Common Errors &amp; Safety</h4><p>Overlay too hot kills cells; glucose fermenters from raw ingredients inflate counts in unpasteurised products.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "pseudomonas",
      "title": "Pseudomonas Count",
      "principle": "Aerobic Gram-negative psychrotrophs producing heat-stable proteases/lipases that spoil refrigerated milk, cream and cheese (bitterness, rancidity, gelation of UHT milk).",
      "procedure": "<h4>Media / Incubation</h4><p>CFC agar 25°C/48 h (or cetrimide agar)</p><h4>Procedure</h4><p>Spread dilutions on CFC agar, incubate 25±1°C/48 h. Count colonies, note pigment/odour, confirm oxidase-positive. For raw milk, Pseudomonas count predicts keeping quality.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>90 colonies from 0.1 ml undiluted = 900 CFU/ml in pasteurised milk - investigate filler contamination.</p><h4>Interpretation</h4><p>Even low post-pasteurisation numbers shorten shelf life. Control water, fillers, gaskets and biofilms.</p><h4>Common Errors &amp; Safety</h4><p>CFC suppresses some strains; incubating at 37°C misses psychrotrophs. Pigment alone is not identification.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "lab_mrs",
      "title": "Lactic Acid Bacteria Count (MRS)",
      "principle": "LAB (Lactobacillus, Lactococcus, Streptococcus, Leuconostoc) drive fermentation. MRS agar at pH 5.7 with anaerobic incubation selectively recovers lactobacilli.",
      "procedure": "<h4>Media / Incubation</h4><p>MRS agar pH 5.7, 30-37°C/48-72 h anaerobic or microaerophilic; M17 for lactococci/streptococci</p><h4>Procedure</h4><p>Pour/spread dilutions of dahi, yoghurt, cheese, starter. Incubate anaerobically. Count small white/cream colonies. Use M17 at 30/37°C for Lactococcus/Streptococcus thermophilus in yoghurt.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>120 colonies on 10^-6 plate (1 ml) = 1.2 x 10^8 CFU/ml - typical good dahi/yoghurt range.</p><h4>Interpretation</h4><p>Low LAB in fermented products = weak culture, phage or antibiotic inhibition. Product standards specify minimum viable counts - verify current FSSAI standard.</p><h4>Common Errors &amp; Safety</h4><p>Aerobic incubation undercounts lactobacilli; MRS also grows some yeasts/leuconostocs. Record medium + atmosphere with result.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "phosphatase",
      "title": "Alkaline Phosphatase Test",
      "principle": "Native milk alkaline phosphatase is inactivated at pasteurisation temperature-time, slightly above pathogen kill conditions, so residual activity proves under-heating or raw milk addition.",
      "procedure": "<h4>Media / Incubation</h4><p>Disodium phenyl phosphate buffer pH 9.6, 37°C; or fluorometric (Fluorophos) method</p><h4>Procedure</h4><p>Add milk to buffered substrate, incubate 37°C, develop colour with Gibbs reagent / measure p-nitrophenol yellow against standards. Fluorometric method reports mU/L with low detection limit.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>Colour equivalent to 10 microgram phenol/ml or fluorometric value above the method cut-off (commonly 350 mU/L for cow milk) = positive. Use your validated cut-off.</p><h4>Interpretation</h4><p>Positive phosphatase in pasteurised milk/cream/ice-cream mix = process failure, hold batch and check pasteuriser records/FDV.</p><h4>Common Errors &amp; Safety</h4><p>Reactivated phosphatase in UHT/cream, microbial phosphatase, and flavourings can give false positives. Include raw and boiled controls.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "resazurin_test",
      "title": "Resazurin Test (Dye Reduction)",
      "principle": "Resazurin (blue) is reduced by bacterial metabolism to resorufin (pink) then colourless dihydroresorufin. Rate of colour change grades raw milk quality rapidly.",
      "procedure": "<h4>Media / Incubation</h4><p>Resazurin tablet solution in milk, 37°C water bath, comparator disc</p><h4>Procedure</h4><p>Add 1 ml resazurin solution to 10 ml milk, incubate 37°C protected from light. Read disc number at fixed time (10 min / 1 h method) against comparator with blank tube.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>Disc 6 = excellent, 4-5 = good/fair, 1-2 = poor, 0 = very poor (grading per IS method in use). Record time and disc.</p><h4>Interpretation</h4><p>Used for raw milk reception grading and payment/acceptance decisions along with MBRT/SPC correlation.</p><h4>Common Errors &amp; Safety</h4><p>Light, temperature variation and mastitis milk distort results. Prepare dye solution fresh, protect from sunlight.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "water_micro",
      "title": "Water Microbiology (Membrane Filtration)",
      "principle": "Process water must be potable. Membrane filtration of 100 ml concentrates bacteria on 0.45 micron membrane placed on selective agar; E. coli/coliform must be absent.",
      "procedure": "<h4>Media / Incubation</h4><p>m-Endo / chromogenic coliform agar, 37°C/24 h; TPC on PCA/yeast extract agar 22/37°C</p><h4>Procedure</h4><p>Filter 100 ml water aseptically, place membrane grid-up on agar without air bubbles, incubate. Count typical colonies; confirm E. coli. Sample from points of use, storage tank and RO outlet.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>0 colonies/100 ml = pass. 3 coliform colonies/100 ml = fail - disinfect, flush, resample.</p><h4>Interpretation</h4><p>IS 10500 potable water: E. coli absent in 100 ml. Water is a direct ingredient and final rinse - failures contaminate product.</p><h4>Common Errors &amp; Safety</h4><p>Chlorine carryover gives false negatives - use sodium thiosulphate bottles. Sample after flushing tap, do not touch membrane.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "commercial_sterility",
      "title": "Commercial Sterility Test (UHT / Sterilised Products)",
      "principle": "Commercially sterile product contains no viable organisms capable of growth under normal storage. Incubation of unopened packs reveals surviving spores or post-process leakage.",
      "procedure": "<h4>Media / Incubation</h4><p>Incubate packs 30-37°C/7-14 days and 55°C for thermophiles; then pH, microscopy, plating on PCA/anaerobic media</p><h4>Procedure</h4><p>Select packs across the run, incubate unopened, inspect swelling/leakage. Aseptically open, check odour/pH vs control, plate aerobically and anaerobically, examine stained smear.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>pH drop >0.3 units vs control, swelling, or any growth on plating = non-sterile. No change + no growth = commercially sterile.</p><h4>Interpretation</h4><p>Failure means aseptic/retort process or seal integrity problem - hold entire batch, do not release on retest alone.</p><h4>Common Errors &amp; Safety</h4><p>Opening packs non-aseptically contaminates test. Incubation temperature must match product type (mesophile/thermophile).</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "imvic",
      "title": "IMViC Tests",
      "principle": "Four biochemical tests differentiating faecal E. coli (++--) from environmental coliforms (--++): Indole, Methyl Red, Voges-Proskauer, Citrate utilisation.",
      "procedure": "<h4>Media / Incubation</h4><p>Tryptone water, MR-VP broth, Simmons citrate agar, 37°C/24-48 h</p><h4>Procedure</h4><p>Inoculate pure culture into each medium. Indole: Kovac reagent red ring. MR: methyl red stays red (mixed acid). VP: alpha-naphthol+KOH red (acetoin). Citrate: green to blue with growth.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>E. coli: Indole +, MR +, VP -, Citrate -. Enterobacter/Klebsiella: -, -, +, + (typical patterns).</p><h4>Interpretation</h4><p>Confirms faecal origin of coliforms in water/milk investigations and identifies isolates from selective plates.</p><h4>Common Errors &amp; Safety</h4><p>Mixed cultures ruin patterns - always start from a single pure colony. Read VP within 15-30 min of reagents.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "gram_stain",
      "title": "Gram Staining",
      "principle": "Differential stain based on cell-wall structure: Gram-positive thick peptidoglycan retains crystal violet-iodine (purple); Gram-negative outer membrane loses it on decolourisation and takes safranin (pink).",
      "procedure": "<h4>Media / Incubation</h4><p>Crystal violet, Gram iodine, alcohol/acetone, safranin; microscope oil immersion</p><h4>Procedure</h4><p>Prepare thin smear, heat-fix. Crystal violet 1 min, rinse; iodine 1 min; decolourise alcohol few seconds till runoff clear; safranin 30-60 s; rinse, dry, examine under oil immersion. Note shape, arrangement, spores.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>Purple cocci in chains = streptococci/lactococci; pink rods = coliforms/Pseudomonas; purple rods with spores = Bacillus/Clostridium.</p><h4>Interpretation</h4><p>Guides identification of isolates, starter purity checks and contamination investigations within minutes.</p><h4>Common Errors &amp; Safety</h4><p>Over-decolourisation makes Gram-positive look pink; old cultures stain Gram-variable. Use fresh culture and control slides.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "biochemical_tests",
      "title": "Catalase, Coagulase & Oxidase Tests",
      "principle": "Rapid enzyme tests: catalase splits H2O2 to O2 bubbles; coagulase clots plasma (S. aureus); oxidase detects cytochrome c oxidase (purple) in Pseudomonas and related genera.",
      "procedure": "<h4>Media / Incubation</h4><p>3% H2O2, rabbit plasma, oxidase reagent (TMPD) on filter paper</p><h4>Procedure</h4><p>Catalase: colony + H2O2 drop, instant bubbles = positive (avoid blood agar carryover). Coagulase: culture + plasma at 37°C, clot in 4-24 h = positive. Oxidase: smear colony on reagent paper, purple in 10-30 s = positive.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>Staphylococci catalase+, streptococci catalase-. S. aureus coagulase+. Pseudomonas oxidase+, Enterobacteriaceae oxidase-.</p><h4>Interpretation</h4><p>Key branch points in identification of dairy isolates and confirmation of S. aureus from Baird-Parker plates.</p><h4>Common Errors &amp; Safety</h4><p>Metal loops cause false oxidase; H2O2 on blood agar false catalase. Always run known positive/negative controls.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "spore_count",
      "title": "Aerobic Spore Count",
      "principle": "Bacterial endospores survive pasteurisation and even UHT if highly heat-resistant. Heat shock kills vegetative cells so colonies counted arise from spores.",
      "procedure": "<h4>Media / Incubation</h4><p>Heat shock 80°C/10 min (method-specific), PCA 30-37°C/48-72 h; special media for flat-sour spores in powders</p><h4>Procedure</h4><p>Heat sample in water bath with come-up time controlled, cool rapidly, plate dilutions on PCA (add starch/milk as per method), incubate and count. For milk powder, reconstitute and apply specified heat treatment.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>22 colonies on 10^-2 plate = 2,200 spores/ml. Compare with raw milk and powder specifications.</p><h4>Interpretation</h4><p>High spore load in raw milk causes UHT gelation, flat-sour spoilage and powder defects. Control silage/feed, udder hygiene, plant biofilms.</p><h4>Common Errors &amp; Safety</h4><p>Heat shock conditions change recovery - follow one standard method consistently and record it.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "thermoduric",
      "title": "Thermoduric Count",
      "principle": "Thermoduric bacteria survive laboratory pasteurisation (63°C/30 min) though they do not grow at that temperature. They indicate equipment hygiene and biofilm build-up.",
      "procedure": "<h4>Media / Incubation</h4><p>Lab pasteurisation 63°C/30 min, then PCA 30-32°C/48-72 h</p><h4>Procedure</h4><p>Pasteurise milk sample in sealed tube in water bath, cool, plate on PCA like SPC. Count colonies = thermoduric count. Compare with SPC of same milk.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>Thermoduric 8,000/ml with SPC 50,000/ml = high survivor fraction, suspect plant biofilm / poor CIP.</p><h4>Interpretation</h4><p>Used to audit cleaning of milking machines, pipelines, pasteurisers. Rising trend needs sanitation review.</p><h4>Common Errors &amp; Safety</h4><p>Temperature control of lab pasteurisation is critical; overheating kills thermodurics and underestimates.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "psychrotroph",
      "title": "Psychrotroph Count",
      "principle": "Psychrotrophs grow at refrigeration temperatures (Pseudomonas, Bacillus, Acinetobacter) and produce heat-stable enzymes limiting shelf life of pasteurised/UHT milk.",
      "procedure": "<h4>Media / Incubation</h4><p>PCA 6.5°C/10 days reference; rapid alternative 21°C/25 h (pre-incubation methods as validated)</p><h4>Procedure</h4><p>Plate dilutions on PCA, incubate at 6.5±0.5°C for 10 days, count colonies. Rapid methods incubate raw milk first then plate - use only validated correlation.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>15 colonies on 10^-3 plate = 15,000 psychrotrophs/ml in raw milk - poor keeping quality expected.</p><h4>Interpretation</h4><p>Predicts shelf life and enzyme spoilage risk. Control raw milk cooling time/temperature and storage duration before processing.</p><h4>Common Errors &amp; Safety</h4><p>Long incubation risks plate drying/contamination - seal plates, dedicated incubator. Report method with result.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "cronobacter",
      "title": "Cronobacter sakazakii Detection",
      "principle": "Opportunistic pathogen causing meningitis/necrotising enterocolitis in neonates, associated with powdered infant formula. Survives desiccation in dry plant environments.",
      "procedure": "<h4>Media / Incubation</h4><p>Buffered peptone water pre-enrichment, mLST/vancomycin selective enrichment 44°C, CCI chromogenic agar 41.5°C</p><h4>Procedure</h4><p>Pre-enrich specified quantity (e.g. 10 g units) in BPW, selective enrichment, streak on CCI agar. Blue-green colonies are presumptive; confirm biochemically/PCR. Environmental monitoring of dry areas is essential.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>Report absent/present in the quantity tested per sampling plan. Any positive in infant formula = reject and investigate dry-area hygiene.</p><h4>Interpretation</h4><p>Zero tolerance approach in infant formula standards - verify current FSSAI/Codex criteria and sampling plan.</p><h4>Common Errors &amp; Safety</h4><p>BSL-2 handling. Dry cleaning only in powder areas; water introduction spreads Cronobacter.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "direct_microscopic_count",
      "title": "Direct Microscopic Count (Breed Smear)",
      "principle": "Stained smear of known milk volume over known area; bacteria counted per microscope field and multiplied by microscope factor. Counts live and dead cells within minutes.",
      "procedure": "<h4>Media / Incubation</h4><p>Breed smear slides, methylene blue stain, oil immersion microscope with calibrated field</p><h4>Procedure</h4><p>Spread 0.01 ml milk over 1 cm2, dry, defat, fix, stain. Count bacteria/clumps in representative fields, average, multiply by microscope factor.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>Average 12 clumps/field x microscope factor 500,000 = 6,000,000/ml approx. Calibrate factor for your microscope.</p><h4>Interpretation</h4><p>Rapid raw-milk grading and investigation of high SPC; not valid for pasteurised milk viability or legal counts where culture method is specified.</p><h4>Common Errors &amp; Safety</h4><p>Uneven smear, clumping and stain debris cause error. Count clumps as one unit consistently.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "atp_test",
      "title": "ATP Bioluminescence (Hygiene Monitoring)",
      "principle": "ATP from food residue and microbes reacts with luciferin-luciferase producing light proportional to ATP. Luminometer reports Relative Light Units in seconds.",
      "procedure": "<h4>Media / Incubation</h4><p>ATP swabs (surface/water), luminometer, manufacturer RLU limits</p><h4>Procedure</h4><p>Swab defined area with consistent technique, activate reagent, read RLU immediately. Trend by point; investigate failures by re-cleaning and re-swabbing. Validate RLU limits against plate counts for your plant.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>Example: limit <150 RLU pass for a filler surface on one instrument - limits are device/plant specific, never copy another plant's numbers.</p><h4>Interpretation</h4><p>Real-time sanitation verification before production start; complements, not replaces, microbiological swab counts.</p><h4>Common Errors &amp; Safety</h4><p>Sanitiser residues and product type affect RLU. Same swab technique and area every time.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "petrifilm",
      "title": "Petrifilm Rapid Plate Method",
      "principle": "Ready-to-use dehydrated medium plates with indicator dye and cold-water-soluble gelling agent. Aerobic count and coliform/E. coli types simplify routine dairy QC.",
      "procedure": "<h4>Media / Incubation</h4><p>Petrifilm AC (30-32°C/48 h), CC/EC (37/44°C/24 h) per manufacturer</p><h4>Procedure</h4><p>Pipette 1 ml dilution onto film, roll spreader, let gel, incubate stacked. Count red colonies; coliform colonies show gas bubbles; E. coli blue with gas on EC film.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>86 red colonies on 10^-3 film = 86,000 CFU/ml. Countable range per film type (e.g. 25-250).</p><h4>Interpretation</h4><p>Validated alternative for SPC/coliform in many dairy labs; faster turnaround of lab work, no media preparation.</p><h4>Common Errors &amp; Safety</h4><p>Viscous samples spread poorly; count only within range. Follow manufacturer incubation exactly.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    },
    {
      "id": "pcr_screening",
      "title": "PCR Pathogen Screening",
      "principle": "Polymerase chain reaction amplifies pathogen-specific DNA after enrichment, giving presumptive Salmonella/Listeria/Cronobacter results within a day instead of 3-5 days culture.",
      "procedure": "<h4>Media / Incubation</h4><p>Enrichment broth, DNA extraction, real-time PCR kit with internal amplification control</p><h4>Procedure</h4><p>Enrich sample as per validated kit, extract DNA, run real-time PCR with positive, negative and internal controls. Ct value with valid control = presumptive positive; confirm by culture where regulation requires.</p>",
      "calculation": "<h4>Calculation / Worked Example</h4><p>No Ct / no amplification with valid internal control = negative. Ct 28 with valid controls = presumptive positive, hold batch pending confirmation.</p><h4>Interpretation</h4><p>Rapid batch release decisions for milk powder, cheese, ice cream. Dead-cell DNA can give positive after heat treatment - enrichment step reduces this.</p><h4>Common Errors &amp; Safety</h4><p>PCR inhibitors in milk fat/calcium cause false negatives - internal control must pass. Separate pre/post-PCR areas to prevent amplicon contamination.</p><p><em>Always verify the current FSSAI / IS / ISO method and product criteria before reporting or releasing product.</em></p>"
    }
  ]
};
