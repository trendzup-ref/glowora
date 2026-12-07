/**
 * GLOWORA MASTER DATA ARCHITECTURE
 * Brand: Glowora — "A Softer Way to Glow."
 * Milestone 1 UI/UX Data Models (Screens A through T)
 */

const GLOWORA_DATA = {
  // Brand Metadata
  brand: {
    name: "Glowora",
    tagline: "A Softer Way to Glow.",
    philosophy: "Where Soft Pastel Aesthetics Meet Clinical Dermatological Intelligence."
  },

  // 6 Skincare Categories
  categories: [
    { id: "cat-1", name: "Cleanse & Melt", icon: "🫧", desc: "Sensorial pH 5.5 oil-to-milk emulsions & botanical balms.", count: 4 },
    { id: "cat-2", name: "Tone & Exfoliate", icon: "✨", desc: "Micro-dosed phytic, lactic & salicylic acid resurfacing tonics.", count: 3 },
    { id: "cat-3", name: "Cellular Serums", icon: "💧", desc: "Hexa-molecular hyaluron & bioactive pro-collagen peptides.", count: 6 },
    { id: "cat-4", name: "Barrier Crèmes", icon: "☁️", desc: "Biomimetic 5-ceramide soufflés & extremolyte barrier shields.", count: 5 },
    { id: "cat-5", name: "Solar Veil SPF", icon: "☀️", desc: "Invisible sheer mineral zinc photoprotection PA++++.", count: 3 },
    { id: "cat-6", name: "Nocturnal Masks", icon: "🌙", desc: "Bifida ferment microbiome recovery & lipid sleeping salves.", count: 4 }
  ],

  // Curated Collections
  collections: [
    { id: "col-1", title: "The Barrier Recovery Edit", desc: "Calibrated for compromised, stinging, or over-exfoliated skin.", badge: "Restorative" },
    { id: "col-2", title: "The Glass Radiance Edit", desc: "Phytic acid, niacinamide & stabilized vitamin C for radiant reflection.", badge: "Luminosity" },
    { id: "col-3", title: "The Circadian Night Renewal Edit", desc: "0.5% liposomal retinoids, resveratrol & biomimetic lipids.", badge: "Nocturnal" },
    { id: "col-4", title: "The Ultra-Sensitive Sanctuary", desc: "100% fragrance-free, essential oil-free hypoallergenic care.", badge: "Pure & Gentle" }
  ],

  // Products Catalog (Core Formulations)
  products: [
    {
      id: "prod-1",
      name: "Celestial Dew Peptide Cleanser",
      category: "Cleanse & Melt",
      subtitle: "pH-Balancing Sensorial Oil-to-Milk Emulsion",
      price: 38,
      rating: 4.9,
      reviewsCount: 382,
      skinMatch: 99,
      skinTypes: ["Dry", "Combination", "Sensitive", "Balanced"],
      concerns: ["Dehydration", "Redness", "Barrier Impairment"],
      actives: ["3% Tri-Peptide Complex", "Camellia Seed Oil", "Squalane"],
      texture: "Velvety oil that transforms into a micro-milky foam upon water contact",
      routineStep: "cleanse",
      routineTime: "Morning & Evening",
      clinical: {
        stat1: "99% agreed it leaves skin deeply conditioned, never tight",
        stat2: "96% noticed smoother barrier texture in 7 days",
        stat3: "Zero lipid depletion verified in clinical corneometry"
      },
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
      textureImage: "https://images.unsplash.com/photo-1608248597359-5776d54cf882?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "prod-2",
      name: "Luminous Barrier Resurfacing Essence",
      category: "Tone & Exfoliate",
      subtitle: "Micro-Dosed Multi-Acid Clarifier & Phytic Radiance Tonic",
      price: 54,
      rating: 4.8,
      reviewsCount: 294,
      skinMatch: 96,
      skinTypes: ["Combination", "Oily", "Dull", "Balanced"],
      concerns: ["Dullness", "Texture Irregularity", "Enlarged Pores"],
      actives: ["5% Lactic Acid (AHA)", "0.5% Salicylic Acid (BHA)", "White Tea Extract"],
      texture: "Weightless aqueous essence that absorbs instantly with a cooling sensation",
      routineStep: "tone",
      routineTime: "Evening Ritual (3x Weekly)",
      clinical: {
        stat1: "94% observed luminous glass-skin reflection in 14 days",
        stat2: "89% reduction in pore congestion and stubborn dullness",
        stat3: "Microbiome-safe certified formula"
      },
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
      textureImage: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "prod-3",
      name: "Phyto-Plump Multi-Weight Hyaluron",
      category: "Cellular Serums",
      subtitle: "Hexa-Molecular Dermal Quencher with Tremella Snow Mushroom",
      price: 68,
      rating: 5.0,
      reviewsCount: 521,
      skinMatch: 98,
      skinTypes: ["All Skin Types", "Dry", "Dehydrated", "Sensitive"],
      concerns: ["Dehydration", "Fine Lines", "Loss of Plumpness"],
      actives: ["6 Molecular Weights of Sodium Hyaluronate", "Tremella Fuciformis", "Panthenol (B5)"],
      texture: "Dew-drop bouncy nectar that leaves zero sticky residue",
      routineStep: "treat",
      routineTime: "Morning & Evening",
      clinical: {
        stat1: "+182% instant dermal moisture surge measured at 15 minutes",
        stat2: "97% reported continuous 24-hour hydration lock",
        stat3: "Clinically proven to plump fine dehydration lines by 31%"
      },
      image: "https://images.unsplash.com/photo-1608248597359-5776d54cf882?auto=format&fit=crop&w=800&q=80",
      textureImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "prod-4",
      name: "0.5% Encapsulated Retinol Youth Elixir",
      category: "Cellular Serums",
      subtitle: "Time-Released Liposomal Retinoid with Resveratrol & Bakuchiol",
      price: 76,
      rating: 4.9,
      reviewsCount: 418,
      skinMatch: 92,
      skinTypes: ["Mature", "Combination", "Acne-Prone", "Sun Damaged"],
      concerns: ["Fine Lines", "Hyperpigmentation", "Loss of Elasticity"],
      actives: ["0.5% Pure Liposomal Retinol", "1% Bakuchiol Booster", "Fermented Resveratrol"],
      texture: "Cashmere golden emulsion that melts into the lipid layer",
      routineStep: "treat",
      routineTime: "Evening Ritual Only",
      clinical: {
        stat1: "91% showed measurable reduction in wrinkle depth at 8 weeks",
        stat2: "Zero redness or peeling reported by 94% of sensitive skin panelists",
        stat3: "Accelerates cellular turnover by 2.4x vs baseline"
      },
      image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=800&q=80",
      textureImage: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "prod-5",
      name: "Ceramide NP Lipid Restorative Cloud Crème",
      category: "Barrier Crèmes",
      subtitle: "Biomimetic 5-Ceramide Barrier Shield with Ectoin & Centella",
      price: 62,
      rating: 5.0,
      reviewsCount: 680,
      skinMatch: 99,
      skinTypes: ["Dry", "Combination", "Compromised Barrier", "Sensitive"],
      concerns: ["Barrier Impairment", "Redness", "Flakiness"],
      actives: ["Ceramides (EOP, NP, AP, AS, NS)", "2% Ectoin Extremolyte", "Centella Asiatica"],
      texture: "Whipped cloud soufflé that seals moisture with a velvety semi-matte finish",
      routineStep: "moisturize",
      routineTime: "Morning & Evening",
      clinical: {
        stat1: "Repairs damaged stratum corneum barrier within 72 hours",
        stat2: "99% reported immediate soothing of burning or stinging sensations",
        stat3: "Decreases Transepidermal Water Loss (TEWL) by 48%"
      },
      image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
      textureImage: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "prod-6",
      name: "Solar Veil Invisible Mineral Drops SPF 50+",
      category: "Solar Veil SPF",
      subtitle: "Ultra-Sheer Zinc Oxide Fluid with Ectoin & Blue Light Defense",
      price: 46,
      rating: 4.9,
      reviewsCount: 890,
      skinMatch: 100,
      skinTypes: ["All Skin Types", "Sensitive", "Acne-Prone", "Post-Procedure"],
      concerns: ["UV Damage", "Photo-Aging", "Dark Spots"],
      actives: ["12% Non-Nano Zinc Oxide", "Astaxanthin Antioxidant", "Bisabolol"],
      texture: "Water-thin fluid that disappears completely with zero white cast",
      routineStep: "protect",
      routineTime: "Morning Ritual (Daily)",
      clinical: {
        stat1: "Broad-spectrum UVA/UVB PA++++ certified photoprotection",
        stat2: "100% invisible on all 6 Fitzpatrick skin types",
        stat3: "Protects against 94% of HEV Blue Light emissions"
      },
      image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80",
      textureImage: "https://images.unsplash.com/photo-1608248597359-5776d54cf882?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "prod-7",
      name: "15% Vitamin C L-Ascorbic Glow Concentrate",
      category: "Cellular Serums",
      subtitle: "Waterless Stabilized Ascorbic Acid with Ferulic & Ergothioneine",
      price: 72,
      rating: 4.8,
      reviewsCount: 310,
      skinMatch: 95,
      skinTypes: ["Dull", "Normal", "Combination", "Photo-Aged"],
      concerns: ["Dark Spots", "Oxidative Stress", "Uneven Complexion"],
      actives: ["15% Pure L-Ascorbic Acid", "1% Ferulic Acid", "Ergothioneine"],
      texture: "Silky dry oil-serum hybrid that imparts an instantaneous golden hour radiance",
      routineStep: "treat",
      routineTime: "Morning Ritual",
      clinical: {
        stat1: "Fades stubborn hyperpigmentation spots by 38% in 4 weeks",
        stat2: "Neutralizes 98% of urban free radical damage",
        stat3: "Amber glass nitrogen packaging prevents oxidation for 12 months"
      },
      image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80",
      textureImage: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "prod-8",
      name: "Overnight Biome Barrier Melt Balm",
      category: "Nocturnal Masks",
      subtitle: "Nutrient-Dense Microbiome Ferment Recovery Sleeping Salve",
      price: 58,
      rating: 4.9,
      reviewsCount: 450,
      skinMatch: 94,
      skinTypes: ["Dry", "Very Dry", "Flaky", "Sensitized"],
      concerns: ["Barrier Impairment", "Winter Dryness", "Post-Peel"],
      actives: ["Bifida Ferment Lysate", "Oat Beta-Glucan", "Jojoba Esters"],
      texture: "Melting sorbet that wraps skin in a breathable protective cocoon",
      routineStep: "protect",
      routineTime: "Evening Ritual (Slugging & Seal)",
      clinical: {
        stat1: "Reinforces microbiome biodiversity after single overnight use",
        stat2: "100% of testers woke with supple, bouncy, rested skin",
        stat3: "Non-comedogenic tested"
      },
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
      textureImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80"
    }
  ],

  // Diagnostic Quiz Questions
  quizQuestions: [
    {
      id: 1,
      title: "How does your skin feel 3 hours after cleansing without moisturizer?",
      subtitle: "This establishes your dermal sebum production and basal moisture retention.",
      options: [
        { label: "Tight, Parched & Flaky", desc: "Craves immediate moisture; lacks essential lipids.", type: "Dry", icon: "💧" },
        { label: "Shiny T-Zone, Calm Cheeks", desc: "Forehead and nose shine, cheeks feel normal or taut.", type: "Combination", icon: "✨" },
        { label: "Slick & Congested All Over", desc: "Persistent oil across the face; visible pores.", type: "Oily", icon: "🌿" },
        { label: "Comfortable & Balanced", desc: "Neither oily nor dry; feels resilient and elastic.", type: "Balanced", icon: "🌸" },
        { label: "Prone to Stinging & Redness", desc: "Reacts easily to water temperature, weather, or products.", type: "Sensitive", icon: "🛡️" }
      ]
    },
    {
      id: 2,
      title: "What are your primary skin goals and targets?",
      subtitle: "Select your highest priority concerns so we can calibrate active concentrations.",
      options: [
        { label: "Deep Barrier Hydration & Plumpness", desc: "Quench cellular thirst and erase dehydration lines.", key: "Dehydration", icon: "🌊" },
        { label: "Glass-Skin Radiance & Faded Dark Spots", desc: "Target hyperpigmentation, melasma, and dullness.", key: "Hyperpigmentation", icon: "☀️" },
        { label: "Clear Congestion & Smooth Texture", desc: "Purge blackheads, hormonal breakouts, and refine pores.", key: "Blemishes", icon: "🍃" },
        { label: "Firmness, Elasticity & Fine Line Smoothing", desc: "Boost pro-collagen synthesis and dermal density.", key: "Anti-Aging", icon: "⏳" },
        { label: "Calm Redness & Barrier Rehabilitation", desc: "Soothe flare-ups, rosacea symptoms, and burning.", key: "Redness", icon: "🕊️" }
      ]
    },
    {
      id: 3,
      title: "Do you have specific ingredient sensitivities or vigilance rules?",
      subtitle: "Glowora strictly filters out formulas that do not respect your formulation rules.",
      options: [
        { label: "100% Fragrance & Essential Oil Free", desc: "Zero synthetic parfum or natural aromatic oils.", rule: "Fragrance-Free", icon: "🌱" },
        { label: "Silicone & Polymer Free", desc: "Clean breathable feel with no occlusive dimethicones.", rule: "Silicone-Free", icon: "🍃" },
        { label: "Pregnancy & Nursing Safe", desc: "Strictly excludes high-potency retinoids and salicylic acid.", rule: "Pregnancy-Safe", icon: "🤍" },
        { label: "High-Tolerance to Potent Actives", desc: "Accustomed to retinoids and chemical peel acids.", rule: "High-Tolerance", icon: "⚡" }
      ]
    },
    {
      id: 4,
      title: "What is your primary living environment and climate?",
      subtitle: "Environmental humidity and UV index govern transepidermal moisture loss rates.",
      options: [
        { label: "Dry, Arid or Cold Alpine", desc: "Accelerates moisture evaporation; requires lipid barrier sealing.", climate: "Dry", icon: "❄️" },
        { label: "Humid Tropical or Maritime", desc: "High perspiration; requires feather-light non-comedogenic textures.", climate: "Humid", icon: "🌴" },
        { label: "High-Density Urban City", desc: "Exposed to smog, PM2.5 particulates, and heavy blue light.", climate: "Urban", icon: "🏙️" },
        { label: "Intense Year-Round Sunshine", desc: "Demands maximum daily photoprotection and cellular antioxidants.", climate: "Sunny", icon: "☀️" }
      ]
    },
    {
      id: 5,
      title: "Which sensorial product texture brings you the most pleasure?",
      subtitle: "Adherence is born from delight. Choose what you look forward to touching.",
      options: [
        { label: "Weightless Water-Gel Droplets", desc: "Instantly vanishing, cooling, weightless freshness.", texture: "Gel", icon: "💧" },
        { label: "Silken Milky Emulsion", desc: "Velvety, fluid, and gentle; absorbs with a dewy glow.", texture: "Emulsion", icon: "🥛" },
        { label: "Cashmere Whipped Cloud Crème", desc: "Rich, pillowy, deeply nourishing, and comforting.", texture: "Cream", icon: "☁️" },
        { label: "Nutritive Golden Botanical Elixir", desc: "Indulgent lipophilic lipid drops with a luminous glaze.", texture: "Oil", icon: "✨" }
      ]
    }
  ],

  // Active Ingredients & Compatibility Rules
  ingredients: [
    { id: "retinol", name: "Retinol / Retinoids (0.5% Encapsulated)", category: "Cellular Renewal" },
    { id: "glycolic", name: "Glycolic Acid (AHA 7%)", category: "Chemical Exfoliation" },
    { id: "salicylic", name: "Salicylic Acid (BHA 2%)", category: "Pore Clearing" },
    { id: "vitaminc", name: "L-Ascorbic Acid (Vitamin C 15%)", category: "Antioxidant & Radiance" },
    { id: "niacinamide", name: "Niacinamide (Vitamin B3 5%)", category: "Barrier & Sebum Regulation" },
    { id: "peptides", name: "Multi-Peptide Complex", category: "Pro-Collagen Architecture" },
    { id: "hyaluronic", name: "Hyaluronic Acid (Multi-Molecular)", category: "Deep Hydration" },
    { id: "ceramides", name: "Ceramides Complex (1, 3, 6-II)", category: "Barrier Lipid Shield" },
    { id: "azelaic", name: "Azelaic Acid (10%)", category: "Redness & Tone Clarifier" }
  ],

  compatibilityRules: {
    "retinol+glycolic": {
      status: "conflict",
      title: "Layering Collision: High Irritation & Barrier Vulnerability",
      score: 25,
      mechanism: "Both Retinol and Glycolic Acid significantly accelerate cellular turnover through distinct pathways. Direct concurrent application causes epidermal barrier thinning, erythema (redness), flaking, and sensitization.",
      instruction: "Do NOT apply in the same ritual. Separate chronobiologically: apply Glycolic Acid on Monday/Thursday evenings, and Retinol on Tuesday/Friday/Sunday evenings. Reserve Wednesday for pure barrier rest.",
      synergyProduct: "prod-5"
    },
    "retinol+salicylic": {
      status: "conflict",
      title: "Layering Collision: Extreme Over-Exfoliation Risk",
      score: 30,
      mechanism: "Lipophilic BHA penetrates deep into follicular pores while Retinoid triggers retinization. Layering simultaneously severely depletes intercellular cement and disrupts the acid mantle.",
      instruction: "Use Salicylic Acid in the morning (if tolerated) or on alternate nights. Always follow Retinol evenings with rich Ceramide lipid replenishment.",
      synergyProduct: "prod-5"
    },
    "retinol+vitaminc": {
      status: "caution",
      title: "Chronobiological Separation Required: pH Conflict",
      score: 65,
      mechanism: "Pure L-Ascorbic Acid thrives at a low acidic pH (under 3.5), whereas Retinol requires a neutral pH (5.5 - 6.0) to convert efficiently into Retinoic Acid. Applying together reduces efficacy and sparks irritation.",
      instruction: "Gold Standard Protocol: Apply Vitamin C exclusively in the Morning to shield against UV free-radicals. Apply Retinol exclusively in the Evening for nocturnal cellular DNA repair.",
      synergyProduct: "prod-6"
    },
    "retinol+peptides": {
      status: "synergy",
      title: "Perfect Pro-Collagen Power Couple",
      score: 98,
      mechanism: "Peptides act as cellular messengers signaling fibroblasts to manufacture new collagen, while Retinol stimulates epidermal turnover. Together they deliver extraordinary firming without competing for receptor sites.",
      instruction: "Apply Peptides first to clean skin, wait 2 minutes, then layer Retinol. Finish with a restorative barrier moisturizer.",
      synergyProduct: "prod-1"
    },
    "retinol+ceramides": {
      status: "synergy",
      title: "Supreme Barrier Buffer & Tolerability Anchor",
      score: 100,
      mechanism: "Ceramides, cholesterol, and free fatty acids instantly fortify the lipid envelope, neutralizing retinoid dermatitis and preventing transepidermal moisture loss.",
      instruction: "The 'Dermatologist Sandwich Technique': Apply a thin layer of Ceramide Crème, apply Retinol, then cap with another layer of Ceramide Crème to lock in hydration.",
      synergyProduct: "prod-5"
    },
    "vitaminc+niacinamide": {
      status: "synergy",
      title: "Luminosity & Pore Refining Harmony",
      score: 96,
      mechanism: "Modern formulations of Niacinamide and stabilized Vitamin C do not produce nicotinic acid flushing. In tandem, Vitamin C inhibits tyrosinase while Niacinamide halts melanosome transfer, creating an unbeatable brightening duo.",
      instruction: "Apply Vitamin C first, allow 60 seconds to absorb, then layer Niacinamide. Follow with broad-spectrum SPF 50.",
      synergyProduct: "prod-6"
    },
    "glycolic+hyaluronic": {
      status: "synergy",
      title: "Hydrating Exfoliation Balance",
      score: 99,
      mechanism: "Glycolic Acid dissolves dead surface cells, opening pathways for multi-weight Hyaluronic Acid to draw moisture deep into freshly unblocked layers.",
      instruction: "Apply Glycolic Tonic on dry skin, followed immediately by Hyaluronic Acid on damp skin.",
      synergyProduct: "prod-3"
    },
    "salicylic+niacinamide": {
      status: "synergy",
      title: "The Ultimate Congestion & Sebum Calmer",
      score: 97,
      mechanism: "Salicylic Acid purges oxidized sebum from the interior pore lining while Niacinamide regulates future oil production and calms acne-induced inflammation.",
      instruction: "Ideal for combination and blemish-prone zones. Can be used in both morning and evening rituals safely.",
      synergyProduct: "prod-2"
    },
    "hyaluronic+ceramides": {
      status: "synergy",
      title: "The Dermal Hydration & Lipid Trap",
      score: 100,
      mechanism: "Hyaluronic Acid acts as a humectant holding up to 1000x its weight in water, while Ceramides act as physiological occlusives preventing that water from evaporating.",
      instruction: "Apply Hyaluronic Serum on damp skin, then seal immediately with Ceramide Cloud Crème.",
      synergyProduct: "prod-5"
    }
  }
};
