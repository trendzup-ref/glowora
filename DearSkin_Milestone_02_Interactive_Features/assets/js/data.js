/**
 * Dear Skin MULTI-BRAND BEAUTY MARKETPLACE DATA ARCHITECTURE
 * Authentic Multi-Brand Skincare Formulations & Domain Architecture
 */

const GLOWORA_DATA = {
  marketplace: {
    name: "Dear Skin",
    tagline: "Your Skin Deserves a Little More Love.",
    subtagline: "A Curated Multi-Brand Skincare & Beauty Marketplace",
    promoText: "Complimentary Deluxe K-Beauty Minis on orders over $45 • Free Carbon-Neutral Shipping • 100% Guaranteed Authentic Brands"
  },

  // Collections (Milestone 2 Requirement 4)
  collections: [
    {
      id: "korean-skincare",
      name: "Korean Skincare",
      tagline: "Seoul Glass Skin Rituals",
      desc: "Innovative Hanbang botanicals, filtered snail mucin, and fermented grain complexes directly from Seoul.",
      bannerImg: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80",
      accent: "#F3DDE0"
    },
    {
      id: "acne-care",
      name: "Acne Care & Clarity",
      tagline: "Pore Decongesting Solutions",
      desc: "Targeted salicylic acid, niacinamide, and calming centella to eliminate breakouts without stripping moisture.",
      bannerImg: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=80",
      accent: "#E2ECE9"
    },
    {
      id: "hydration-essentials",
      name: "Hydration Collection",
      tagline: "Give Your Skin a Drink.",
      desc: "Deep hydration starts with the right care.",
      bannerImg: "assets/images/promotions/promo-hydration-collection.jpg",
      accent: "#E4F2F8"
    },
    {
      id: "summer-skincare",
      name: "Summer Skincare & Sun Shield",
      tagline: "Weightless Broad-Spectrum Defense",
      desc: "Ultra-sheer chemical and mineral SPF filters, cooling antioxidant water gels, and restorative post-sun mists.",
      bannerImg: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1200&q=80",
      accent: "#FFF9F2"
    },
    {
      id: "sensitive-skin-care",
      name: "Sensitive Skin Care",
      tagline: "Hypoallergenic Barrier Calming",
      desc: "Dermatologist-tested formulas free of artificial fragrances and essential oils to restore compromised acid mantles.",
      bannerImg: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1200&q=80",
      accent: "#EDE2D6"
    },
    {
      id: "daily-skincare-essentials",
      name: "Daily Skincare Essentials",
      tagline: "Core Morning & Night Regimen",
      desc: "The fundamental five: gentle cleansers, balancing toners, targeted serums, nourishing moisturizers, and protective sunscreens.",
      bannerImg: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=1200&q=80",
      accent: "#FAF4EE"
    },
    {
      id: "bridal-glow",
      name: "Bridal Glow Collection",
      tagline: "Radiant Skin for Your Special Day",
      desc: "Curated formulations engineered to achieve deep cellular hydration, crystal-like clarity, and a luminous bridal glow.",
      bannerImg: "assets/images/promotions/promo-bridal-glow.jpg",
      accent: "#F3DDE0"
    },
    {
      id: "skincare-starter-kit",
      name: "Your Everyday Glow Kit",
      tagline: "Cleanse. Treat. Hydrate. Glow.",
      desc: "Curated daily essentials to cleanse, treat, hydrate, and unlock your natural everyday glow.",
      bannerImg: "assets/images/promotions/promo-everyday-glow.jpg",
      accent: "#F3DDE0"
    },
    {
      id: "premium-offers",
      name: "Premium Skincare Offers",
      tagline: "Glow More, Spend Less – Up to 40% OFF",
      desc: "Exclusive savings on top-tier medical-grade and luxury botanical skincare formulated with high-potency actives.",
      bannerImg: "assets/images/promotions/promo-glow-more.jpg",
      accent: "#652837"
    }
  ],

  // Featured Marketplace Brands
  brands: [
    {
      id: "brand-cosrx",
      name: "COSRX",
      origin: "Seoul, South Korea",
      tagline: "Expecting Tomorrow",
      desc: "Clinical K-beauty formulations engineered with snail secretion filtrate, centella, and gentle chemical exfoliants.",
      logo: "assets/images/new-arrivals/cosrx-clouds.jpg",
      heroImg: "assets/images/brand-banners/cosrx.jpg",
      bannerImg: "assets/images/brand-banners/cosrx.jpg",
      bannerStyle: "model-products",
      bannerBg: "#EFEFEF",
      productCount: 24,
      bestseller: "Advanced Snail 96 Mucin Power Essence",
      rating: 4.9,
      certifications: ["Cruelty-Free", "Hypoallergenic", "Paraben-Free"]
    },
    {
      id: "brand-boj",
      name: "Beauty of Joseon",
      origin: "Seoul, South Korea",
      tagline: "Traditional Hanbang Secrets Reimagined",
      desc: "Herbal medicine formulations utilizing fermented rice bran, ginseng root, and propolis for radiant dermal health.",
      logo: "assets/images/products/skin/boj-relief-sun.jpg",
      heroImg: "assets/images/products/skin/boj-relief-sun.jpg",
      productCount: 18,
      bestseller: "Relief Sun: Rice + Probiotics SPF 50+",
      rating: 4.95,
      certifications: ["EWG Green", "Cruelty-Free", "Clean Beauty"]
    },
    {
      id: "brand-laneige",
      name: "Laneige",
      origin: "Seoul, South Korea",
      tagline: "Born to Glow with Water Science",
      desc: "Pioneering water science technology with blue hyaluronic acid and ultra-nourishing berry lip sleeping treatments.",
      logo: "assets/images/new-arrivals/laneige-floral.jpg",
      heroImg: "assets/images/new-arrivals/laneige-floral.jpg",
      productCount: 32,
      bestseller: "Lip Sleeping Mask Berry & Water Bank Cream",
      rating: 4.88,
      certifications: ["Dermatologist-Tested", "Moisture-Clinically-Proven"]
    },
    {
      id: "brand-paula",
      name: "Paula's Choice",
      origin: "Seattle, USA",
      tagline: "Smart, Safe Clinical Beauty",
      desc: "Science-backed dermatologist formulations with uncompromised percentages of BHA, AHA, and clinical niacinamide.",
      logo: "assets/images/products/skin/paula-choice-bha.jpg",
      heroImg: "assets/images/products/skin/paula-choice-bha.jpg",
      productCount: 28,
      bestseller: "Skin Perfecting 2% BHA Liquid Exfoliant",
      rating: 4.92,
      certifications: ["Leaping Bunny", "Fragrance-Free", "Non-Irritating"]
    },
    {
      id: "brand-ordinary",
      name: "The Ordinary",
      origin: "Toronto, Canada",
      tagline: "Clinical Formulations with Integrity",
      desc: "Functional beauty targeting specific dermal concerns with transparent single-molecule active ingredients.",
      logo: "assets/images/new-arrivals/ordinary-podium.jpg",
      heroImg: "assets/images/brand-banners/the-ordinary.jpg",
      bannerImg: "assets/images/brand-banners/the-ordinary.jpg",
      bannerStyle: "product-only",
      bannerBg: "#EFEFF1",
      productCount: 45,
      bestseller: "Niacinamide 10% + Zinc 1% Dermal Clarifier",
      rating: 4.85,
      certifications: ["Vegan", "Cruelty-Free", "Sulfate-Free"]
    },
    {
      id: "brand-cerave",
      name: "CeraVe",
      origin: "New York, USA",
      tagline: "Developed with Dermatologists",
      desc: "Formulated with 3 essential biomimetic ceramides (1, 3, 6-II) and MVE technology for 24-hour hydration.",
      logo: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=300&q=80",
      heroImg: "assets/images/brand-banners/cerave.jpg",
      bannerImg: "assets/images/brand-banners/cerave.jpg",
      bannerStyle: "product-only",
      bannerBg: "#FFFFFF",
      productCount: 26,
      bestseller: "Hydrating Facial Cleanser",
      rating: 4.91,
      certifications: ["National Eczema Association", "Fragrance-Free", "Non-Comedogenic"]
    },
    {
      id: "brand-minimalist",
      name: "Minimalist",
      origin: "Jaipur, India",
      tagline: "Hide Nothing — Active Formulation Transparency",
      desc: "High-efficacy clinical actives sourced from reputable global labs, formulated with pure science and zero fluff.",
      logo: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=300&q=80",
      heroImg: "assets/images/brand-banners/minimalist.jpg",
      bannerImg: "assets/images/brand-banners/minimalist.jpg",
      bannerStyle: "model-products",
      bannerBg: "#FCF8FA",
      productCount: 30,
      bestseller: "10% Niacinamide Serum with Zinc",
      rating: 4.87,
      certifications: ["Clean Beauty", "Cruelty-Free", "Fragrance-Free"]
    },
    {
      id: "brand-cetaphil",
      name: "Cetaphil",
      origin: "Texas, USA",
      tagline: "Defending Against 5 Signs of Skin Sensitivity",
      desc: "Clinically proven to fortify the skin barrier, defending against dryness, irritation, roughness, tightness, and weakened moisture mantles.",
      logo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
      heroImg: "assets/images/brand-banners/cetaphil.jpg",
      bannerImg: "assets/images/brand-banners/cetaphil.jpg",
      bannerStyle: "model-products",
      bannerBg: "#D7E4EC",
      productCount: 22,
      bestseller: "Gentle Skin Cleanser Hydrating Formula",
      rating: 4.86,
      certifications: ["Dermatologist Recommended", "Hypoallergenic", "Paraben-Free"]
    },
    {
      id: "brand-drjart",
      name: "Dr. Jart+",
      origin: "Seoul, South Korea",
      tagline: "Powered by Science, Inspired by Art",
      desc: "Innovative dermatological treatments featuring 5-Ceramide complexes and tiger grass (Cicapair) for redness relief.",
      logo: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=300&q=80",
      heroImg: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=80",
      productCount: 20,
      bestseller: "Ceramidin Skin Barrier Moisturizing Cream",
      rating: 4.91,
      certifications: ["Clinical Grade", "Dermatologist Tested"]
    },
    {
      id: "brand-klairs",
      name: "Dear, Klairs",
      origin: "Seoul, South Korea",
      tagline: "Simple, but Enough",
      desc: "Gentle vegan skincare tailored for sensitive and sensitized skin barriers. Fragrance-free and cruelty-free.",
      logo: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=300&q=80",
      heroImg: "https://images.unsplash.com/photo-1608248597359-5776d54cf882?auto=format&fit=crop&w=1000&q=80",
      productCount: 16,
      bestseller: "Supple Preparation Unscented Facial Toner",
      rating: 4.9,
      certifications: ["Vegan", "Cruelty-Free", "Fragrance-Free"]
    },
    {
      id: "brand-vilvah",
      name: "Vilvah Store",
      origin: "Coimbatore, India",
      tagline: "Fresh from Nature's Farm",
      desc: "Farm-to-face sustainable formulations using fresh goat milk, cold-pressed plant squalane, and nourishing herbal extracts.",
      logo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
      heroImg: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=80",
      productCount: 22,
      bestseller: "Milk Drops Barrier Restorative Serum",
      rating: 4.85,
      certifications: ["Eco-Certified", "Cruelty-Free", "Chemical-Free"]
    },
    {
      id: "brand-caudalie",
      name: "Caudalie",
      origin: "Bordeaux, France",
      tagline: "Natural, Effective & Clean Beauty from the Vine",
      desc: "French vinotherapy harnessing grape seed polyphenols, viniferine, and organic grape water to illuminate skin.",
      logo: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=300&q=80",
      heroImg: "assets/images/campaign/skincare-campaign-banner.jpg",
      productCount: 24,
      bestseller: "Vinoperfect Radiance Dark Spot Serum",
      rating: 4.93,
      certifications: ["1% for the Planet", "Clean Beauty", "Vegan"]
    },
    {
      id: "brand-sephora",
      name: "Sephora",
      origin: "Paris, France",
      tagline: "The Beauty Authority",
      desc: "Iconic prestige beauty, vibrant cosmetics, and exclusive formulations redefining global luxury beauty.",
      logo: "assets/images/luxury-brands/luxury-brands-showcase.jpg",
      heroImg: "assets/images/luxury-brands/luxury-brands-showcase.jpg",
      productCount: 42,
      bestseller: "Cream Lip Stain & Radiant Makeup Set",
      rating: 4.94,
      certifications: ["Clean at Sephora", "Prestige Beauty", "Cruelty-Free"]
    },
    {
      id: "brand-loreal",
      name: "L'Oréal Paris",
      origin: "Paris, France",
      tagline: "Because You're Worth It",
      desc: "French cosmetic elegance delivering scientific efficacy and Parisian luxury for skin and hair.",
      logo: "assets/images/luxury-brands/luxury-brands-showcase.jpg",
      heroImg: "assets/images/luxury-brands/luxury-brands-showcase.jpg",
      productCount: 38,
      bestseller: "Revitalift Crystal Micro-Essence",
      rating: 4.88,
      certifications: ["Dermatologist Tested", "Parisian Formula"]
    },
    {
      id: "brand-estee-lauder",
      name: "Estée Lauder",
      origin: "New York, USA",
      tagline: "Night Science & High-Performance Skincare",
      desc: "Pioneering cellular repair and luminous anti-aging hydration powered by patented Chronolux technology.",
      logo: "assets/images/luxury-brands/luxury-brands-showcase.jpg",
      heroImg: "assets/images/luxury-brands/luxury-brands-showcase.jpg",
      productCount: 28,
      bestseller: "Advanced Night Repair Synchronized Multi-Recovery Complex",
      rating: 4.97,
      certifications: ["Prestige Beauty", "Patented Chronolux", "Ophthalmologist Tested"]
    },
    {
      id: "brand-dior",
      name: "Dior",
      origin: "Paris, France",
      tagline: "Couture Beauty & Floral Science",
      desc: "Haute couture elegance with iconic lip care, floral micro-nutritive serums, and luxurious French artistry.",
      logo: "assets/images/luxury-brands/luxury-brands-showcase.jpg",
      heroImg: "assets/images/luxury-brands/luxury-brands-showcase.jpg",
      productCount: 30,
      bestseller: "Rouge Dior Couture Colour Lipstick",
      rating: 4.96,
      certifications: ["Haute Couture", "French Luxury", "Prestige Grade"]
    },
    {
      id: "brand-ysl",
      name: "Yves Saint Laurent",
      origin: "Paris, France",
      tagline: "Live Without Compromise",
      desc: "Bold Parisian attitude featuring decadent perfumes, luminous complexion elixirs, and statement lips.",
      logo: "assets/images/luxury-brands/luxury-brands-showcase.jpg",
      heroImg: "assets/images/luxury-brands/luxury-brands-showcase.jpg",
      productCount: 26,
      bestseller: "Libre Eau De Parfum & Touche Éclat",
      rating: 4.95,
      certifications: ["Luxury Perfumery", "Haute Parfumerie"]
    },
    {
      id: "brand-chanel",
      name: "Chanel",
      origin: "Paris, France",
      tagline: "Timeless Elegance & Pure Radiance",
      desc: "Legendary luxury perfumes and camellia-infused skincare embodying timeless French sophistication.",
      logo: "assets/images/luxury-brands/luxury-brands-showcase.jpg",
      heroImg: "assets/images/luxury-brands/luxury-brands-showcase.jpg",
      productCount: 25,
      bestseller: "Coco Mademoiselle Eau De Parfum",
      rating: 4.98,
      certifications: ["Legendary Luxury", "French Craftsmanship"]
    },
    {
      id: "brand-ponds",
      name: "Pond's",
      origin: "New York, USA",
      tagline: "Timeless Radiance & Deep Hydration",
      desc: "Decades of skin radiance science formulated with brightening pro-vitamins and nourishing cold creams.",
      logo: "assets/images/luxury-brands/luxury-brands-showcase.jpg",
      heroImg: "assets/images/luxury-brands/luxury-brands-showcase.jpg",
      productCount: 20,
      bestseller: "Super Light Gel Moisturiser & Bright Beauty Cream",
      rating: 4.87,
      certifications: ["Dermatologist Approved", "Vitamin B3+ Complex"]
    },
    {
      id: "brand-lancome",
      name: "Lancôme Paris",
      origin: "Paris, France",
      tagline: "Advanced Microbiome Skincare",
      desc: "French luxury beauty powered by microbiome science, rose extracts, and youthful glow enhancers.",
      logo: "assets/images/luxury-brands/luxury-brands-showcase.jpg",
      heroImg: "assets/images/luxury-brands/luxury-brands-showcase.jpg",
      productCount: 32,
      bestseller: "Advanced Génifique Youth Activating Concentrate",
      rating: 4.96,
      certifications: ["Microbiome Science", "French Luxury", "Prestige"]
    },
    {
      id: "brand-foxtale",
      name: "Foxtale",
      origin: "Mumbai, India",
      tagline: "Results You Can See & Feel",
      desc: "Effective, pH-balanced clinical actives tailored for humid climates and barrier-first brightening.",
      logo: "assets/images/new-arrivals/foxtale-vitc.jpg",
      heroImg: "assets/images/new-arrivals/foxtale-vitc.jpg",
      productCount: 16,
      bestseller: "Vitamin C Face Serum",
      rating: 4.88,
      certifications: ["Dermatologist Tested", "Cruelty-Free", "pH Balanced"]
    },
    {
      id: "brand-dermaco",
      name: "The Derma Co.",
      origin: "Gurugram, India",
      tagline: "Designed by Dermatologists",
      desc: "Science-driven active percentage formulations targeting hyperpigmentation, acne marks, and daily sun protection.",
      logo: "assets/images/spotlight-brands/products/the-derma-co-hero.png",
      heroImg: "assets/images/new-arrivals/dermaco-vitc.jpg",
      productCount: 28,
      bestseller: "10% Vitamin C Face Serum",
      rating: 4.85,
      certifications: ["Fragrance-Free", "Clinical Percentage", "Cruelty-Free"]
    },
    {
      id: "brand-plum",
      name: "Plum",
      origin: "Mumbai, India",
      tagline: "Be Good — Clean Vegan Beauty",
      desc: "100% vegan skincare formulations blending antioxidant green tea and bio-fermented humectants.",
      logo: "assets/images/new-arrivals/plum-moisturizer.jpg",
      heroImg: "assets/images/brand-banners/plum.jpg",
      bannerImg: "assets/images/brand-banners/plum.jpg",
      bannerStyle: "product-only",
      bannerBg: "#35A4E4",
      productCount: 24,
      bestseller: "Green Tea Oil-Free Moisturizer",
      rating: 4.89,
      certifications: ["100% Vegan", "PETA Certified", "Paraben-Free"]
    },
    {
      id: "brand-vaseline",
      name: "Vaseline",
      origin: "London, UK",
      tagline: "Healing Power for Healthy Skin",
      desc: "Clinically proven occlusive moisture locks and micro-droplet jelly lotions that repair ultra-dry skin barriers.",
      logo: "assets/images/spotlight-brands/products/vaseline-hero.png",
      heroImg: "assets/images/spotlight-brands/products/vaseline-hero.png",
      productCount: 18,
      bestseller: "Intensive Care Deep Restore Body Lotion",
      rating: 4.88,
      certifications: ["Clinically Proven", "Triple-Purified"]
    },
    {
      id: "brand-medicube",
      name: "medicube",
      origin: "Seoul, South Korea",
      tagline: "Clinical Derma Solution from Seoul",
      desc: "Pore-refining pads and collagen elasticity creams backed by clinical trials in Seoul.",
      logo: "assets/images/spotlight-brands/products/medicube-hero.png",
      heroImg: "assets/images/spotlight-brands/products/medicube-hero.png",
      productCount: 22,
      bestseller: "Zero Pore Pad 2.0",
      rating: 4.91,
      certifications: ["Clinical Trials", "Hypoallergenic"]
    },
    {
      id: "brand-tirtir",
      name: "TIRTIR",
      origin: "Seoul, South Korea",
      tagline: "Trust in Radiance",
      desc: "Iconic glass-skin complexion cushions, ceramic creams, and antioxidant glow mists.",
      logo: "assets/images/spotlight-brands/products/tirtir-hero.png",
      heroImg: "assets/images/spotlight-brands/products/tirtir-hero.png",
      productCount: 19,
      bestseller: "Mask Fit Red Cushion & Milk Skin Mist",
      rating: 4.92,
      certifications: ["72H Glow Hold", "Dermatologist Tested"]
    },
    {
      id: "brand-bioderma",
      name: "Bioderma",
      origin: "Lyon, France",
      tagline: "Ecobiology at the Service of Dermatology",
      desc: "French pharmacy staple engineered with biomimetic micellar technology for reactive, ultra-sensitive skin.",
      logo: "assets/images/spotlight-brands/products/bioderma-hero.png",
      heroImg: "assets/images/brand-banners/bioderma.jpg",
      bannerImg: "assets/images/brand-banners/bioderma.jpg",
      bannerStyle: "product-only",
      bannerBg: "#FFFFFF",
      productCount: 25,
      bestseller: "Sensibio H2O Micellar Water",
      rating: 4.95,
      certifications: ["French Pharmacy", "Fragrance-Free", "Ecobiology"]
    },
    {
      id: "brand-morphe",
      name: "Morphe",
      origin: "Los Angeles, USA",
      tagline: "Create Without Limits",
      desc: "Artistry palettes, luminous complexion finishers, and high-pigment lip treatments.",
      logo: "assets/images/spotlight-brands/products/morphe-hero.png",
      heroImg: "assets/images/spotlight-brands/products/morphe-hero.png",
      productCount: 30,
      bestseller: "Artistry Eyeshadow & Glow Lip Kit",
      rating: 4.84,
      certifications: ["Cruelty-Free", "Artist Curated"]
    },
    {
      id: "brand-isdin",
      name: "ISDIN",
      origin: "Barcelona, Spain",
      tagline: "Love Your Skin — Photoprotection Experts",
      desc: "Mediterranean dermatological sunscreens and hyaluronic photo-aging repair concentrates.",
      logo: "assets/images/spotlight-brands/products/isdin-hero.png",
      heroImg: "assets/images/spotlight-brands/products/isdin-hero.png",
      productCount: 16,
      bestseller: "Fotoprotector Fusion Water SPF 50",
      rating: 4.93,
      certifications: ["Spanish Lab", "Oil-Free SPF", "Sea Friendly"]
    },
    {
      id: "brand-pantene",
      name: "Pantene",
      origin: "Cincinnati, USA",
      tagline: "Pro-V Nutrient Science for Hair",
      desc: "Pro-Vitamin B5 haircare systems that rebuild lipid bonds and tame frizz from root to tip.",
      logo: "assets/images/spotlight-brands/products/pantene-hero.png",
      heroImg: "assets/images/spotlight-brands/products/pantene-hero.png",
      productCount: 20,
      bestseller: "Pro-V Miracles Bond Repair Shampoo & Oil",
      rating: 4.82,
      certifications: ["Swiss Vitamin Institute", "Pro-V Formula"]
    },
    {
      id: "brand-schwarzkopf",
      name: "Schwarzkopf",
      origin: "Berlin, Germany",
      tagline: "Professional Haircare Mastery",
      desc: "Salon-grade keratin repair shampoos and weightless shine serums engineered in Germany.",
      logo: "assets/images/spotlight-brands/products/schwarzkopf-hero.png",
      heroImg: "assets/images/spotlight-brands/products/schwarzkopf-hero.png",
      productCount: 24,
      bestseller: "Gliss Ultimate Repair Elixir",
      rating: 4.87,
      certifications: ["Salon Grade", "Liquid Keratin"]
    },
    {
      id: "brand-faces-canada",
      name: "Faces Canada",
      origin: "Toronto & Mumbai",
      tagline: "Clean, Comfortable Everyday Artistry",
      desc: "Weightless skin-nourishing foundations, matte lipsticks, and vitamin-enriched primers.",
      logo: "assets/images/spotlight-brands/products/faces-canada-hero.png",
      heroImg: "assets/images/spotlight-brands/products/faces-canada-hero.png",
      productCount: 32,
      bestseller: "Ultime Pro HD Hydra Foundation",
      rating: 4.83,
      certifications: ["Cruelty-Free", "Paraben-Free"]
    },
    {
      id: "brand-mars",
      name: "MARS",
      origin: "New Delhi, India",
      tagline: "High-Performance Artistry for Everyone",
      desc: "Velvet matte lip tints, silky compact powders, and luminous complexion enhancers.",
      logo: "assets/images/spotlight-brands/products/mars-hero.png",
      heroImg: "assets/images/spotlight-brands/products/mars-hero.png",
      productCount: 28,
      bestseller: "Matte Muse Liquid Lip Color",
      rating: 4.86,
      certifications: ["Cruelty-Free", "Long-Wear"]
    },
    {
      id: "brand-biolage",
      name: "Biolage",
      origin: "New York, USA",
      tagline: "Botanical Haircare Inspired by Nature",
      desc: "Aloe-infused HydraSource shampoos and botanical hair oils that restore moisture equilibrium.",
      logo: "assets/images/spotlight-brands/products/biolage-hero.png",
      heroImg: "assets/images/spotlight-brands/products/biolage-hero.png",
      productCount: 19,
      bestseller: "HydraSource Aloe Moisture Shampoo",
      rating: 4.89,
      certifications: ["Vegan Formula", "Paraben-Free"]
    },
    {
      id: "brand-maybelline",
      name: "Maybelline",
      origin: "New York, USA",
      tagline: "Make It Happen — High-Performance New York Artistry",
      desc: "Iconic pore-blurring foundations, transfer-resistant matte liquid lipsticks, and Lash Sensational mascaras.",
      logo: "assets/images/products/makeup/maybelline-fit-me-foundation.png",
      heroImg: "assets/images/products/makeup/maybelline-fit-me-foundation.png",
      productCount: 42,
      bestseller: "Fit Me Matte + Poreless Foundation",
      rating: 4.8,
      certifications: ["Dermatologist Tested", "Non-Comedogenic"]
    },
    {
      id: "brand-kay-beauty",
      name: "Kay Beauty",
      origin: "Mumbai, India",
      tagline: "It's Kay To Be You — Skincare-Infused Makeup",
      desc: "High-definition concealers and velvety matte blushes enriched with soothing botanical oils.",
      logo: "assets/images/products/makeup/kay-beauty-hd-concealer.jpg",
      heroImg: "assets/images/products/makeup/kay-beauty-matte-blush.jpg",
      productCount: 28,
      bestseller: "HD Liquid Concealer",
      rating: 4.85,
      certifications: ["Cruelty-Free", "Paraben-Free"]
    },
    {
      id: "brand-rare-beauty",
      name: "Rare Beauty",
      origin: "Los Angeles, USA",
      tagline: "Weightless Pigment Made to Feel Good In",
      desc: "Featherlight liquid blushes and glass-sheen highlighters engineered for effortless second-skin radiance.",
      logo: "assets/images/products/makeup/rare-beauty-soft-pinch-blush.jpg",
      heroImg: "assets/images/products/makeup/rare-beauty-positive-light.jpg",
      productCount: 34,
      bestseller: "Soft Pinch Liquid Blush",
      rating: 4.92,
      certifications: ["Vegan", "Cruelty-Free", "Dermatologist Tested"]
    },
    {
      id: "brand-charlotte-tilbury",
      name: "Charlotte Tilbury",
      origin: "London, UK",
      tagline: "Red-Carpet Glow & Iconic Lip Architecture",
      desc: "Modern-matte lipsticks infused with orchid extracts and luminous cushion highlight wands.",
      logo: "assets/images/products/makeup/charlotte-tilbury-matte-revolution.jpg",
      heroImg: "assets/images/products/makeup/charlotte-tilbury-light-wand.png",
      productCount: 36,
      bestseller: "Matte Revolution Lipstick",
      rating: 4.93,
      certifications: ["Cruelty-Free", "Luxury Artistry"]
    },
    {
      id: "brand-nyx",
      name: "NYX",
      origin: "Los Angeles, USA",
      tagline: "Pro-Level Color & Precision Artistry",
      desc: "Cruelty-free cult favorites from non-sticky Butter Gloss to waterproof brush-tip Epic Ink Liner.",
      logo: "assets/images/products/makeup/nyx-butter-gloss.png",
      heroImg: "assets/images/products/makeup/nyx-epic-ink-liner.png",
      productCount: 40,
      bestseller: "Butter Gloss",
      rating: 4.82,
      certifications: ["Vegan Formula", "PETA Cruelty-Free"]
    },
    {
      id: "brand-lakme",
      name: "Lakmé",
      origin: "Mumbai, India",
      tagline: "Runway Classics Crafted for Every Complexion",
      desc: "Dermatologically tested long-wear eye staples and smudge-proof kajal pencils.",
      logo: "assets/images/products/makeup/lakme-eyeconic-kajal.jpg",
      heroImg: "assets/images/products/makeup/lakme-eyeconic-kajal.jpg",
      productCount: 30,
      bestseller: "Eyeconic Kajal",
      rating: 4.8,
      certifications: ["Ophthalmologist Tested", "24H Smudge-Proof"]
    },
    {
      id: "brand-benefit",
      name: "Benefit",
      origin: "San Francisco, USA",
      tagline: "Global Brow Authority & Complexion Icons",
      desc: "Ultra-fine hair-like brow definers and waterproof artistry tools trusted worldwide.",
      logo: "assets/images/products/makeup/benefit-precisely-brow.png",
      heroImg: "assets/images/products/makeup/benefit-precisely-brow.png",
      productCount: 24,
      bestseller: "Precisely, My Brow Pencil",
      rating: 4.9,
      certifications: ["Waterproof", "12-Hour Wear"]
    },
    {
      id: "brand-huda-beauty",
      name: "Huda Beauty",
      origin: "Dubai, UAE",
      tagline: "Editorial Pigment & Airbrushed Setting Science",
      desc: "Ultra-finely milled Easy Bake powders and richly pigmented Nude Obsessions eye palettes.",
      logo: "assets/images/products/makeup/huda-easy-bake-powder.jpg",
      heroImg: "assets/images/products/makeup/huda-nude-obsessions.jpg",
      productCount: 32,
      bestseller: "Easy Bake Setting Powder",
      rating: 4.91,
      certifications: ["Non-Comedogenic", "Cruelty-Free"]
    },
    {
      id: "brand-pac",
      name: "PAC",
      origin: "Mumbai, India",
      tagline: "Pro Artistry Cosmetics Engineered for Performance",
      desc: "Studio-grade complexion, bronzing, and blending essentials designed for long-wear definition.",
      logo: "assets/images/products/makeup/pac-spotlight-bronzer.jpg",
      heroImg: "assets/images/products/makeup/pac-spotlight-bronzer.jpg",
      productCount: 26,
      bestseller: "Spotlight Bronzer",
      rating: 4.78,
      certifications: ["Cruelty-Free", "Pro Studio Grade"]
    },
    {
      id: "brand-urban-decay",
      name: "Urban Decay",
      origin: "Newport Beach, USA",
      tagline: "High-Performance Setting & Long-Wear Mastery",
      desc: "Patented temperature-control setting sprays that lock makeup cleanly for up to 16 hours.",
      logo: "assets/images/products/makeup/urban-decay-all-nighter.jpg",
      heroImg: "assets/images/products/makeup/urban-decay-all-nighter.jpg",
      productCount: 22,
      bestseller: "All Nighter Setting Spray",
      rating: 4.92,
      certifications: ["Vegan", "Cruelty-Free", "Paraben-Free"]
    },
    {
      id: "brand-elf",
      name: "e.l.f. Cosmetics",
      origin: "Oakland, USA",
      tagline: "Clean, Vegan, Holy-Grail Makeup & Primers",
      desc: "Niacinamide-enriched gel gripping primers and cruelty-free complexion essentials.",
      logo: "assets/images/products/makeup/elf-power-grip-primer.png",
      heroImg: "assets/images/products/makeup/elf-power-grip-primer.png",
      productCount: 29,
      bestseller: "Power Grip Primer",
      rating: 4.89,
      certifications: ["100% Vegan", "Leaping Bunny Certified"]
    },
    {
      id: "brand-makeup-revolution",
      name: "Makeup Revolution",
      origin: "London, UK",
      tagline: "High-Impact Pigments & Reloaded Palettes",
      desc: "Cruelty-free, high-payoff eyeshadow palettes mixing silky mattes and foil shimmers.",
      logo: "assets/images/products/makeup/makeup-revolution-reloaded.jpg",
      heroImg: "assets/images/products/makeup/makeup-revolution-reloaded.jpg",
      productCount: 35,
      bestseller: "Reloaded Eyeshadow Palette",
      rating: 4.81,
      certifications: ["PETA Cruelty-Free", "Vegan"]
    },
    {
      id: "brand-la-roche-posay",
      name: "La Roche-Posay",
      origin: "La Roche-Posay, France",
      tagline: "Dermatological Thermal Spring Skincare",
      desc: "European dermatologist-recommended UV filters and sensitive barrier essentials formulated with selenium-rich thermal water.",
      logo: "assets/images/products/skin/la-roche-posay-anthelios.png",
      heroImg: "assets/images/brand-banners/la-roche-posay.jpg",
      bannerImg: "assets/images/brand-banners/la-roche-posay.jpg",
      bannerStyle: "model-products",
      bannerBg: "#BDD9EC",
      productCount: 38,
      bestseller: "Anthelios UVmune Fluid SPF 50+",
      rating: 4.92,
      certifications: ["Dermatologist Tested", "Non-Comedogenic"]
    },
    {
      id: "brand-carolina-herrera",
      name: "Carolina Herrera",
      origin: "New York, USA",
      tagline: "Audacious Couture & Modern Elegance",
      desc: "Iconic amber-floral fragrances crafted with sustainably sourced jasmine, roasted tonka bean, and rich cocoa accord.",
      logo: "assets/images/products/fragrance/carolina-herrera-good-girl.png",
      heroImg: "assets/images/products/fragrance/carolina-herrera-good-girl.png",
      productCount: 18,
      bestseller: "Good Girl Eau de Parfum",
      rating: 4.91,
      certifications: ["Atelier Haute Parfumerie"]
    },
    {
      id: "brand-versace",
      name: "Versace",
      origin: "Milan, Italy",
      tagline: "Luminous Mediterranean Couture Scents",
      desc: "Radiant Italian crystal perfumes blending frosted yuzu, pomegranate, peony, and sheer musk notes.",
      logo: "assets/images/products/fragrance/versace-bright-crystal.png",
      heroImg: "assets/images/products/fragrance/versace-bright-crystal.png",
      productCount: 20,
      bestseller: "Bright Crystal Eau de Toilette",
      rating: 4.87,
      certifications: ["Italian Maison", "Authentic Scent"]
    },
    {
      id: "brand-burberry",
      name: "Burberry",
      origin: "London, UK",
      tagline: "British Heritage Perfumery",
      desc: "Gourmand berry and vibrant amber scents evoking modern London confidence and timeless British style.",
      logo: "assets/images/products/fragrance/burberry-her.png",
      heroImg: "assets/images/products/fragrance/burberry-her.png",
      productCount: 16,
      bestseller: "Her Eau de Parfum",
      rating: 4.88,
      certifications: ["British Luxury House"]
    },
    {
      id: "brand-giorgio-armani",
      name: "Giorgio Armani",
      origin: "Milan, Italy",
      tagline: "Timeless Aquatic & Woody Parfums",
      desc: "Sophisticated aromatic scents capturing Mediterranean sea breeze, Calabrian bergamot, and cedarwood warmth.",
      logo: "assets/images/products/fragrance/acqua-di-gio.png",
      heroImg: "assets/images/products/fragrance/acqua-di-gio.png",
      productCount: 24,
      bestseller: "Acqua di Giò Eau de Toilette",
      rating: 4.94,
      certifications: ["Refillable Flacon", "Iconic Scent"]
    },
    {
      id: "brand-calvin-klein",
      name: "Calvin Klein",
      origin: "New York, USA",
      tagline: "Clean, Crisp Minimalist Perfumery",
      desc: "Universally loved gender-inclusive fragrances balancing sparkling citrus, green tea, and sensual clean musk.",
      logo: "assets/images/products/fragrance/ck-one.png",
      heroImg: "assets/images/products/fragrance/ck-one.png",
      productCount: 19,
      bestseller: "CK One Eau de Toilette",
      rating: 4.82,
      certifications: ["Minimalist Icon"]
    },
    {
      id: "brand-nivea",
      name: "NIVEA",
      origin: "Hamburg, Germany",
      tagline: "Over a Century of Nourishing Skin Care",
      desc: "Trusted daily hydration powered by almond oil, vitamin E, and deep moisture serum complexes.",
      logo: "assets/images/products/body-bath/nivea-body-milk.jpg",
      heroImg: "assets/images/products/body-bath/nivea-body-milk.jpg",
      productCount: 45,
      bestseller: "Nourishing Body Milk",
      rating: 4.8,
      certifications: ["Dermatologically Approved"]
    },
    {
      id: "brand-the-body-shop",
      name: "The Body Shop",
      origin: "London, UK",
      tagline: "Ethically Sourced Community Fair Trade Care",
      desc: "Rich, indulgent body butters and vegan botanical gift rituals handcrafted with handcrafted Ghanaian shea butter.",
      logo: "assets/images/products/body-bath/body-shop-shea-butter.jpg",
      heroImg: "assets/images/products/gift-sets/body-shop-gift-set.jpg",
      productCount: 42,
      bestseller: "Shea Body Butter",
      rating: 4.89,
      certifications: ["B Corp Certified", "Vegan Society"]
    },
    {
      id: "brand-dove",
      name: "Dove",
      origin: "London, UK",
      tagline: "Microbiome-Gentle Daily Moisture Cleansing",
      desc: "Sulfate-free body washes and triple-moisture cleansers crafted with skin-natural nutrients.",
      logo: "assets/images/products/body-bath/dove-body-wash.jpg",
      heroImg: "assets/images/products/body-bath/dove-body-wash.jpg",
      productCount: 28,
      bestseller: "Deeply Nourishing Body Wash",
      rating: 4.84,
      certifications: ["PETA Approved", "Sulfate-Free"]
    },
    {
      id: "brand-bath-body-works",
      name: "Bath & Body Works",
      origin: "Reynoldsburg, USA",
      tagline: "Layerable Fine Fragrance Mists & Body Gift Sets",
      desc: "Beloved aroma-rich fragrance mists and gifting sets crafted by master perfumers.",
      logo: "assets/images/products/body-bath/bbw-fragrance-mist.jpg",
      heroImg: "assets/images/products/gift-sets/bbw-gift-set.jpg",
      productCount: 52,
      bestseller: "Fine Fragrance Mist",
      rating: 4.86,
      certifications: ["Dermatologist Tested", "No Parabens"]
    },
    {
      id: "brand-tree-hut",
      name: "Tree Hut",
      origin: "Dallas, USA",
      tagline: "Real Sugar Exfoliation & Botanical Oils",
      desc: "Exfoliating shea sugar body scrubs formulated with certified shea butter and six cold-pressed natural oils.",
      logo: "assets/images/products/body-bath/tree-hut-shea-scrub.png",
      heroImg: "assets/images/products/body-bath/tree-hut-shea-scrub.png",
      productCount: 24,
      bestseller: "Shea Sugar Scrub",
      rating: 4.9,
      certifications: ["Paraben-Free", "Vegan"]
    },
    {
      id: "brand-palmers",
      name: "Palmer's",
      origin: "Englewood Cliffs, USA",
      tagline: "Pure Cocoa Butter & Vitamin E Formula",
      desc: "Sustainably harvested cocoa butter treatments delivering 48-hour moisture for dry skin and rough areas.",
      logo: "assets/images/products/body-bath/palmers-cocoa-lotion.jpg",
      heroImg: "assets/images/products/body-bath/palmers-cocoa-lotion.jpg",
      productCount: 22,
      bestseller: "Cocoa Butter Formula Lotion",
      rating: 4.85,
      certifications: ["Sustainable Cocoa", "Dermatologist Tested"]
    },
    {
      id: "brand-loreal-professionnel",
      name: "L'Oréal Professionnel",
      origin: "Paris, France",
      tagline: "Salon-Backed Hair Surface & Fiber Repair",
      desc: "Pro-keratin, gold quinoa, and molecular peptide formulas engineered in Parisian salons.",
      logo: "assets/images/products/hair/loreal-absolut-repair.jpg",
      heroImg: "assets/images/products/hair/loreal-absolut-repair.jpg",
      productCount: 34,
      bestseller: "Absolut Repair Shampoo",
      rating: 4.88,
      certifications: ["Salon Professional", "Pro-Formula"]
    },
    {
      id: "brand-olaplex",
      name: "Olaplex",
      origin: "Santa Barbara, USA",
      tagline: "Patented Bond Building Hair Science",
      desc: "Relinks broken disulfide bonds inside damaged hair strands from coloring, heat, and daily styling.",
      logo: "assets/images/products/hair/olaplex-no3.png",
      heroImg: "assets/images/products/hair/olaplex-no3.png",
      productCount: 15,
      bestseller: "No. 3 Hair Perfector",
      rating: 4.91,
      certifications: ["Patented Bond Tech", "Cruelty-Free"]
    },
    {
      id: "brand-kerastase",
      name: "Kérastase",
      origin: "Paris, France",
      tagline: "Luxury Couture Hair & Scalp Care",
      desc: "High-potency plant proteins and niacinamide infusions delivering weightless salon silkiness.",
      logo: "assets/images/products/hair/kerastase-bain-satin.jpg",
      heroImg: "assets/images/products/hair/kerastase-bain-satin.jpg",
      productCount: 30,
      bestseller: "Nutritive Bain Satin Shampoo",
      rating: 4.92,
      certifications: ["Luxury Salon Care"]
    },
    {
      id: "brand-moroccanoil",
      name: "Moroccanoil",
      origin: "New York, USA",
      tagline: "Antioxidant Argan Oil Hair Conditioning",
      desc: "Original alcohol-free argan oil infusions that detangle, speed blow-dry time, and boost luminous shine.",
      logo: "assets/images/products/hair/moroccanoil-treatment.jpg",
      heroImg: "assets/images/products/hair/moroccanoil-treatment.jpg",
      productCount: 22,
      bestseller: "Moroccanoil Treatment",
      rating: 4.93,
      certifications: ["Argan Oil Pure"]
    },
    {
      id: "brand-tresemme",
      name: "TRESemmé",
      origin: "New York, USA",
      tagline: "Frizz-Control Keratin Smooth Formulas",
      desc: "Pro-style hair conditioning crafted with keratin and marula oil for up to 72-hour smoothness.",
      logo: "assets/images/products/hair/tresemme-keratin-cond.jpg",
      heroImg: "assets/images/products/hair/tresemme-keratin-cond.jpg",
      productCount: 26,
      bestseller: "Keratin Smooth Conditioner",
      rating: 4.78,
      certifications: ["PETA Approved"]
    },
    {
      id: "brand-nivea-men",
      name: "NIVEA MEN",
      origin: "Hamburg, Germany",
      tagline: "Deep Carbon Pore Control for Men",
      desc: "Targeted charcoal cleansers and soothing care built specifically for men's thicker skin.",
      logo: "assets/images/products/mens-grooming/nivea-men-face-wash.jpg",
      heroImg: "assets/images/products/mens-grooming/nivea-men-face-wash.jpg",
      productCount: 24,
      bestseller: "Deep Impact Face Wash",
      rating: 4.79,
      certifications: ["Dermatologically Tested"]
    },
    {
      id: "brand-the-man-company",
      name: "The Man Company",
      origin: "Gurugram, India",
      tagline: "Natural Essential Oil Grooming Rituals",
      desc: "Beard growth serums and essential-oil blends crafted without parabens or harsh sulfates.",
      logo: "assets/images/products/mens-grooming/the-man-co-beard-oil.jpg",
      heroImg: "assets/images/products/mens-grooming/the-man-co-beard-oil.jpg",
      productCount: 31,
      bestseller: "Beard Growth Oil",
      rating: 4.76,
      certifications: ["Natural Oils", "SLS-Free"]
    },
    {
      id: "brand-gillette",
      name: "Gillette",
      origin: "Boston, USA",
      tagline: "Precision 5-Blade Engineering & Comfort",
      desc: "Anti-friction microfin blades and flexball technology for zero-tug close shaves.",
      logo: "assets/images/products/mens-grooming/gillette-fusion5.jpg",
      heroImg: "assets/images/products/mens-grooming/gillette-fusion5.jpg",
      productCount: 20,
      bestseller: "Fusion5 Razor",
      rating: 4.9,
      certifications: ["Precision Engineered"]
    },
    {
      id: "brand-beardo",
      name: "Beardo",
      origin: "Ahmedabad, India",
      tagline: "Bold Masculine Scents & Grooming Staples",
      desc: "Long-wearing luxury perfumes and beard grooming essentials designed for commanding presence.",
      logo: "assets/images/products/mens-grooming/beardo-godfather.webp",
      heroImg: "assets/images/products/mens-grooming/beardo-godfather.webp",
      productCount: 28,
      bestseller: "Godfather Perfume",
      rating: 4.81,
      certifications: ["Cruelty-Free"]
    },
    {
      id: "brand-ustraa",
      name: "Ustraa",
      origin: "New Delhi, India",
      tagline: "Redensyl Powered Beard & Hair Science",
      desc: "Mineral-oil-free beard oils fortified with Redensyl and Moroccan argan to nourish patchy follicles.",
      logo: "assets/images/products/mens-grooming/ustraa-beard-growth.jpg",
      heroImg: "assets/images/products/mens-grooming/ustraa-beard-growth.jpg",
      productCount: 25,
      bestseller: "Beard Growth Oil",
      rating: 4.77,
      certifications: ["Zero Mineral Oil", "Clinically Tested"]
    },
    {
      id: "brand-loreal-men-expert",
      name: "L'Oréal Men Expert",
      origin: "Paris, France",
      tagline: "24-Hour Anti-Fatigue Vitamin C Skincare",
      desc: "High-energy taurine and vitamin C hydrators combating dullness, tightness, and urban stress.",
      logo: "assets/images/products/mens-grooming/loreal-men-hydra.jpg",
      heroImg: "assets/images/products/mens-grooming/loreal-men-hydra.jpg",
      productCount: 22,
      bestseller: "Hydra Energetic Moisturizer",
      rating: 4.84,
      certifications: ["Dermatologist Tested"]
    },
    {
      id: "brand-bsc",
      name: "Bombay Shaving Company",
      origin: "New Delhi, India",
      tagline: "Superfood Infused Effortless Shaving",
      desc: "Activated charcoal and tea-tree shaving foams engineered for cushiony glide and zero razor burn.",
      logo: "assets/images/products/mens-grooming/bsc-shaving-foam.webp",
      heroImg: "assets/images/products/mens-grooming/bsc-shaving-foam.webp",
      productCount: 27,
      bestseller: "Charcoal Shaving Foam",
      rating: 4.78,
      certifications: ["Paraben-Free"]
    },
    {
      id: "brand-opi",
      name: "OPI",
      origin: "Calabasas, USA",
      tagline: "Salon Standard Lacquers & Nail Treatments",
      desc: "Chip-resistant, high-pigment nail lacquers and keratin-building Nail Envy strengtheners.",
      logo: "assets/images/products/nails/opi-nail-lacquer.jpg",
      heroImg: "assets/images/products/nails/opi-nail-envy.jpg",
      productCount: 44,
      bestseller: "Nail Lacquer",
      rating: 4.91,
      certifications: ["Pro Salon Formula"]
    },
    {
      id: "brand-sally-hansen",
      name: "Sally Hansen",
      origin: "New York, USA",
      tagline: "Gel-Like Shine & Restorative Cuticle Care",
      desc: "Two-step UV-free Miracle Gel polishes and vitamin E cuticle oils for healthy, chip-free manicures.",
      logo: "assets/images/products/nails/sally-hansen-miracle-gel.jpg",
      heroImg: "assets/images/products/nails/sally-hansen-cuticle-oil.png",
      productCount: 38,
      bestseller: "Miracle Gel Nail Polish",
      rating: 4.86,
      certifications: ["Leaping Bunny Certified"]
    },
    {
      id: "brand-colorbar",
      name: "Colorbar",
      origin: "New Delhi, India",
      tagline: "High-Gloss Vegan Nail Lacquers & Artistry",
      desc: "Calcium and biotin-enriched nail lacquers delivering mirror shine and one-stroke rich coverage.",
      logo: "assets/images/products/nails/colorbar-nail-lacquer.jpg",
      heroImg: "assets/images/products/nails/colorbar-nail-lacquer.jpg",
      productCount: 32,
      bestseller: "Luxe Nail Lacquer",
      rating: 4.8,
      certifications: ["Vegan", "Non-Toxic 7-Free"]
    },
    {
      id: "brand-nykaa",
      name: "Nykaa",
      origin: "Mumbai, India",
      tagline: "Breathable Gloss & Plump Gel Nail Enamels",
      desc: "Intense chip-resistant enamels fortified with avocado oil for hydrated nail beds.",
      logo: "assets/images/products/nails/nykaa-nail-enamel.jpg",
      heroImg: "assets/images/products/nails/nykaa-nail-enamel.jpg",
      productCount: 35,
      bestseller: "Nail Enamel",
      rating: 4.82,
      certifications: ["Cruelty-Free", "Paraben-Free"]
    },
    {
      id: "brand-real-techniques",
      name: "Real Techniques",
      origin: "Los Angeles, USA",
      tagline: "Pro-Crafted UltraPlush Synthetic Brushes",
      desc: "Hand-cut cruelty-free brush sets engineered for seamless liquid, cream, and powder blending.",
      logo: "assets/images/products/tools/real-techniques-brushes.jpg",
      heroImg: "assets/images/products/tools/real-techniques-brushes.jpg",
      productCount: 25,
      bestseller: "Everyday Essentials Brush Set",
      rating: 4.92,
      certifications: ["100% Cruelty-Free", "Vegan"]
    },
    {
      id: "brand-beautyblender",
      name: "Beautyblender",
      origin: "Los Angeles, USA",
      tagline: "Edgeless Aqua-Activated Makeup Sponges",
      desc: "Iconic latex-free foam sponges bouncing foundation seamlessly into skin with minimal product absorption.",
      logo: "assets/images/products/tools/beautyblender-original.png",
      heroImg: "assets/images/products/tools/beautyblender-original.png",
      productCount: 16,
      bestseller: "Original Makeup Sponge",
      rating: 4.9,
      certifications: ["Latex-Free", "Cruelty-Free"]
    },
    {
      id: "brand-foreo",
      name: "FOREO",
      origin: "Stockholm, Sweden",
      tagline: "Swedish Beauty-Tech & T-Sonic Cleansing",
      desc: "Ultra-hygienic medical-grade silicone facial cleansing devices removing 99% of oil and residue.",
      logo: "assets/images/products/tools/foreo-luna.jpg",
      heroImg: "assets/images/products/tools/foreo-luna.jpg",
      productCount: 14,
      bestseller: "LUNA Facial Cleansing Device",
      rating: 4.91,
      certifications: ["Body-Safe Silicone", "Swedish Design"]
    },
    {
      id: "brand-philips",
      name: "Philips",
      origin: "Amsterdam, Netherlands",
      tagline: "Gentle Precision Personal Grooming Tech",
      desc: "Hypoallergenic facial hair removers with built-in mirror and circular LED light for smooth touch-ups.",
      logo: "assets/images/products/tools/philips-facial-remover.jpg",
      heroImg: "assets/images/products/tools/philips-facial-remover.jpg",
      productCount: 18,
      bestseller: "Facial Hair Remover",
      rating: 4.83,
      certifications: ["Hypoallergenic Head"]
    },
    {
      id: "brand-ghd",
      name: "GHD",
      origin: "Leeds, UK",
      tagline: "Good Hair Day Dual-Zone Styling Tools",
      desc: "Salon stylers operating at the optimum 185°C temperature for sleek glass hair without extreme heat damage.",
      logo: "assets/images/products/tools/ghd-gold-styler.jpg",
      heroImg: "assets/images/products/tools/ghd-gold-styler.jpg",
      productCount: 14,
      bestseller: "Gold Professional Styler",
      rating: 4.93,
      certifications: ["Dual-Zone 185°C", "Pro Salon"]
    },
    {
      id: "brand-vega",
      name: "Vega",
      origin: "New Delhi, India",
      tagline: "Everyday Hair, Face & Makeup Brush Essentials",
      desc: "Soft ergonomic makeup brush sets for effortless foundation, blush, shadow, and precision grooming.",
      logo: "assets/images/products/tools/vega-brush-set.jpg",
      heroImg: "assets/images/products/tools/vega-brush-set.jpg",
      productCount: 30,
      bestseller: "Makeup Brush Set",
      rating: 4.74,
      certifications: ["Cruelty-Free Synthetic"]
    },
    {
      id: "brand-tweezerman",
      name: "Tweezerman",
      origin: "Port Washington, USA",
      tagline: "Hand-Filed Precision Stainless Brow Tools",
      desc: "Award-winning 25° slanted stainless steel tweezers calibrated to grab every single hair cleanly.",
      logo: "assets/images/products/tools/tweezerman-slant-tweezer.jpg",
      heroImg: "assets/images/products/tools/tweezerman-slant-tweezer.jpg",
      productCount: 15,
      bestseller: "Slant Tweezer",
      rating: 4.94,
      certifications: ["Pro Precision Steel"]
    },
    {
      id: "brand-tangle-teezer",
      name: "Tangle Teezer",
      origin: "London, UK",
      tagline: "Patented Two-Tiered Painless Detangling",
      desc: "Flexible soft-flex teeth glide through wet or dry hair to untangle knots without breakage.",
      logo: "assets/images/products/tools/tangle-teezer-original.png",
      heroImg: "assets/images/products/tools/tangle-teezer-original.png",
      productCount: 19,
      bestseller: "Original Detangling Hairbrush",
      rating: 4.89,
      certifications: ["Patented Two-Tier Teeth"]
    },
    {
      id: "brand-rituals",
      name: "Rituals",
      origin: "Amsterdam, Netherlands",
      tagline: "Mindful Home & Bath Wellbeing Coffrets",
      desc: "Luxurious cherry blossom and organic rice milk bathing gift boxes curated for tranquil everyday rituals.",
      logo: "assets/images/products/gift-sets/rituals-sakura-set.png",
      heroImg: "assets/images/products/gift-sets/rituals-sakura-set.png",
      productCount: 24,
      bestseller: "The Ritual of Sakura Gift Set",
      rating: 4.93,
      certifications: ["B Corp Certified"]
    },
    {
      id: "brand-clinique",
      name: "Clinique",
      origin: "New York, USA",
      tagline: "Allergy-Tested Dermatologist Formulations",
      desc: "100% fragrance-free Moisture Surge hydration icons and soothing under-eye skincare creams.",
      logo: "assets/images/products/eye-care/clinique-all-about-eyes.png",
      heroImg: "assets/images/products/gift-sets/clinique-skincare-set.png",
      productCount: 38,
      bestseller: "All About Eyes Cream",
      rating: 4.9,
      certifications: ["Allergy Tested", "100% Fragrance-Free"]
    },
    {
      id: "brand-forest-essentials",
      name: "Forest Essentials",
      origin: "New Delhi, India",
      tagline: "Luxurious Ayurveda & Cold-Pressed Botanicals",
      desc: "Traditional Ayurvedic cleansers and luxury gifting rituals blending Kashmiri saffron, neem, and pure herb distillates.",
      logo: "assets/images/products/natural-organic/forest-essentials-cleanser.jpg",
      heroImg: "assets/images/products/gift-sets/forest-essentials-gift.jpg",
      productCount: 36,
      bestseller: "Kashmiri Saffron & Neem Cleanser",
      rating: 4.92,
      certifications: ["Authentic Ayurveda", "Cruelty-Free"]
    },
    {
      id: "brand-sol-de-janeiro",
      name: "Sol de Janeiro",
      origin: "Rio de Janeiro, Brazil",
      tagline: "Pistachio & Salted Caramel Rio Body Rituals",
      desc: "Addictive Brazilian cupuaçu butter body creams and Cheirosa 62 perfume mists packed into jet-ready sets.",
      logo: "assets/images/products/gift-sets/sol-de-janeiro-set.jpg",
      heroImg: "assets/images/products/gift-sets/sol-de-janeiro-set.jpg",
      productCount: 18,
      bestseller: "Bum Bum Jet Set",
      rating: 4.91,
      certifications: ["Vegan", "Paraben-Free"]
    },
    {
      id: "brand-burts-bees",
      name: "Burt's Bees",
      origin: "Durham, USA",
      tagline: "100% Natural Origin Beeswax Lip Care",
      desc: "Responsibly sourced beeswax, vitamin E, and peppermint oils nourishing chapped lips naturally.",
      logo: "assets/images/products/lip-care/burts-bees-lip-balm.jpg",
      heroImg: "assets/images/products/lip-care/burts-bees-lip-balm.jpg",
      productCount: 21,
      bestseller: "Beeswax Lip Balm",
      rating: 4.86,
      certifications: ["100% Natural Origin", "Leaping Bunny"]
    },
    {
      id: "brand-dot-key",
      name: "Dot & Key",
      origin: "Kolkata, India",
      tagline: "Actives Meet Botanical Superfruits",
      desc: "Peptide-rich tinted SPF lip balms and barrier skincare formulated cleanly for daily tropical sun.",
      logo: "assets/images/products/lip-care/dot-key-gloss-boss.jpg",
      heroImg: "assets/images/brand-banners/dot-key.jpg",
      bannerImg: "assets/images/brand-banners/dot-key.jpg",
      bannerStyle: "product-only",
      bannerBg: "#D2E2F5",
      productCount: 30,
      bestseller: "Gloss Boss Lip Balm SPF 30",
      rating: 4.79,
      certifications: ["Cruelty-Free", "Paraben-Free"]
    },
    {
      id: "brand-kiehls",
      name: "Kiehl's",
      origin: "New York, USA",
      tagline: "Apothecary Heritage & Avocado Eye Hydration",
      desc: "Since 1851 apothecary formulations featuring concentrated avocado oil, beta-carotene, and shea butter.",
      logo: "assets/images/products/eye-care/kiehls-avocado-eye.png",
      heroImg: "assets/images/products/eye-care/kiehls-avocado-eye.png",
      productCount: 32,
      bestseller: "Creamy Eye Treatment with Avocado",
      rating: 4.91,
      certifications: ["Ophthalmologist Tested"]
    },
    {
      id: "brand-neutrogena",
      name: "Neutrogena",
      origin: "Los Angeles, USA",
      tagline: "Hyaluronic Acid Moisture Gel Science",
      desc: "Oil-free hydrating gels and ophthalmologist-tested eye gel-creams proven for sensitive contours.",
      logo: "assets/images/products/eye-care/neutrogena-hydro-eye.png",
      heroImg: "assets/images/brand-banners/neutrogena.jpg",
      bannerImg: "assets/images/brand-banners/neutrogena.jpg",
      bannerStyle: "model-products",
      bannerBg: "#FFFFFF",
      productCount: 34,
      bestseller: "Hydro Boost Eye Gel-Cream",
      rating: 4.83,
      certifications: ["Ophthalmologist Tested", "Oil-Free"]
    },
    {
      id: "brand-kama-ayurveda",
      name: "Kama Ayurveda",
      origin: "New Delhi, India",
      tagline: "100% Pure Kannauj Rose Hydrosols & Oils",
      desc: "Authentic steam-distilled floral mists and cold-pressed botanical elixirs rooted in pure Ayurveda.",
      logo: "assets/images/products/natural-organic/kama-pure-rosewater.jpg",
      heroImg: "assets/images/brand-banners/kama-ayurveda.webp",
      bannerImg: "assets/images/brand-banners/kama-ayurveda.webp",
      bannerStyle: "product-only",
      bannerBg: "#4B1312",
      productCount: 28,
      bestseller: "Pure Rosewater Mist",
      rating: 4.9,
      certifications: ["100% Natural", "Steam Distilled"]
    },
    {
      id: "brand-juicy-chemistry",
      name: "Juicy Chemistry",
      origin: "Coimbatore, India",
      tagline: "ECOCERT Certified Organic Cold-Pressed Oils",
      desc: "100% organic unrefined wild rosehip seed and botanical oils certified by ECOCERT France.",
      logo: "assets/images/products/natural-organic/juicy-chemistry-oil.jpg",
      heroImg: "assets/images/products/natural-organic/juicy-chemistry-oil.jpg",
      productCount: 26,
      bestseller: "Cold Pressed Rosehip Oil",
      rating: 4.85,
      certifications: ["ECOCERT Certified", "100% Organic"]
    },
    {
      id: "brand-mamaearth",
      name: "Mamaearth",
      origin: "Gurugram, India",
      tagline: "Toxin-Free MadeSafe Natural Everyday Care",
      desc: "Saffron, turmeric, and walnut exfoliating ubtan washes crafted safely without silicones or parabens.",
      logo: "assets/images/products/natural-organic/mamaearth-ubtan-wash.jpg",
      heroImg: "assets/images/brand-banners/mamaearth.jpg",
      bannerImg: "assets/images/brand-banners/mamaearth.jpg",
      bannerStyle: "model-products",
      bannerBg: "#EAEFEF",
      productCount: 40,
      bestseller: "Ubtan Natural Face Wash",
      rating: 4.75,
      certifications: ["MadeSafe Certified", "Dermatologically Tested"]
    },
    {
      id: "brand-biotique",
      name: "Biotique",
      origin: "New Delhi, India",
      tagline: "Swiss Biotechnology Meets Pure Ayurveda",
      desc: "Bio-botanical moisturizers combining wild honey, wheatgerm, and seaweed extracts for balanced nourishment.",
      logo: "assets/images/products/natural-organic/biotique-morning-nectar.jpg",
      heroImg: "assets/images/products/natural-organic/biotique-morning-nectar.jpg",
      productCount: 32,
      bestseller: "Morning Nectar Lotion",
      rating: 4.72,
      certifications: ["100% Botanical Extracts", "Cruelty-Free"]
    },
    {
      id: "brand-khadi-natural",
      name: "Khadi Natural",
      origin: "New Delhi, India",
      tagline: "Herbal Amla & Bhringraj Scalp Formulations",
      desc: "SLS- and paraben-free herbal hair cleansers crafted with traditional Indian scalp botanicals.",
      logo: "assets/images/products/natural-organic/khadi-herbal-shampoo.jpg",
      heroImg: "assets/images/products/natural-organic/khadi-herbal-shampoo.jpg",
      productCount: 29,
      bestseller: "Amla & Bhringraj Hair Cleanser",
      rating: 4.74,
      certifications: ["SLS & Paraben-Free", "Herbal"]
    },
    {
      id: "brand-soulflower",
      name: "Soulflower",
      origin: "Mumbai, India",
      tagline: "Farm-Grown Undiluted Steam-Distilled Oils",
      desc: "100% pure rosemary essential oil from farm-grown herbs for scalp vitality and botanical aromatherapy.",
      logo: "assets/images/products/natural-organic/soulflower-rosemary-oil.webp",
      heroImg: "assets/images/products/natural-organic/soulflower-rosemary-oil.webp",
      productCount: 24,
      bestseller: "Rosemary Pure Essential Oil",
      rating: 4.86,
      certifications: ["ECOCERT Natural", "Farm to Bottle"]
    }
  ],

  // 8 Image-Based Categories (Section 2)
  categories: [
    {
      id: "cat-cleansers",
      name: "Face Cleansers",
      count: 38,
      img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
      desc: "Oil balms, gel cleansers & milk emulsions"
    },
    {
      id: "cat-serums",
      name: "Serums & Essences",
      count: 64,
      img: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=600&q=80",
      desc: "Hyaluronic, niacinamide & retinoids",
      bg: "#FAECE4",
      mediaBg: "#FFF8F3"
    },
    {
      id: "cat-moisturizers",
      name: "Moisturizers",
      count: 52,
      img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80",
      desc: "Barrier crèmes, water creams & sleeping salves"
    },
    {
      id: "cat-sunscreens",
      name: "Sunscreens (SPF)",
      count: 30,
      img: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80",
      desc: "Invisible fluids, mineral zinc & dewy finishes"
    },
    {
      id: "cat-toners",
      name: "Toners & Mists",
      count: 26,
      img: "https://images.unsplash.com/photo-1563178406-4cdc2923acbc?auto=format&fit=crop&w=600&q=80",
      desc: "Exfoliating acids, calming centella & milky mists",
      bg: "#F7EAEF",
      mediaBg: "#FFF5F9"
    },
    {
      id: "cat-eyecare",
      name: "Eye Care",
      count: 18,
      img: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=600&q=80",
      desc: "Peptide balms, caffeine gels & brighteners",
      bg: "#F2EAE2",
      mediaBg: "#FAF5F0"
    },
    {
      id: "cat-lipcare",
      name: "Lip Care",
      count: 22,
      img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80",
      desc: "Overnight sleeping masks & tinted lip butters",
      bg: "#FAECE4",
      mediaBg: "#FFF8F3"
    },
    {
      id: "cat-facemasks",
      name: "Face Masks",
      count: 34,
      img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80",
      desc: "Bio-cellulose sheets, clay purifiers & peeling gels",
      bg: "#F6E3E6",
      mediaBg: "#FFF5F7"
    }
  ],

  // 7 Skin Concerns (Section 6)
  concerns: [
    {
      id: "concern-acne",
      name: "Acne & Breakouts",
      icon: "🍃",
      img: "https://images.unsplash.com/photo-1512290900672-1f55b93565f4?auto=format&fit=crop&w=600&q=80",
      actives: ["Salicylic Acid (BHA)", "Centella Asiatica", "Tea Tree Oil"],
      productCount: 42
    },
    {
      id: "concern-dryness",
      name: "Dryness & Dehydration",
      icon: "💧",
      img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80",
      actives: ["Hyaluronic Acid", "Ceramides NP", "Glycerin"],
      productCount: 58
    },
    {
      id: "concern-pigmentation",
      name: "Pigmentation & Dark Spots",
      icon: "✨",
      img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      actives: ["Alpha Arbutin", "Tranexamic Acid", "Vitamin C"],
      productCount: 36
    },
    {
      id: "concern-uneven",
      name: "Uneven Skin Tone",
      icon: "🌸",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
      actives: ["Niacinamide", "Rice Ferment", "AHA Glycolic"],
      productCount: 48
    },
    {
      id: "concern-dullness",
      name: "Dullness & Lack of Glow",
      icon: "☀️",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
      actives: ["L-Ascorbic Acid", "Ferulic Acid", "Ginseng Extract"],
      productCount: 39
    },
    {
      id: "concern-sensitive",
      name: "Sensitive & Reactive Skin",
      icon: "🛡️",
      img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
      actives: ["Oat Beta-Glucan", "Allantoin", "Madecassoside"],
      productCount: 31
    },
    {
      id: "concern-aging",
      name: "Fine Lines & Firmness",
      icon: "⏳",
      img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=600&q=80",
      actives: ["Encapsulated Retinoid", "Copper Peptides", "Ectoin"],
      productCount: 45
    }
  ],

  // Multi-Brand Products Catalog (Section 5 Bestsellers, Shop, PDP, Routine, Dossier)
  products: [
    {
      id: "prod-cosrx-snail",
      brandId: "brand-cosrx",
      brandName: "COSRX",
      name: "Advanced Snail 96 Mucin Power Essence",
      category: "Serums & Essences",
      subtitle: "96.3% Filtered Snail Secretion Filtrate for Glass-Skin Plumping",
      price: 24,
      originalPrice: 28,
      discount: "14% OFF",
      rating: 4.9,
      reviewsCount: 1420,
      sizes: ["50ml", "100ml"],
      selectedSize: "100ml",
      skinTypes: ["Dry", "Dehydrated", "Sensitive", "Combination", "Normal"],
      concerns: ["Dryness & Dehydration", "Dullness & Lack of Glow", "Acne & Breakouts"],
      actives: ["96.3% Snail Secretion Filtrate", "Sodium Hyaluronate", "Panthenol"],
      badge: "Marketplace #1 Bestseller",
      image: "assets/images/new-arrivals/cosrx-clouds.jpg",
      gallery: [
        "assets/images/new-arrivals/cosrx-clouds.jpg",
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Formulated with 96.3% skin-mimetic snail secretion filtrate, this lightweight essence repairs compromised moisture barriers, fades acne scars, and infuses deep hydration without heaviness.",
      benefits: [
        "Boosts cellular repair and restores dehydrated skin barriers",
        "Imparts a luminous glass-skin glow with zero sticky residue",
        "Hypoallergenic formulation tested on ultra-sensitive complexions",
        "Soothes redness and promotes uniform moisture retention"
      ],
      howToUse: "After cleansing and toning, dispense 2 pumps onto clean palms. Gently pat across the face and neck until fully absorbed. Follow with moisturizer.",
      fullIngredients: ["Snail Secretion Filtrate", "Betaine", "Butylene Glycol", "1,2-Hexanediol", "Sodium Hyaluronate", "Panthenol", "Arginine", "Allantoin", "Ethyl Hexanediol", "Sodium Polyacrylate", "Carbomer", "Phenoxyethanol"],
      collection: ["korean-skincare", "daily-skincare-essentials", "premium-offers"],
      routineStep: "Serum / Essence",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-ordinary-niacinamide",
      brandId: "brand-ordinary",
      brandName: "The Ordinary",
      name: "Niacinamide 10% + Zinc 1% Dermal Clarifier",
      category: "Serums & Essences",
      subtitle: "High-Strength Vitamin and Mineral Blemish Formula",
      price: 10,
      originalPrice: 12,
      discount: "17% OFF",
      rating: 4.85,
      reviewsCount: 5210,
      sizes: ["30ml", "60ml"],
      selectedSize: "30ml",
      skinTypes: ["Oily", "Combination", "Acne-Prone", "Normal"],
      concerns: ["Acne & Breakouts", "Uneven Skin Tone", "Dullness & Lack of Glow"],
      actives: ["10% Niacinamide (Vitamin B3)", "1% Zinc PCA"],
      badge: "Pore Clarifier",
      image: "assets/images/new-arrivals/ordinary-podium.jpg",
      gallery: [
        "assets/images/new-arrivals/ordinary-podium.jpg",
        "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"
      ],
      description: "A potent serum combining high-potency Vitamin B3 with sebum-balancing Zinc PCA to diminish surface blemishes, regulate excess sebum production, and visibly refine pore congestion.",
      benefits: [
        "Visibly regulates midday oil production without overdrying",
        "Reduces appearance of enlarged pores and textural congestion",
        "Improves skin brightness and supports lipid barrier resilience",
        "Cruelty-free, vegan, alcohol-free, and silicone-free formula"
      ],
      howToUse: "Apply a few drops across the face morning and evening before heavier creams. Avoid simultaneous application of pure Vitamin C (L-Ascorbic Acid).",
      fullIngredients: ["Aqua (Water)", "Niacinamide", "Pentylene Glycol", "Zinc PCA", "Dimethyl Isosorbide", "Tamarindus Indica Seed Gum", "Xanthan Gum", "Isoceteth-20", "Ethoxydiglycol", "Phenoxyethanol", "Chlorphenesin"],
      collection: ["acne-care", "daily-skincare-essentials", "skincare-starter-kit"],
      routineStep: "Serum",
      inStock: true,
      isNew: true
    },
    {
      id: "prod-laneige-cream",
      brandId: "brand-laneige",
      brandName: "Laneige",
      name: "Water Bank Blue Hyaluronic Cream Barrier Moisture",
      category: "Moisturizers",
      subtitle: "Micro-Sized Blue Hyaluronic Acid 100-Hour Barrier Hydration",
      price: 40,
      originalPrice: 45,
      discount: "11% OFF",
      rating: 4.89,
      reviewsCount: 1750,
      sizes: ["50ml"],
      selectedSize: "50ml",
      skinTypes: ["Normal", "Dry", "Sensitive", "Dehydrated"],
      concerns: ["Dryness & Dehydration", "Dullness & Lack of Glow", "Fine Lines & Firmness"],
      actives: ["Blue Hyaluronic Acid", "Ceramide NP", "Beta-Glucan"],
      badge: "Barrier Fortifier",
      image: "assets/images/new-arrivals/laneige-floral.jpg",
      gallery: [
        "assets/images/new-arrivals/laneige-floral.jpg",
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Infused with bio-fermented Blue Hyaluronic Acid that is 1/2000th the size of standard hyaluronic molecules, this cushiony barrier cream penetrates deeply to deliver 100-hour moisture cushioning.",
      benefits: [
        "Clinically proven 100-hour continuous moisture retention",
        "Strengthens compromised skin barriers against environmental stressors",
        "Melts effortlessly with a soothing velvety hydration finish",
        "Dermatologist-tested and suitable for sensitized complexions"
      ],
      howToUse: "Apply evenly to face and neck as the final moisturizing step in your morning and evening skincare routine.",
      fullIngredients: ["Water / Aqua", "Butylene Glycol", "Glycerin", "Squalane", "Sucrose Polystearate", "Pentaerythrityl Tetraethylhexanoate", "Dimethicone", "Ceramide NP", "Hydrolyzed Hyaluronic Acid", "Beta-Glucan", "Tocopherol"],
      collection: ["korean-skincare", "daily-skincare-essentials", "premium-offers", "hydration-essentials"],
      routineStep: "Moisturizer",
      inStock: true,
      isNew: true
    },
    {
      id: "prod-cerave-cleanser",
      brandId: "brand-cerave",
      brandName: "CeraVe",
      name: "Hydrating Facial Cleanser with 3 Essential Ceramides",
      category: "Face Cleansers",
      subtitle: "Non-Foaming Gentle Lotion Cleanser for Normal to Dry Skin",
      price: 15,
      originalPrice: 18,
      discount: "17% OFF",
      rating: 4.91,
      reviewsCount: 3890,
      sizes: ["237ml", "473ml"],
      selectedSize: "237ml",
      skinTypes: ["Dry", "Normal", "Sensitive"],
      concerns: ["Dryness & Dehydration", "Sensitive & Reactive Skin"],
      actives: ["Ceramides 1, 3, 6-II", "Hyaluronic Acid", "MVE Delivery Technology"],
      badge: "Derm Approved",
      image: "assets/images/new-arrivals/cerave-studio.jpg",
      gallery: [
        "assets/images/new-arrivals/cerave-studio.jpg",
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Developed with dermatologists, this unique non-comedogenic lotion cleanses, hydrates, and helps restore the protective skin barrier with 3 essential ceramides and moisture-locking hyaluronic acid.",
      benefits: [
        "Cleanses thoroughly without disrupting the natural skin barrier",
        "Patented MVE technology releases restorative ceramides over 24 hours",
        "Accepted by the National Eczema Association",
        "Fragrance-free, soap-free, and non-drying formulation"
      ],
      howToUse: "Wet skin with lukewarm water. Massage cleanser into skin in a gentle, circular motion. Rinse thoroughly and pat dry with a soft towel.",
      fullIngredients: ["Aqua / Water", "Glycerin", "Cetearyl Alcohol", "Peg-40 Stearate", "Stearyl Alcohol", "Potassium Phosphate", "Ceramide NP", "Ceramide AP", "Ceramide EOP", "Carbomer", "Glyceryl Stearate", "Sodium Lauroyl Lactylate", "Hyaluronic Acid", "Cholesterol", "Phenoxyethanol"],
      collection: ["sensitive-skin-care", "daily-skincare-essentials", "skincare-starter-kit", "hydration-essentials"],
      routineStep: "Cleanser",
      inStock: true,
      isNew: true
    },
    {
      id: "prod-minimalist-nia",
      brandId: "brand-minimalist",
      brandName: "Minimalist",
      name: "10% Niacinamide Serum with Zinc & EUK-134",
      category: "Serums & Essences",
      subtitle: "Clinical Grade Pure Active Serum for Blemishes & Dark Spots",
      price: 10,
      originalPrice: 12,
      discount: "17% OFF",
      rating: 4.87,
      reviewsCount: 1980,
      sizes: ["30ml"],
      selectedSize: "30ml",
      skinTypes: ["Oily", "Combination", "Acne-Prone"],
      concerns: ["Pigmentation & Dark Spots", "Acne & Breakouts", "Uneven Skin Tone"],
      actives: ["10% Niacinamide", "1% Zinc PCA", "EUK-134 Antioxidant"],
      badge: "Clean Active",
      image: "assets/images/new-arrivals/minimalist-clouds.jpg",
      gallery: [
        "assets/images/new-arrivals/minimalist-clouds.jpg",
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"
      ],
      description: "A soothing, lightweight daily serum formulated with 10% pure Vitamin B3 (Niacinamide) and Zinc PCA that fades acne marks, minimizes dark spots, and fortifies lipid barrier integrity.",
      benefits: [
        "Formulated with EUK-134 to scavenge free radicals and protect skin cells",
        "Reduces hyperpigmentation and post-inflammatory erythema",
        "Lightweight aloe-based delivery with non-sticky absorption",
        "Fragrance-free, dye-free, and essential oil-free"
      ],
      howToUse: "Apply 2-3 drops after cleansing and hydrating with toner. Gently spread over entire face. Use twice daily for optimal radiance.",
      fullIngredients: ["Aloe Barbadensis Leaf Juice", "Niacinamide", "Dimethyl Isosorbide", "Propanediol", "Ethoxydiglycol", "Zinc PCA", "Phenoxyethanol", "Ethylhexylglycerin", "Hydroxyethylcellulose", "EUK-134"],
      collection: ["acne-care", "daily-skincare-essentials"],
      routineStep: "Serum",
      inStock: true,
      isNew: true
    },
    {
      id: "prod-cetaphil-cleanser",
      brandId: "brand-cetaphil",
      brandName: "Cetaphil",
      name: "Gentle Skin Cleanser Hydrating Formula",
      category: "Face Cleansers",
      subtitle: "Clinically Tested Formula with Hydrating Glycerin & Vitamin B5",
      price: 14,
      originalPrice: 16,
      discount: "12% OFF",
      rating: 4.86,
      reviewsCount: 2450,
      sizes: ["250ml", "500ml"],
      selectedSize: "250ml",
      skinTypes: ["Sensitive", "Dry", "Normal"],
      concerns: ["Sensitive & Reactive Skin", "Dryness & Dehydration"],
      actives: ["Niacinamide", "Panthenol (Vitamin B5)", "Hydrating Glycerin"],
      badge: "Gentle Hero",
      image: "assets/images/new-arrivals/cetaphil-podium.jpg",
      gallery: [
        "assets/images/new-arrivals/cetaphil-podium.jpg",
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80"
      ],
      description: "This creamy formula is clinically proven to provide continuous hydration to protect against dryness. Formulated with dermatologist-backed blend of Vitamin B3, Vitamin B5, and hydrating glycerin.",
      benefits: [
        "Defends against 5 signs of skin sensitivity including dryness and tightness",
        "Can be used with or without water for ultra-delicate skin",
        "Paraben-free, sulfate-free, hypoallergenic, and non-comedogenic",
        "Maintains natural skin microbiome equilibrium"
      ],
      howToUse: "Directions for use with water: Apply to skin and rub gently. Rinse. Directions for use without water: Apply a liberal amount and rub gently. Remove excess with a soft cloth.",
      fullIngredients: ["Water", "Glycerin", "Cetearyl Alcohol", "Panthenol", "Niacinamide", "Pantolactone", "Xanthan Gum", "Sodium Cocoyl Isethionate", "Sodium Benzoate", "Citric Acid"],
      collection: ["sensitive-skin-care", "daily-skincare-essentials", "skincare-starter-kit", "hydration-essentials"],
      routineStep: "Cleanser",
      inStock: true,
      isNew: true
    },
    {
      id: "prod-boj-sun",
      brandId: "brand-boj",
      brandName: "Beauty of Joseon",
      name: "Relief Sun: Rice + Probiotics SPF 50+ PA++++",
      category: "Sunscreens (SPF)",
      subtitle: "Hydrating Chemical Sunscreen with 30% Rice Extract & Grain Probiotics",
      price: 18,
      originalPrice: 20,
      discount: "10% OFF",
      rating: 4.95,
      reviewsCount: 2890,
      sizes: ["50ml"],
      selectedSize: "50ml",
      skinTypes: ["Combination", "Dry", "Sensitive", "Normal"],
      concerns: ["Dryness & Dehydration", "Sensitive & Reactive Skin", "Dullness & Lack of Glow"],
      actives: ["30% Fermented Rice Extract", "Grain Probiotic Complex", "Niacinamide"],
      badge: "Viral Cult Favorite",
      subcategory: "Sunscreens",
      productType: "Chemical Sunscreen",
      image: "assets/images/products/skin/boj-relief-sun.jpg",
      gallery: [
        "assets/images/products/skin/boj-relief-sun.jpg"
      ],
      description: "An organic sunscreen featuring 30% rice extract and fermented grain probiotics that infuses skin with moisture and nutrients while providing broad-spectrum UV protection without any white cast.",
      benefits: [
        "Lightweight cream texture finishes like a moisturizing day cream",
        "Leaves skin with a natural dewy glow with zero white residue",
        "Fermented grain probiotics reinforce the skin's moisture mantle",
        "Certified SPF 50+ PA++++ by independent labs in Korea and Spain"
      ],
      howToUse: "At the last step of morning skincare, evenly spread a generous amount over areas prone to sun exposure.",
      fullIngredients: ["Water", "Oryza Sativa (Rice) Extract (30%)", "Dibutyl Adipate", "Propanediol", "Diethylamino Hydroxybenzoyl Hexyl Benzoate", "Polymethylsilsesquioxane", "Ethylhexyl Triazone", "Niacinamide", "Methylene Bis-benzotriazolyl Tetramethylbutylphenol", "Coco-caprylate/Caprate", "Caprylyl Methicone", "Diethylhexyl Butamido Triazone", "Glycerin", "Butylene Glycol", "Oryza Sativa (Rice) Germ Extract", "Camellia Sinensis Leaf Extract", "Lactobacillus/Pumpkin Ferment Extract"],
      collection: ["korean-skincare", "summer-skincare", "daily-skincare-essentials"],
      routineStep: "Sunscreen",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-paula-bha",
      brandId: "brand-paula",
      brandName: "Paula's Choice",
      name: "Skin Perfecting 2% BHA Liquid Exfoliant",
      category: "Toners & Mists",
      subtitle: "Salicylic Acid Pore Clarifier with Green Tea Antioxidants",
      price: 35,
      originalPrice: 38,
      discount: "8% OFF",
      rating: 4.92,
      reviewsCount: 4210,
      sizes: ["30ml", "118ml"],
      selectedSize: "118ml",
      skinTypes: ["Oily", "Combination", "Acne-Prone"],
      concerns: ["Acne & Breakouts", "Uneven Skin Tone", "Dullness & Lack of Glow"],
      actives: ["2% Salicylic Acid (BHA)", "Green Tea Extract", "Methylpropanediol"],
      badge: "Dermatologist Pick",
      subcategory: "Exfoliators",
      productType: "BHA Liquid Exfoliant",
      image: "assets/images/products/skin/paula-choice-bha.jpg",
      gallery: [
        "assets/images/products/skin/paula-choice-bha.jpg"
      ],
      description: "A global cult favorite that dissolves built-up dead skin cells inside the pore lining while soothing redness with green tea, leaving skin visibly smoother and clearer.",
      benefits: [
        "Unclogs pores and minimizes enlarged pore appearance",
        "Fades post-breakout discoloration and smooths fine texture",
        "Clinically non-abrasive liquid exfoliant gentle enough for daily use",
        "Fragrance-free and paraben-free formulation"
      ],
      howToUse: "Gently apply using fingers or a cotton pad over entire face and neck after cleansing and toning. Do not rinse. Start by applying every other day and note skin response.",
      fullIngredients: ["Water (Aqua)", "Methylpropanediol", "Butylene Glycol", "Salicylic Acid", "Polysorbate 20", "Camellia Sinensis (Green Tea) Leaf Extract", "Sodium Hydroxide", "Tetrasodium EDTA"],
      collection: ["acne-care", "daily-skincare-essentials"],
      routineStep: "Toner / Exfoliant",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-laneige-lip",
      brandId: "brand-laneige",
      brandName: "Laneige",
      name: "Lip Sleeping Mask Intense Hydration — Berry",
      category: "Lip Care",
      subtitle: "Vitamin C & Moisture Wrap Antioxidant Berry Complex",
      price: 24,
      originalPrice: 24,
      discount: null,
      rating: 4.9,
      reviewsCount: 3120,
      sizes: ["20g"],
      selectedSize: "20g",
      skinTypes: ["All Skin Types", "Dry", "Dehydrated"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Berry Fruit Complex", "Murumuru Butter", "Vitamin C"],
      badge: "Award Winner",
      subcategory: "Overnight Lip Care",
      productType: "Sleeping Lip Mask",
      image: "assets/images/products/lip-care/laneige-lip-mask.jpg",
      gallery: [
        "assets/images/products/lip-care/laneige-lip-mask.jpg"
      ],
      description: "An overnight leave-on lip mask that delivers intense moisture and antioxidants while you sleep, melting dead skin flakes to reveal soft, baby-smooth lips in the morning.",
      benefits: [
        "Moisture Wrap technology forms a protective film over lips to lock in hydration",
        "Infused with vitamin C-rich Berry Fruit Complex to nourish delicate lip skin",
        "Sweet, delicate berry scent adds luxury to your bedtime ritual",
        "Comes with a convenient hygienic applicator wand"
      ],
      howToUse: "Before going to bed in the evening, apply an adequate amount on the lips using the built-in spatula. The next morning, gently wipe the lips clean with tissue or cotton pad.",
      fullIngredients: ["Diisostearyl Malate", "Hydrogenated Polyisobutene", "Phytosteryl/Isostearyl/Cetyl/Stearyl/Behenyl Dimer Dilinoleate", "Hydrogenated Poly(C6-14 Olefin)", "Polybutene", "Microcrystalline Wax", "Shea Butter", "Synthetic Wax", "Candelilla Wax", "Sucrose Tetrastearate Triacetate", "Murumuru Seed Butter"],
      collection: ["korean-skincare", "bridal-glow"],
      routineStep: "Night Lip Care",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-drjart-ceramide",
      brandId: "brand-drjart",
      brandName: "Dr. Jart+",
      name: "Ceramidin Skin Barrier Moisturizing Cream",
      category: "Moisturizers",
      subtitle: "5-Cera Complex + Panthenol Dermal Barrier Shield",
      price: 48,
      originalPrice: 52,
      discount: "8% OFF",
      rating: 4.91,
      reviewsCount: 1650,
      sizes: ["50ml"],
      selectedSize: "50ml",
      skinTypes: ["Dry", "Very Dry", "Sensitive", "Compromised"],
      concerns: ["Dryness & Dehydration", "Sensitive & Reactive Skin", "Fine Lines & Firmness"],
      actives: ["5-Ceramide Complex", "Panthenol", "Bifida Ferment Lysate"],
      badge: "Barrier Rescue",
      subcategory: "Moisturizers",
      productType: "Barrier Cream",
      image: "assets/images/products/skin/drjart-ceramidin.jpg",
      gallery: [
        "assets/images/products/skin/drjart-ceramidin.jpg"
      ],
      description: "A deeply nourishing moisturizing cream powered by 5 essential ceramides and panthenol that instantly reinforces the skin's barrier and protects against moisture loss.",
      benefits: [
        "Strengthens moisture barrier by +75% after one application",
        "Rich, velvety texture melts seamlessly without greasy residue",
        "Clinically tested on sensitized skin experiencing extreme dryness",
        "Formulated without parabens, sulfates, or artificial fragrances"
      ],
      howToUse: "Warm a pea-sized amount between clean hands and press gently into cleansed, toned skin morning and evening.",
      fullIngredients: ["Aqua", "Glycerin", "Dipropylene Glycol", "Cetearyl Alcohol", "Caprylic/Capric Triglyceride", "Hydrogenated Poly(C6-14 Olefin)", "Ceramide NP", "Ceramide AS", "Ceramide AP", "Ceramide NS", "Ceramide EOP", "Panthenol", "Bifida Ferment Lysate", "Tocopherol"],
      collection: ["korean-skincare", "sensitive-skin-care"],
      routineStep: "Moisturizer",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-klairs-toner",
      brandId: "brand-klairs",
      brandName: "Dear, Klairs",
      name: "Supple Preparation Unscented Facial Toner",
      category: "Toners & Mists",
      subtitle: "Essential Oil-Free Deep Hydrating Phyto-Mucin Toner",
      price: 22,
      originalPrice: 24,
      discount: "8% OFF",
      rating: 4.9,
      reviewsCount: 2190,
      sizes: ["180ml"],
      selectedSize: "180ml",
      skinTypes: ["Sensitive", "Dry", "Combination", "Normal"],
      concerns: ["Dryness & Dehydration", "Sensitive & Reactive Skin"],
      actives: ["Centella Asiatica Extract", "Beta-Glucan", "Lipidure-PMB"],
      badge: "Sensitive Choice",
      subcategory: "Toners",
      productType: "Hydrating Toner",
      image: "assets/images/products/skin/klairs-supple-toner.jpg",
      gallery: [
        "assets/images/products/skin/klairs-supple-toner.jpg"
      ],
      description: "A soothing, fragrance-free toner formulated with a blend of botanical extracts and deeply hydrating hyaluronic acid to balance the skin's optimal pH level and prep for treatment.",
      benefits: [
        "Optimal pH 5.5 formulation respects delicate barrier mantle",
        "Essential oil-free formulation formulated for fragrance-sensitive skin",
        "Enhances absorption of serums and moisturizers",
        "Certified Vegan by the UK Vegan Society"
      ],
      howToUse: "After cleansing, dispense into palms and gently pat into skin. Multiple layers may be applied for dehydrated skin ('7-skin method').",
      fullIngredients: ["Water", "Butylene Glycol", "Dimethyl Sulfone", "Betaine", "Caprylic/Capric Triglyceride", "Natrium Hyaluronate", "Centella Asiatica Extract", "Polyquaternium-51", "Chlorphenesin", "Tocopheryl Acetate", "Carbomer", "Panthenol", "Arginine", "Luffa Cylindrica Fruit Extract"],
      collection: ["korean-skincare", "sensitive-skin-care", "daily-skincare-essentials"],
      routineStep: "Toner",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-caudalie-serum",
      brandId: "brand-caudalie",
      brandName: "Caudalie",
      name: "Vinoperfect Radiance Dark Spot Serum",
      category: "Serums & Essences",
      subtitle: "Patented Viniferine Dark Spot Corrector (62x More Potent Than Vitamin C)",
      price: 79,
      originalPrice: 85,
      discount: "7% OFF",
      rating: 4.93,
      reviewsCount: 3100,
      sizes: ["30ml", "50ml"],
      selectedSize: "30ml",
      skinTypes: ["All Skin Types", "Sensitive", "Uneven"],
      concerns: ["Pigmentation & Dark Spots", "Uneven Skin Tone", "Dullness & Lack of Glow"],
      actives: ["Patented Viniferine (Grape Vine Sap)", "Olive Squalane", "Organic Grape Water"],
      badge: "Iconic Radiance",
      subcategory: "Serums & Essences",
      productType: "Dark Spot Serum",
      naturalOrganic: true,
      image: "assets/images/campaign/skincare-campaign-banner.jpg",
      gallery: [
        "assets/images/campaign/skincare-campaign-banner.jpg",
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
      ],
      description: "An iconic brightening serum that diminishes the look of dark spots from acne, sun damage, and melasma while evening skin tone. Suitable for even the most sensitive skin types.",
      benefits: [
        "Clinically proven 62x more effective than synthetic vitamin C at brightening",
        "Non-photosensitizing formula safe for daytime use under sun protection",
        "Oil-free, non-comedogenic, and 98% natural origin ingredients",
        "Visible reduction in spot intensity in just 4 weeks"
      ],
      howToUse: "Apply morning and evening to face, neck, and décolleté before your moisturizer. Safe for daily use year-round.",
      fullIngredients: ["Aqua/Water/Eau", "Butylene Glycol", "Glycerin", "Cococaprylate/Caprate", "Squalane", "Palmitoyl Grapevine Shoot Extract", "Polyglyceryl-3 Cocoate", "Propanediol", "Potassium Cetyl Phosphate", "Caprylyl Glycol", "Acrylates/C10-30 Alkyl Acrylate Crosspolymer", "Potassium Sorbate", "Tocopheryl Acetate", "Xanthan Gum", "Sodium Hydroxide", "Sodium Phytate"],
      collection: ["daily-skincare-essentials", "bridal-glow", "premium-offers"],
      routineStep: "Treatment Serum",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-vilvah-milk",
      brandId: "brand-vilvah",
      brandName: "Vilvah Store",
      name: "Milk Drops Barrier Restorative Face Serum",
      category: "Serums & Essences",
      subtitle: "Farm-Fresh Goat Milk Lipids & Plant Bakuchiol Formula",
      price: 28,
      originalPrice: 32,
      discount: "12% OFF",
      rating: 4.85,
      reviewsCount: 890,
      sizes: ["30ml"],
      selectedSize: "30ml",
      skinTypes: ["Dry", "Sensitive", "Normal", "Dull"],
      concerns: ["Dryness & Dehydration", "Dullness & Lack of Glow", "Fine Lines & Firmness"],
      actives: ["Fresh Goat Milk Lipids", "Bakuchiol", "Plant Squalane"],
      badge: "Farm to Face",
      subcategory: "Serums & Essences",
      productType: "Barrier Face Serum",
      naturalOrganic: true,
      image: "assets/images/products/skin/vilvah-milk-drops.jpg",
      gallery: [
        "assets/images/products/skin/vilvah-milk-drops.jpg"
      ],
      description: "Rich in lactic acid and essential fatty acids, farm-fresh goat milk pairs with plant bakuchiol to nourish the acid mantle, gently exfoliate, and promote plump bounce.",
      benefits: [
        "Natural lactic acid clarifies dead surface cells gently",
        "Plant bakuchiol supports natural collagen without retinol irritation",
        "Restores natural skin biome and smooths rough patches",
        "Sustainable farm-sourced ingredients with minimal processing"
      ],
      howToUse: "Dispense 3-4 drops onto damp skin after cleansing and toning. Gently press into skin until absorbed.",
      fullIngredients: ["Goat Milk Extract", "Olive Squalane", "Bakuchiol", "Sodium Hyaluronate", "Glycerin", "Allantoin", "Tocopherol", "Phenoxyethanol"],
      collection: ["sensitive-skin-care"],
      routineStep: "Serum",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-drjart-mask",
      brandId: "brand-drjart",
      brandName: "Dr. Jart+",
      name: "Dermask Water Jet Vital Hydra Solution Sheet Mask",
      category: "Face Masks",
      subtitle: "Cellulose Sheet Mask with Oligo-Hyaluronic Acid & Algae Extracts",
      price: 6,
      originalPrice: 7,
      discount: "14% OFF",
      rating: 4.88,
      reviewsCount: 940,
      sizes: ["1 Sheet (25g)", "Box of 5"],
      selectedSize: "1 Sheet (25g)",
      skinTypes: ["All Skin Types", "Dry", "Dehydrated"],
      concerns: ["Dryness & Dehydration", "Dullness & Lack of Glow"],
      actives: ["Oligo-Hyaluronic Acid", "Algae Extract", "Xylitol"],
      badge: "SOS Hydration",
      subcategory: "Face Masks",
      productType: "Hydrating Sheet Mask",
      image: "assets/images/products/skin/drjart-vital-hydra-mask.jpg",
      gallery: [
        "assets/images/products/skin/drjart-vital-hydra-mask.jpg"
      ],
      description: "A fine cellulose fiber sheet mask that delivers a potent shot of low-molecular hyaluronic acid and sea algae into dry, parched skin for an instant plumping treatment.",
      benefits: [
        "Microfiber sheet adheres like a second skin for maximum serum delivery",
        "Instantly replenishes dermal water reservoirs in 15 minutes",
        "Ideal pre-event glow treatment or post-flight rescue",
        "Dermatologist tested and hypoallergenic"
      ],
      howToUse: "Cleanse and apply toner. Unfold mask and apply to face. Leave on for 15-20 minutes. Remove and pat remaining serum into skin.",
      fullIngredients: ["Water", "Glycerin", "Butylene Glycol", "Alcohol", "Panthenol", "Betaine", "Xylitylglucoside", "Anhydroxylitol", "Xylitol", "Hydrolyzed Hyaluronic Acid", "Algae Extract", "Laminaria Japonica Extract"],
      collection: ["korean-skincare", "bridal-glow"],
      routineStep: "Face Mask",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-boj-eye",
      brandId: "brand-boj",
      brandName: "Beauty of Joseon",
      name: "Revive Eye Serum : Ginseng + Retinal",
      category: "Eye Care",
      subtitle: "10% Ginseng Root Extract + 2% Retinal Liposome Wrinkle Defense",
      price: 17,
      originalPrice: 19,
      discount: "10% OFF",
      rating: 4.92,
      reviewsCount: 1840,
      sizes: ["30ml"],
      selectedSize: "30ml",
      skinTypes: ["All Skin Types", "Mature", "Sensitive"],
      concerns: ["Fine Lines & Firmness", "Dullness & Lack of Glow", "Pigmentation & Dark Spots"],
      actives: ["10% Panax Ginseng Root Extract", "2% Retinal Liposome", "Niacinamide"],
      badge: "Clinical Retinal",
      subcategory: "Eye Serums",
      productType: "Retinal Eye Serum",
      image: "assets/images/products/eye-care/boj-revive-eye.webp",
      gallery: [
        "assets/images/products/eye-care/boj-revive-eye.webp"
      ],
      description: "Formulated with stabilized liposomal retinal (which converts faster than retinol with less irritation) and ginseng root saponins to improve fine lines and puffiness around delicate orbital contours.",
      benefits: [
        "Stabilized liposomal retinal smooths fine under-eye lines rapidly",
        "Rich saponins in Panax Ginseng energize microcirculation to brighten dark circles",
        "Silky lotion texture absorbs quickly without causing milia",
        "Safe for sensitive skin around the eyes"
      ],
      howToUse: "After toning, pump 1-2 times and gently tap around the orbital bone morning and evening.",
      fullIngredients: ["Panax Ginseng Root Extract", "Water", "Glycerin", "Dipropylene Glycol", "Caprylic/Capric Triglyceride", "1,2-Hexanediol", "Pentaerythrityl Tetraethylhexanoate", "Niacinamide", "Retinal", "Macadamia Ternifolia Seed Oil", "Ceramide NP", "Cholesterol"],
      collection: ["korean-skincare", "daily-skincare-essentials"],
      routineStep: "Eye Care",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-foxtale-vitc",
      brandId: "brand-foxtale",
      brandName: "Foxtale",
      name: "Vitamin C Face Serum",
      category: "Serums & Essences",
      subtitle: "15% L-Ascorbic Acid & Vitamin E Radiance Elixir",
      price: 16,
      originalPrice: 19,
      discount: "15% OFF",
      rating: 4.88,
      reviewsCount: 920,
      sizes: ["30ml"],
      selectedSize: "30ml",
      skinTypes: ["All Skin Types", "Combination", "Oily", "Normal"],
      concerns: ["Dullness & Lack of Glow", "Pigmentation & Dark Spots", "Uneven Texture"],
      actives: ["15% L-Ascorbic Acid", "1% Tocopherol (Vitamin E)", "Dicaprylyl Carbonate"],
      badge: "Glow Booster",
      image: "assets/images/new-arrivals/foxtale-vitc.jpg",
      gallery: [
        "assets/images/new-arrivals/foxtale-vitc.jpg",
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80"
      ],
      description: "A fast-absorbing 15% Vitamin C formulation stabilized with pure Vitamin E to visibly brighten dull skin, fade stubborn hyperpigmentation, and protect against UV-induced free radicals.",
      benefits: [
        "Visibly illuminates dull complexion in just 2 weeks",
        "Dual antioxidant synergy of pure Vitamin C and Vitamin E",
        "Non-sticky, lightweight fluid texture suitable for daily morning use",
        "Stabilized against oxidation for long-lasting potency"
      ],
      howToUse: "Apply 2-3 drops onto clean, dry skin in the morning before moisturizer and sunscreen.",
      fullIngredients: ["Aqua", "L-Ascorbic Acid", "Ethoxydiglycol", "Propanediol", "Tocopherol", "Ferulic Acid", "Sodium Hyaluronate", "Phenoxyethanol", "Ethylhexylglycerin"],
      collection: ["daily-skincare-essentials"],
      routineStep: "Treatment Serum",
      inStock: true,
      isNew: true
    },
    {
      id: "prod-dermaco-vitc",
      brandId: "brand-dermaco",
      brandName: "The Derma Co.",
      name: "10% Vitamin C Face Serum",
      category: "Serums & Essences",
      subtitle: "10% Vitamin C + 5% Niacinamide & Hyaluronic Acid Formula",
      price: 14,
      originalPrice: 18,
      discount: "22% OFF",
      rating: 4.85,
      reviewsCount: 1150,
      sizes: ["30ml"],
      selectedSize: "30ml",
      skinTypes: ["All Skin Types", "Sensitive", "Acne-Prone"],
      concerns: ["Pigmentation & Dark Spots", "Acne Marks", "Dullness & Lack of Glow"],
      actives: ["10% 3-O-Ethyl Ascorbic Acid", "5% Niacinamide", "Hyaluronic Acid"],
      badge: "Derm Approved",
      image: "assets/images/new-arrivals/dermaco-vitc.jpg",
      gallery: [
        "assets/images/new-arrivals/dermaco-vitc.jpg",
        "assets/images/spotlight-brands/products/the-derma-co-hero.png",
        "assets/images/spotlight-brands/products/the-derma-co-supporting.png"
      ],
      description: "Designed by dermatologists, this 10% Vitamin C and 5% Niacinamide dual serum targets post-acne marks, brightens dark patches, and strengthens the dermal barrier without tingling or redness.",
      benefits: [
        "Fades blemishes and post-inflammatory dark marks gently",
        "Niacinamide tightens visible pores and regulates excess sebum",
        "Hyaluronic acid delivers continuous dermal hydration",
        "Fragrance-free and safe for sensitive and acne-prone skin"
      ],
      howToUse: "Dispense 3-4 drops and gently massage across cleansed face and neck until absorbed.",
      fullIngredients: ["Purified Water", "3-O-Ethyl Ascorbic Acid", "Niacinamide", "Sodium Hyaluronate", "Centella Asiatica Extract", "Ferulic Acid", "Glycerin", "Allantoin", "Phenoxyethanol"],
      collection: ["daily-skincare-essentials", "premium-offers"],
      routineStep: "Treatment Serum",
      inStock: true,
      isNew: true
    },
    {
      id: "prod-plum-moisturizer",
      brandId: "brand-plum",
      brandName: "Plum",
      name: "Green Tea Oil-Free Moisturizer",
      category: "Moisturizers",
      subtitle: "Oil-Free Lightweight Gel with Green Tea, Niacinamide & HA",
      price: 12,
      originalPrice: 15,
      discount: "20% OFF",
      rating: 4.89,
      reviewsCount: 1380,
      sizes: ["50ml"],
      selectedSize: "50ml",
      skinTypes: ["Oily", "Acne-Prone", "Combination"],
      concerns: ["Acne & Breakouts", "Excess Sebum", "Uneven Texture"],
      actives: ["Green Tea Extract", "Niacinamide", "Sodium Hyaluronate"],
      badge: "Clean Beauty",
      image: "assets/images/new-arrivals/plum-moisturizer.jpg",
      gallery: [
        "assets/images/new-arrivals/plum-moisturizer.jpg",
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80"
      ],
      description: "A weightless, 100% vegan, oil-free moisturizer formulated with antioxidant-rich green tea extract and calming niacinamide to control excess oil and combat blemishes while locking in 24-hour hydration.",
      benefits: [
        "100% oil-free matte finish that never feels greasy or heavy",
        "Green tea polyphenols fight acne-causing bacteria and soothe inflammation",
        "Niacinamide refines enlarged pores and balances moisture levels",
        "Non-comedogenic formula won't clog delicate pores"
      ],
      howToUse: "Dot across cleansed face and neck, then massage gently upward until completely absorbed.",
      fullIngredients: ["Aqua", "Camellia Sinensis (Green Tea) Leaf Extract", "Niacinamide", "Glycerin", "Sodium Hyaluronate", "Betaine", "Carbomer", "Squalane", "Phenoxyethanol", "Ethylhexylglycerin"],
      collection: ["daily-skincare-essentials", "acne-care"],
      routineStep: "Moisturizer",
      inStock: true,
      isNew: true
    },
    {
      id: "prod-vaseline-lotion",
      brandId: "brand-vaseline",
      brandName: "Vaseline",
      name: "Intensive Care Deep Restore Body Lotion & Jelly",
      category: "Bodycare",
      subtitle: "Pure Oat Extract & Micro-Droplets of Vaseline Jelly for 48H Moisture",
      price: 11,
      originalPrice: 18,
      discount: "39% OFF",
      rating: 4.88,
      reviewsCount: 3120,
      sizes: ["200ml", "400ml"],
      selectedSize: "400ml",
      skinTypes: ["Dry", "Normal", "Sensitive"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Micro-Droplets of Vaseline Jelly", "Pure Oat Extract", "Glycerin"],
      badge: "Up To 40% Off",
      image: "assets/images/spotlight-brands/products/vaseline-hero.png",
      gallery: [
        "assets/images/spotlight-brands/products/vaseline-hero.png",
        "assets/images/spotlight-brands/products/vaseline-supporting.png",
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Clinically proven to heal dry body skin in 5 days by locking in moisture with micro-droplets of original triple-purified Vaseline jelly and soothing oat extract.",
      benefits: [
        "Fast-absorbing, non-greasy hydration for dry limbs and elbows",
        "Locks in moisture to repair rough barrier texture",
        "Safe for daily body care across all climates"
      ],
      howToUse: "Massage generously across damp skin immediately after showering to seal hydration.",
      fullIngredients: ["Aqua", "Glycerin", "Stearic Acid", "Petrolatum", "Avena Sativa Straw Extract"],
      collection: ["premium-offers"],
      routineStep: "Bodycare",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-medicube-pad",
      brandId: "brand-medicube",
      brandName: "medicube",
      name: "Zero Pore Pad 2.0 + Collagen Jelly Cream Duo",
      category: "Toners & Mists",
      subtitle: "Dual-Textured AHA+BHA Exfoliating Toner Pads for Refined Pores",
      price: 26,
      originalPrice: 32,
      discount: "20% OFF",
      rating: 4.91,
      reviewsCount: 1940,
      sizes: ["70 Pads"],
      selectedSize: "70 Pads",
      skinTypes: ["Oily", "Combination", "Acne-Prone"],
      concerns: ["Acne & Breakouts", "Uneven Skin Tone"],
      actives: ["AHA Fruit Complex", "Salicylic Acid (BHA)", "Hydrolyzed Collagen"],
      badge: "Flat 20% Off",
      image: "assets/images/spotlight-brands/products/medicube-hero.png",
      gallery: [
        "assets/images/spotlight-brands/products/medicube-hero.png",
        "assets/images/spotlight-brands/products/medicube-supporting.png",
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Clinically tested dual-sided toning pads that sweep away dead skin buildup, tighten the look of dilated pores, and balance excess sebum.",
      benefits: [
        "Embossed side exfoliates congestion; silky side tones and hydrates",
        "Clinically proven pore volume reduction in 2 weeks",
        "Hypoallergenic Seoul dermatological formula"
      ],
      howToUse: "After cleansing, swipe embossed side gently across T-zone, then pat smooth side across cheeks.",
      fullIngredients: ["Water", "Butylene Glycol", "Salicylic Acid", "Citric Acid", "Camellia Japonica Extract"],
      collection: ["korean-skincare", "acne-care"],
      routineStep: "Toner",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-tirtir-cushion",
      brandId: "brand-tirtir",
      brandName: "TIRTIR",
      name: "Mask Fit Red Cushion",
      category: "Makeup",
      subcategory: "Face Makeup",
      productType: "Cushion Foundation",
      subtitle: "72-Hour Glass-Skin Seamless Coverage with Red Propolis & Niacinamide",
      price: 25,
      originalPrice: 29,
      discount: "15% OFF",
      rating: 4.92,
      reviewsCount: 2650,
      sizes: ["17C Porcelain • 18g", "21N Ivory • 18g", "23N Sand • 18g", "24W Soft Beige • 18g"],
      shades: ["17C Porcelain", "21N Ivory", "23N Sand", "24W Soft Beige"],
      selectedSize: "21N Ivory • 18g",
      skinTypes: ["All Skin Types", "Combination", "Dry"],
      concerns: ["Dullness & Lack of Glow", "Uneven Skin Tone"],
      actives: ["Niacinamide", "Hibiscus Flower Extract", "Astaxanthin"],
      badge: "Flat 15% Off",
      image: "assets/images/spotlight-brands/products/tirtir-hero.png",
      gallery: [
        "assets/images/spotlight-brands/products/tirtir-hero.png",
        "assets/images/spotlight-brands/products/tirtir-supporting.png"
      ],
      description: "Viral Korean cushion foundation infused with skincare extracts for weightless, non-caking satin radiance that lasts up to 72 hours.",
      benefits: [
        "Breathable semi-satin finish that blurs redness and pores",
        "Transfer-resistant cushion technology enriched with Niacinamide",
        "Includes precision egg-shaped puff for seamless blending"
      ],
      howToUse: "Press puff lightly into cushion and tap evenly across face from center outward.",
      fullIngredients: ["Aqua", "Titanium Dioxide", "Niacinamide", "Hibiscus Sabdariffa Flower Extract"],
      collection: ["korean-skincare", "bridal-glow"],
      routineStep: "Complexion",
      inStock: true,
      stock: 32,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-bioderma-micellar",
      brandId: "brand-bioderma",
      brandName: "Bioderma",
      name: "Sensibio H2O Micellar Water & Soothing Cream",
      category: "Face Cleansers",
      subtitle: "Biomimetic Fragrance-Free Soothing Micellar Makeup Remover",
      price: 16,
      originalPrice: 22,
      discount: "27% OFF",
      rating: 4.95,
      reviewsCount: 4820,
      sizes: ["250ml", "500ml"],
      selectedSize: "250ml",
      skinTypes: ["Sensitive", "Dry", "Normal", "Combination"],
      concerns: ["Sensitive & Reactive Skin", "Dryness & Dehydration"],
      actives: ["Cucumber Fruit Extract", "Fatty Acid Esters", "Glycerin"],
      badge: "Up To 30% Off",
      image: "assets/images/spotlight-brands/products/bioderma-hero.png",
      gallery: [
        "assets/images/spotlight-brands/products/bioderma-hero.png",
        "assets/images/spotlight-brands/products/bioderma-supporting.png",
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
      ],
      description: "The gold-standard French dermatological micellar water formulated at physiological pH 5.5 to lift waterproof makeup and pollution without stinging.",
      benefits: [
        "Preserves the skin's natural hydrolipidic barrier with zero rinse required",
        "Soothes reactive redness immediately upon swipe",
        "Ophthalmologist-tested and safe for contact lens wearers"
      ],
      howToUse: "Soak a soft cotton pad and gently sweep across face, eyes, and lips morning and night.",
      fullIngredients: ["Aqua", "PEG-6 Caprylic/Capric Glycerides", "Fructooligosaccharides", "Mannitol", "Cucumis Sativus Fruit Extract"],
      collection: ["sensitive-skin-care", "daily-skincare-essentials"],
      routineStep: "Cleanser",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-isdin-spf",
      brandId: "brand-isdin",
      brandName: "ISDIN",
      name: "Fotoprotector Fusion Water SPF 50+ Oil-Free",
      category: "Sunscreens (SPF)",
      subtitle: "Ultra-Light Water-Phase Daily UV Shield with Hyaluronic Acid",
      price: 29,
      originalPrice: 38,
      discount: "24% OFF",
      rating: 4.93,
      reviewsCount: 1620,
      sizes: ["50ml"],
      selectedSize: "50ml",
      skinTypes: ["Oily", "Combination", "Sensitive", "Normal"],
      concerns: ["Pigmentation & Dark Spots", "Sensitive & Reactive Skin"],
      actives: ["Hyaluronic Acid", "Vitamin E", "Safe-Eye Tech UV Filters"],
      badge: "Up To 30% Off",
      image: "assets/images/spotlight-brands/products/isdin-hero.jpg",
      gallery: [
        "assets/images/spotlight-brands/products/isdin-hero.jpg",
        "assets/images/spotlight-brands/products/isdin-supporting.png",
        "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Spanish dermatological water-based sunscreen that melts into bare skin instantaneously with zero greasiness, zero white cast, and zero eye sting.",
      benefits: [
        "Non-comedogenic & oil-free formula safe for humid weather",
        "Wet-skin technology absorbs evenly even over damp skin",
        "Antioxidant protection against UV and blue light damage"
      ],
      howToUse: "Apply two finger-lengths generously to face and neck 20 minutes before sun exposure.",
      fullIngredients: ["Aqua", "Octocrylene", "Ethylhexyl Salicylate", "Butyl Methoxydibenzoylmethane", "Sodium Hyaluronate"],
      collection: ["summer-skincare", "daily-skincare-essentials", "premium-offers"],
      routineStep: "Sunscreen",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-morphe-palette",
      brandId: "brand-morphe",
      brandName: "Morphe",
      name: "35O Artistry Palette",
      category: "Makeup",
      subcategory: "Eye Makeup",
      productType: "Eyeshadow Palette",
      subtitle: "35 High-Pigment Neutral Matte & Shimmer Shades for Effortless Artistry",
      price: 24,
      originalPrice: 30,
      discount: "20% OFF",
      rating: 4.84,
      reviewsCount: 1310,
      sizes: ["35 Pans • Nature Glow"],
      shades: ["35O Nature Glow"],
      selectedSize: "35 Pans • Nature Glow",
      skinTypes: ["All Skin Types"],
      concerns: ["Dullness & Lack of Glow"],
      actives: ["Jojoba Esters", "Vitamin E", "Mineral Pigments"],
      badge: "Flat 20% Off",
      image: "assets/images/spotlight-brands/products/morphe-hero.png",
      gallery: [
        "assets/images/spotlight-brands/products/morphe-hero.png"
      ],
      description: "Iconic 35-pan eyeshadow palette curated with warm terracotta, champagne, and bronze mattes and shimmers for seamless day-to-evening looks.",
      benefits: [
        "Silky blendable pressed pigments with minimal fallout",
        "Cruelty-free artistry formula curated for warm and neutral undertones"
      ],
      howToUse: "Sweep neutral matte tones through the crease and press metallic shimmer across the center lid.",
      fullIngredients: ["Talc", "Mica", "Simmondsia Chinensis Seed Oil", "Tocopheryl Acetate"],
      collection: ["bridal-glow"],
      routineStep: "Makeup",
      inStock: true,
      stock: 35,
      availabilityStatus: "In Stock",
      isNew: false
    },
    {
      id: "prod-pantene-hair",
      brandId: "brand-pantene",
      brandName: "Pantene",
      name: "Pro-V Miracles Bond Repair Shampoo & Serum",
      category: "Haircare",
      subtitle: "Pro-Vitamin B5 + Biotin Strengthening System for Silky Shine",
      price: 12,
      originalPrice: 20,
      discount: "40% OFF",
      rating: 4.82,
      reviewsCount: 2150,
      sizes: ["340ml"],
      selectedSize: "340ml",
      skinTypes: ["All Skin Types"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Pro-Vitamin B5 (Panthenol)", "Biotin", "Argan Lipids"],
      badge: "Up To 40% Off",
      image: "assets/images/spotlight-brands/products/pantene-hero.jpg",
      gallery: [
        "assets/images/spotlight-brands/products/pantene-hero.jpg",
        "assets/images/spotlight-brands/products/pantene-supporting.jpg",
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Targeted Pro-V nutrient cleanser and treatment oil that seals split cuticles and restores luminous shine to heat-styled hair.",
      benefits: [
        "Reinforces weakened hair bonds from first wash",
        "Reduces frizz by 70% in high humidity"
      ],
      howToUse: "Lather through wet hair, rinse thoroughly, and apply 2 drops of treatment oil to damp ends.",
      fullIngredients: ["Aqua", "Sodium Laureth Sulfate", "Panthenol", "Panthenyl Ethyl Ether", "Biotin"],
      collection: ["premium-offers"],
      routineStep: "Haircare",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-schwarzkopf-elixir",
      brandId: "brand-schwarzkopf",
      brandName: "Schwarzkopf",
      name: "Gliss Liquid Keratin Repair Shampoo & Serum",
      category: "Haircare",
      subtitle: "German Salon Liquid Keratin Complex for Damaged Strands",
      price: 18,
      originalPrice: 24,
      discount: "25% OFF",
      rating: 4.87,
      reviewsCount: 1410,
      sizes: ["250ml"],
      selectedSize: "250ml",
      skinTypes: ["All Skin Types"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Hydrolyzed Keratin", "Black Pearl Extract", "Marula Oil"],
      badge: "Flat 25% Off",
      image: "assets/images/spotlight-brands/products/schwarzkopf-hero.jpg",
      gallery: [
        "assets/images/spotlight-brands/products/schwarzkopf-hero.jpg",
        "assets/images/spotlight-brands/products/schwarzkopf-supporting.jpg",
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Salon-engineered keratin repair formula that fills micro-cracks in dry hair cuticles while leaving zero heavy residue.",
      benefits: [
        "Up to 90% less breakage after brushing",
        "Reflective gloss finish without silicon buildup"
      ],
      howToUse: "Apply evenly to wet scalp and lengths, massage gently, and rinse with cool water.",
      fullIngredients: ["Aqua", "Sodium Laureth Sulfate", "Hydrolyzed Keratin", "Sclerocarya Birrea Seed Oil"],
      collection: ["premium-offers"],
      routineStep: "Haircare",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-faces-foundation",
      brandId: "brand-faces-canada",
      brandName: "Faces Canada",
      name: "Ultime Pro HD Foundation",
      category: "Makeup",
      subcategory: "Face Makeup",
      productType: "Liquid Foundation",
      subtitle: "Runway Ready Hydrating HD Liquid Foundation with Hyaluronic Acid",
      price: 15,
      originalPrice: 22,
      discount: "32% OFF",
      rating: 4.83,
      reviewsCount: 980,
      sizes: ["Ivory 01 • 30ml", "Natural 02 • 30ml", "Soft Beige 03 • 30ml", "Sand 04 • 30ml"],
      shades: ["Ivory 01", "Natural 02", "Soft Beige 03", "Sand 04"],
      selectedSize: "Ivory 01 • 30ml",
      skinTypes: ["Normal", "Combination", "Dry"],
      concerns: ["Uneven Skin Tone", "Dullness & Lack of Glow"],
      actives: ["Hyaluronic Acid", "Red Orange Extract", "Vitamin E"],
      badge: "Up To 35% Off",
      image: "assets/images/products/makeup/faces-canada-ultime-pro-hd-foundation.jpg",
      gallery: [
        "assets/images/products/makeup/faces-canada-ultime-pro-hd-foundation.jpg"
      ],
      description: "Second-skin hydrating liquid foundation with soft-focus blurring pigments and Red Orange Extract, formulated without parabens or mineral oils.",
      benefits: [
        "Soft-focus blur without settling into fine lines",
        "Hydrating hyaluronic matrix keeps makeup fresh for 12 hours"
      ],
      howToUse: "Dot foundation onto cheeks and forehead, blend seamlessly with a damp sponge.",
      fullIngredients: ["Aqua", "Cyclopentasiloxane", "Sodium Hyaluronate", "Citrus Sinensis Fruit Extract"],
      collection: ["bridal-glow"],
      routineStep: "Makeup",
      inStock: true,
      stock: 26,
      availabilityStatus: "In Stock",
      isNew: false
    },
    {
      id: "prod-mars-mousse-lipstick",
      brandId: "brand-mars",
      brandName: "MARS",
      name: "Mousse Matte Lipstick",
      category: "Makeup",
      subcategory: "Lip Makeup",
      productType: "Matte Lipstick",
      subtitle: "Weightless Long-Wear Whipped Velvet Lip Color with Vitamin E",
      price: 7,
      originalPrice: 9,
      discount: "22% OFF",
      rating: 4.86,
      reviewsCount: 1890,
      sizes: ["01 Rose Rush • 4.5ml", "04 Cinnamon Spice • 4.5ml", "08 Maroon Muse • 4.5ml"],
      shades: ["01 Rose Rush", "04 Cinnamon Spice", "08 Maroon Muse"],
      selectedSize: "04 Cinnamon Spice • 4.5ml",
      skinTypes: ["All Skin Types"],
      concerns: ["Uneven Skin Tone"],
      actives: ["Vitamin E", "Jojoba Oil"],
      badge: "Flat 22% Off",
      image: "assets/images/spotlight-brands/products/mars-hero.jpg",
      gallery: [
        "assets/images/spotlight-brands/products/mars-hero.jpg"
      ],
      description: "Air-whipped mousse matte liquid lipstick that delivers intense one-swipe pigment with a cushion-soft, non-drying velvet finish.",
      benefits: [
        "Zero-crack comfortable matte pigment enriched with Vitamin E",
        "Smudge-resistant featherlight formula for all-day wear"
      ],
      howToUse: "Swipe mousse lipstick from the center of the lips outward and press softly.",
      fullIngredients: ["Dimethicone", "Isododecane", "Tocopherol", "Simmondsia Chinensis Seed Oil"],
      collection: ["bridal-glow"],
      routineStep: "Makeup",
      inStock: true,
      stock: 27,
      availabilityStatus: "In Stock",
      isNew: false
    },
    {
      id: "prod-biolage-hydra",
      brandId: "brand-biolage",
      brandName: "Biolage",
      name: "HydraSource Aloe Moisture Shampoo & Hair Oil",
      category: "Haircare",
      subtitle: "Botanical Aloe Vera Hydration System Inspired by Living Plants",
      price: 19,
      originalPrice: 27,
      discount: "30% OFF",
      rating: 4.89,
      reviewsCount: 1520,
      sizes: ["400ml"],
      selectedSize: "400ml",
      skinTypes: ["All Skin Types"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Organic Aloe Leaf Juice", "Moringa Seed Oil", "Tamanu Oil"],
      badge: "Up To 30% Off",
      image: "assets/images/spotlight-brands/products/biolage-hero.jpg",
      gallery: [
        "assets/images/spotlight-brands/products/biolage-hero.jpg",
        "assets/images/spotlight-brands/products/biolage-supporting.png",
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Vegan salon haircare inspired by the water-retaining properties of the aloe plant to transform dry, brittle strands into silky, hydrated locks.",
      benefits: [
        "15x more moisturized hair after just one wash",
        "Paraben-free, vegan botanical hair care"
      ],
      howToUse: "Apply to wet hair with a gentle scalp massage, rinse, and smooth 1-2 pumps of oil on ends.",
      fullIngredients: ["Aqua", "Aloe Barbadensis Leaf Juice", "Moringa Oleifera Seed Oil"],
      collection: [],
      routineStep: "Haircare",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-chanel-coco",
      brandId: "brand-chanel",
      brandName: "Chanel",
      name: "Coco Mademoiselle Eau de Parfum",
      category: "Fragrance",
      subcategory: "Perfumes",
      productType: "Eau de Parfum",
      subtitle: "Fresh Amber Floral Perfume with Sicilian Orange, May Rose & Patchouli",
      price: 138,
      originalPrice: 155,
      discount: "11% OFF",
      rating: 4.96,
      reviewsCount: 3420,
      sizes: ["50ml", "100ml"],
      selectedSize: "50ml",
      skinTypes: ["All Skin Types"],
      concerns: ["Loss of Luminosity"],
      actives: ["Bergamot Oil", "Damask Rose", "Patchouli Essence"],
      badge: "Luxury Icon",
      image: "assets/images/luxury-brands/hd-chanel.jpg",
      gallery: ["assets/images/luxury-brands/hd-chanel.jpg"],
      description: "An irresistible ambery fragrance blending luminous citrus accords with jasmine petals and warm patchouli.",
      benefits: ["Long-wearing eau de parfum trail", "Balanced citrus-floral sillage from day to evening"],
      howToUse: "Mist lightly onto pulse points at wrists, neck, and behind ears.",
      fullIngredients: ["Alcohol", "Parfum (Fragrance)", "Aqua", "Limonene", "Linalool"],
      collection: ["bridal-glow", "premium-offers"],
      routineStep: "Fragrance",
      inStock: true,
      isNew: true
    },
    {
      id: "prod-ysl-libre",
      brandId: "brand-ysl",
      brandName: "Yves Saint Laurent",
      name: "Libre Eau de Parfum Intense",
      category: "Fragrance",
      subcategory: "Perfumes",
      productType: "Eau de Parfum",
      subtitle: "French Lavender, Moroccan Orange Blossom & Warm Orchid Vanilla",
      price: 130,
      originalPrice: null,
      discount: "",
      rating: 4.92,
      reviewsCount: 2890,
      sizes: ["50ml", "90ml"],
      selectedSize: "50ml",
      skinTypes: ["All Skin Types"],
      concerns: ["Loss of Luminosity"],
      actives: ["Diva Lavender", "Orange Blossom Absolute", "Madagascar Vanilla"],
      badge: "Verified Bestseller",
      image: "assets/images/luxury-brands/hd-ysl.jpg",
      gallery: ["assets/images/luxury-brands/hd-ysl.jpg"],
      description: "Bold floral freedom combining cool aromatic French lavender with sensual orange blossom and orchid.",
      benefits: ["Refillable couture glass flacon", "All-day lasting floral-amber trail"],
      howToUse: "Spray onto hydrated skin on neck and inner wrists without rubbing.",
      fullIngredients: ["Alcohol", "Parfum (Fragrance)", "Aqua", "Coumarin", "Geraniol"],
      collection: ["premium-offers", "bridal-glow"],
      routineStep: "Fragrance",
      inStock: true,
      isNew: true
    },
    {
      id: "prod-dior-rouge",
      brandId: "brand-dior",
      brandName: "Dior",
      name: "Rouge Dior Satin Lipstick",
      category: "Makeup",
      subcategory: "Lip Makeup",
      productType: "Satin Lipstick",
      subtitle: "Floral-Infused Satin Lip Color with Red Peony & Pomegranate Flower",
      price: 45,
      originalPrice: null,
      discount: "",
      rating: 4.94,
      reviewsCount: 2410,
      sizes: ["999 Satin • 3.5g", "100 Nude Look • 3.5g", "720 Icone • 3.5g"],
      shades: ["999 Satin", "100 Nude Look", "720 Icone"],
      selectedSize: "999 Satin • 3.5g",
      skinTypes: ["All Skin Types", "Dry"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Red Peony Extract", "Pomegranate Flower", "Shea Butter"],
      badge: "Couture Shade",
      image: "assets/images/luxury-brands/hd-dior.jpg",
      gallery: ["assets/images/luxury-brands/hd-dior.jpg"],
      description: "Refillable couture lip color delivering 16-hour comfort and cushioned botanical hydration.",
      benefits: ["Rich true-color payoff in one glide", "Enriched with floral lip care oils"],
      howToUse: "Apply directly to clean lips or build softly for stained satin intensity.",
      fullIngredients: ["Polyglyceryl-2 Triisostearate", "Paeonia Officinalis Flower Extract", "Butyrospermum Parkii Butter"],
      collection: ["bridal-glow"],
      routineStep: "Makeup",
      inStock: true,
      stock: 31,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-sephora-blush-duo",
      brandId: "brand-sephora",
      brandName: "Sephora",
      name: "Satin Rose Blush, Lip Gloss & Dewy Mist Set",
      category: "Gift Sets",
      subcategory: "Makeup Sets",
      productType: "Cheek & Lip Set",
      subtitle: "Pressed Micro-Silk Blush with Illuminating Lip Glaze & Fine Setting Mist",
      price: 34,
      originalPrice: 42,
      discount: "19% OFF",
      rating: 4.84,
      reviewsCount: 980,
      sizes: ["Full Trio"],
      selectedSize: "Full Trio",
      skinTypes: ["All Skin Types", "Combination", "Normal"],
      concerns: ["Dullness & Lack of Glow"],
      actives: ["Squalane", "Rosehip Extract", "Vitamin E"],
      badge: "Curated Duo",
      image: "assets/images/luxury-brands/hd-sephora.jpg",
      gallery: ["assets/images/luxury-brands/hd-sephora.jpg", "assets/images/collections/cutouts/sephora-set.png"],
      description: "Soft-focus rose blush paired with cushion lip shine and a rosewater radiance mist for lit-from-within warmth.",
      benefits: ["Buildable second-skin flush", "Sets makeup with soft dewy luminosity"],
      howToUse: "Sweep blush onto apples of cheeks, glide gloss over lips, and mist to set.",
      fullIngredients: ["Mica", "Squalane", "Rosa Canina Seed Oil", "Tocopherol"],
      collection: ["bridal-glow"],
      routineStep: "Gift Set",
      inStock: true,
      isNew: true
    },
    {
      id: "prod-estee-anr",
      brandId: "brand-estee-lauder",
      brandName: "Estée Lauder",
      name: "Advanced Night Repair Multi-Recovery Complex",
      category: "Serums & Essences",
      subcategory: "Serums & Essences",
      productType: "Repair Serum",
      subtitle: "Chronolux Peptide & Hyaluronic Acid Overnight Renewal Serum",
      price: 98,
      originalPrice: 118,
      discount: "17% OFF",
      rating: 4.95,
      reviewsCount: 5120,
      sizes: ["30ml", "50ml"],
      selectedSize: "50ml",
      skinTypes: ["All Skin Types", "Dry", "Sensitive"],
      concerns: ["Fine Lines & Firmness", "Dullness & Lack of Glow", "Dryness & Dehydration"],
      actives: ["Tripeptide-32", "Hyaluronic Acid", "Bifida Ferment Lysate"],
      badge: "Cult Classic",
      image: "assets/images/luxury-brands/hd-estee-lauder.jpg",
      gallery: ["assets/images/luxury-brands/hd-estee-lauder.jpg"],
      description: "Fast-absorbing overnight repair serum that boosts skin radiance, firms fine lines, and reinforces 72-hour hydration.",
      benefits: ["Visibly smooths texture and fine lines", "Oil-free, dermatologist & ophthalmologist tested"],
      howToUse: "Apply one dropper evenly to cleansed face and neck morning and night before moisturizer.",
      fullIngredients: ["Aqua", "Bifida Ferment Lysate", "Sodium Hyaluronate", "Tripeptide-32"],
      collection: ["premium-offers", "daily-skincare-essentials"],
      routineStep: "Treat",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-lancome-genifique",
      brandId: "brand-lancome",
      brandName: "Lancôme Paris",
      name: "Advanced Génifique Radiance Activating Serum",
      category: "Serums & Essences",
      subcategory: "Serums & Essences",
      productType: "Prebiotic Serum",
      subtitle: "Prebiotic Fractions, Vitamin Cg & Hyaluronic Barrier Dropper",
      price: 92,
      originalPrice: null,
      discount: "",
      rating: 4.91,
      reviewsCount: 3180,
      sizes: ["30ml", "50ml"],
      selectedSize: "30ml",
      skinTypes: ["All Skin Types", "Combination", "Dry", "Sensitive"],
      concerns: ["Dullness & Lack of Glow", "Uneven Skin Tone", "Fine Lines & Firmness"],
      actives: ["Bifida Prebiotic", "Vitamin Cg", "Hyaluronic Acid"],
      badge: "Barrier Glow",
      image: "assets/images/luxury-brands/hd-lancome.jpg",
      gallery: ["assets/images/luxury-brands/hd-lancome.jpg"],
      description: "Powered by pre- and probiotic fractions to accelerate skin surface recovery and visibly restore luminous smoothness.",
      benefits: ["Boosts glow in 7 days", "Strengthens skin moisture barrier against urban stressors"],
      howToUse: "Press onto damp skin after cleansing and toning AM and PM.",
      fullIngredients: ["Aqua", "Bifida Ferment Lysate", "Glycerin", "Ascorbyl Glucoside"],
      collection: ["daily-skincare-essentials", "premium-offers"],
      routineStep: "Treat",
      inStock: true,
      isNew: false
    },
    {
      id: "prod-vilvah-bodywash",
      brandId: "brand-vilvah",
      brandName: "Vilvah Store",
      name: "Colloidal Oat & Chamomile Body Wash & Scrub Duo",
      category: "Bodycare",
      subcategory: "Body Wash",
      productType: "Body Wash & Scrub",
      subtitle: "Sulfate-Free Botanical Cleanser & Whipped Brown-Oat Exfoliating Polish",
      price: 22,
      originalPrice: 28,
      discount: "21% OFF",
      rating: 4.88,
      reviewsCount: 1140,
      sizes: ["250ml + 150g"],
      selectedSize: "250ml + 150g",
      skinTypes: ["All Skin Types", "Dry", "Sensitive"],
      concerns: ["Dryness & Dehydration", "Sensitive & Reactive Skin"],
      actives: ["Colloidal Oat", "Chamomile Flower", "Shea Butter"],
      badge: "Plant-Based Bath",
      naturalOrganic: true,
      image: "assets/images/collections/body-bath-wash.jpg",
      gallery: ["assets/images/collections/body-bath-wash.jpg"],
      description: "Gentle pH-balanced botanical bath ritual that washes away impurities while buffing dry skin to a velvety sheen.",
      benefits: ["Zero SLS, parabens, or synthetic dyes", "Deeply comforts dry knees, elbows, and shoulders"],
      howToUse: "Massage body wash onto wet skin daily and buff gently with the whipped oat scrub 2–3x weekly.",
      fullIngredients: ["Aqua", "Avena Sativa Kernel Flour", "Anthemis Nobilis Flower Water", "Coco-Glucoside"],
      collection: ["sensitive-skin-care"],
      routineStep: "Bodycare",
      inStock: true,
      isNew: true
    },
    {
      id: "prod-glowora-men-duo",
      brandId: "brand-minimalist",
      brandName: "Minimalist",
      name: "Charcoal Purifying Wash & Cooling Aftershave Balm",
      category: "Men's Grooming",
      subcategory: "Men's Skincare",
      productType: "Grooming Duo",
      subtitle: "2% BHA Charcoal Pore Cleanser & Soothing Cica Post-Shave Fluid",
      price: 28,
      originalPrice: 34,
      discount: "18% OFF",
      rating: 4.85,
      reviewsCount: 860,
      sizes: ["200ml + 150ml"],
      selectedSize: "200ml + 150ml",
      skinTypes: ["Oily", "Combination", "Normal", "Sensitive"],
      concerns: ["Acne & Breakouts", "Sensitive & Reactive Skin"],
      actives: ["Activated Charcoal", "Salicylic Acid", "Centella Asiatica", "Panthenol"],
      badge: "Post-Shave Calm",
      image: "assets/images/collections/mens-grooming-gel.jpg",
      gallery: ["assets/images/collections/mens-grooming-gel.jpg"],
      description: "Engineered for thicker skin and daily razor stress, clearing congested pores before calming redness with zero alcohol sting.",
      benefits: ["Decongests oil and prevents razor bumps", "Matte, fast-absorbing non-greasy hydration"],
      howToUse: "Lather cleanser gently over damp skin morning and night; apply cooling balm immediately after shaving.",
      fullIngredients: ["Aqua", "Charcoal Powder", "Salicylic Acid", "Centella Asiatica Extract", "Panthenol"],
      collection: ["daily-skincare-essentials", "acne-care"],
      routineStep: "Cleanse",
      inStock: true,
      isNew: true
    },
    {
      id: "prod-sephora-nails",
      brandId: "brand-sephora",
      brandName: "Sephora",
      name: "Breathable Rose Nude Gel Polish & Cuticle Elixir",
      category: "Nails",
      subcategory: "Nail Care",
      productType: "Nail Care & Polish",
      subtitle: "10-Free High-Shine Nail Lacquer & Botanical Jojoba Cuticle Dropper",
      price: 18,
      originalPrice: 22,
      discount: "18% OFF",
      rating: 4.83,
      reviewsCount: 640,
      sizes: ["12ml + 15ml"],
      selectedSize: "12ml + 15ml",
      skinTypes: ["All Skin Types"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Sweet Almond Oil", "Jojoba Ester", "Biotin"],
      badge: "10-Free Clean",
      image: "assets/images/collections/nails-gel-polish.jpg",
      gallery: ["assets/images/collections/nails-gel-polish.jpg"],
      description: "Self-leveling sheer blush-taupe nail color paired with cold-pressed cuticle nectar for salon-strong natural nails.",
      benefits: ["Chip-resistant gel gloss without UV lamp", "Softens dry cuticles and strengthens brittle nails"],
      howToUse: "Apply two thin coats of polish to bare nails; massage 1 drop of elixir into cuticles nightly.",
      fullIngredients: ["Butyl Acetate", "Ethyl Acetate", "Prunus Amygdalus Dulcis Oil", "Biotin"],
      collection: ["bridal-glow"],
      routineStep: "Nails",
      inStock: true,
      isNew: true
    },
    {
      id: "prod-sephora-tools",
      brandId: "brand-sephora",
      brandName: "Sephora",
      name: "Rose Quartz Gua Sha, Luxe Brush & Sponge Trio",
      category: "Tools & Accessories",
      subcategory: "Facial Tools",
      productType: "Facial Tools & Brushes",
      subtitle: "Hand-Carved Crystal Lymphatic Sculptor, Taklon Brush & Cloud Blender",
      price: 36,
      originalPrice: 44,
      discount: "18% OFF",
      rating: 4.92,
      reviewsCount: 1410,
      sizes: ["3-Piece Kit"],
      selectedSize: "3-Piece Kit",
      skinTypes: ["All Skin Types"],
      concerns: ["Fine Lines & Firmness", "Dullness & Lack of Glow"],
      actives: ["100% Natural Rose Quartz", "Vegan Synthetic Bristles"],
      badge: "Pro Sculpting",
      image: "assets/images/collections/tools-facial-kit.jpg",
      gallery: ["assets/images/collections/tools-facial-kit.jpg"],
      description: "Sculpt jawline contours and depuff morning skin with chilled crystal stone, then blend serum complexion effortlessly.",
      benefits: ["Boosts lymphatic drainage and serum absorption", "Latex-free cloud sponge & cruelty-free bristles"],
      howToUse: "Glide gua sha upwards over facial oil in sweeping strokes; dampen sponge before complexion blend.",
      fullIngredients: ["Genuine Nephrite / Rose Quartz Stone", "Ultra-Plush Synthetic Fiber"],
      collection: ["daily-skincare-essentials", "bridal-glow"],
      routineStep: "Tools",
      inStock: true,
      isNew: true
    },
    {
      id: "prod-glowora-holiday-box",
      brandId: "brand-caudalie",
      brandName: "Caudalie",
      name: "Radiance Ritual Sanctuary Discovery Gift Set",
      category: "Gift Sets",
      subcategory: "Beauty Hampers",
      productType: "Gift Set",
      subtitle: "Limited-Edition Collector Coffret with Serums, Cream & Botanical Eau",
      price: 68,
      originalPrice: 88,
      discount: "23% OFF",
      rating: 4.97,
      reviewsCount: 1960,
      sizes: ["5-Piece Gift Box"],
      selectedSize: "5-Piece Gift Box",
      skinTypes: ["All Skin Types", "Dry", "Sensitive"],
      concerns: ["Dullness & Lack of Glow", "Dryness & Dehydration", "Uneven Skin Tone"],
      actives: ["Grape Seed Polyphenols", "Hyaluronic Acid", "Neroli Extract"],
      badge: "Luxury Gift Edit",
      naturalOrganic: true,
      image: "assets/images/collections/gift-set-hamper.jpg",
      gallery: ["assets/images/collections/gift-set-hamper.jpg"],
      description: "Presented in our signature cream-and-gold keepsake coffret, housing three active serums, barrier cream, and fine floral mist.",
      benefits: ["Ready-to-gift keepsake silk coffret", "Full AM-to-PM glowing skin ritual inside"],
      howToUse: "Unbox the discovery ritual and layer cleanly from dropper serum to moisture cream.",
      fullIngredients: ["Vitis Vinifera Grape Water", "Sodium Hyaluronate", "Citrus Aurantium Flower Oil"],
      collection: ["bridal-glow", "premium-offers"],
      routineStep: "Gift Set",
      inStock: true,
      isNew: true
    },
    {
      id: "prod-maybelline-fit-me",
      brandId: "brand-maybelline",
      brandName: "Maybelline",
      name: "Fit Me Matte + Poreless Foundation",
      category: "Makeup",
      subcategory: "Face Makeup",
      productType: "Liquid Foundation",
      subtitle: "16H Oil-Control Micro-Powder Liquid Foundation with SPF 22",
      price: 11,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["128 Warm Nude • 30ml", "220 Natural Beige • 30ml", "230 Natural Buff • 30ml", "310 Sun Beige • 30ml"],
      shades: ["128 Warm Nude", "220 Natural Beige", "230 Natural Buff", "310 Sun Beige"],
      selectedSize: "220 Natural Beige • 30ml",
      skinTypes: ["Normal", "Oily", "Combination"],
      concerns: ["Uneven Skin Tone"],
      actives: ["Micro-Powders", "Kaolin Clay"],
      badge: "NEW",
      image: "assets/images/products/makeup/maybelline-fit-me-foundation.png",
      gallery: ["assets/images/products/makeup/maybelline-fit-me-foundation.png"],
      description: "Lightweight matte liquid foundation formulated with blurring micro-powders to absorb excess shine and visibly refine pores for a seamless, natural finish.",
      benefits: ["Controls oil and shine without caking", "Blurs pores with breathable buildable coverage", "Dermatologist and allergy tested, non-comedogenic"],
      howToUse: "Apply evenly onto face and blend outward using fingertips, a brush, or a damp makeup sponge.",
      fullIngredients: ["Aqua / Water", "Cyclohexasiloxane", "Nylon-12", "Isododecane", "Alcohol Denat.", "Cyclopentasiloxane"],
      collection: ["daily-skincare-essentials"],
      routineStep: "Makeup",
      inStock: true,
      stock: 30,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-kay-beauty-concealer",
      brandId: "brand-kay-beauty",
      brandName: "Kay Beauty",
      name: "HD Liquid Concealer",
      category: "Makeup",
      subcategory: "Face Makeup",
      productType: "Liquid Concealer",
      subtitle: "Crease-Resistant Medium-to-Full Coverage Hydrating Concealer",
      price: 12,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["110N Light • 5.5g", "140Y Medium • 5.5g", "150N Medium • 5.5g", "170Y Tan • 5.5g"],
      shades: ["110N Light", "140Y Medium", "150N Medium", "170Y Tan"],
      selectedSize: "140Y Medium • 5.5g",
      skinTypes: ["All Skin Types", "Dry", "Combination", "Normal"],
      concerns: ["Uneven Skin Tone", "Dullness & Lack of Glow"],
      actives: ["Macadamia Seed Oil", "Niacinamide"],
      badge: "NEW",
      image: "assets/images/products/makeup/kay-beauty-hd-concealer.jpg",
      gallery: ["assets/images/products/makeup/kay-beauty-hd-concealer.jpg"],
      description: "Airy, hydrating high-definition liquid concealer that brightens under-eyes and conceals blemishes with a seamless natural-matte skin finish.",
      benefits: ["Creaseless buildable coverage without settling into fine lines", "Precision scoop-and-sculpt doe-foot applicator", "Enriched with skin-conditioning oils"],
      howToUse: "Dot under the eyes or over blemishes and tap gently with a ring finger or damp sponge.",
      fullIngredients: ["Aqua", "Cyclopentasiloxane", "Glycerin", "Macadamia Ternifolia Seed Oil", "Tocopheryl Acetate"],
      collection: ["bridal-glow"],
      routineStep: "Makeup",
      inStock: true,
      stock: 28,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-mars-compact",
      brandId: "brand-mars",
      brandName: "MARS",
      name: "Seal The Deal Compact",
      category: "Makeup",
      subcategory: "Face Makeup",
      productType: "Compact Powder",
      subtitle: "Micro-Milled Oil-Controlling Pressed Compact Powder with Mirror & Puff",
      price: 8,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["01 Ivory • 12g", "02 Natural Beige • 12g", "03 Warm Sand • 12g"],
      shades: ["01 Ivory", "02 Natural Beige", "03 Warm Sand"],
      selectedSize: "02 Natural Beige • 12g",
      skinTypes: ["All Skin Types", "Oily", "Combination"],
      concerns: ["Uneven Skin Tone"],
      actives: ["Silica Microspheres", "Vitamin E"],
      badge: "NEW",
      image: "assets/images/spotlight-brands/products/mars-supporting.jpg",
      gallery: ["assets/images/spotlight-brands/products/mars-supporting.jpg"],
      description: "Silky, weightless pressed compact powder that blurs pores, sets base makeup cleanly, and controls midday T-zone shine without chalky flashback.",
      benefits: ["Velvety matte soft-focus finish", "Includes built-in mirror and plush applicator puff"],
      howToUse: "Press puff lightly into compact and pat evenly across T-zone and under-eye areas.",
      fullIngredients: ["Talc", "Mica", "Silica", "Dimethicone", "Tocopheryl Acetate"],
      collection: ["daily-skincare-essentials"],
      routineStep: "Makeup",
      inStock: true,
      stock: 34,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-rare-beauty-blush",
      brandId: "brand-rare-beauty",
      brandName: "Rare Beauty",
      name: "Soft Pinch Liquid Blush",
      category: "Makeup",
      subcategory: "Face Makeup",
      productType: "Liquid Blush",
      subtitle: "Weightless Long-Lasting Liquid Blush for a Natural Second-Skin Flush",
      price: 23,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Hope (Nude Mauve) • 7.5ml", "Happy (Dewy Cool Pink) • 7.5ml", "Joy (Dewy Muted Peach) • 7.5ml", "Worth (True Rose) • 7.5ml"],
      shades: ["Hope", "Happy", "Joy", "Worth"],
      selectedSize: "Happy (Dewy Cool Pink) • 7.5ml",
      skinTypes: ["All Skin Types", "Dry", "Combination", "Normal"],
      concerns: ["Dullness & Lack of Glow"],
      actives: ["Lotus Extract", "Gardenia Extract", "White Waterlily"],
      badge: "NEW",
      image: "assets/images/products/makeup/rare-beauty-soft-pinch-blush.jpg",
      gallery: ["assets/images/products/makeup/rare-beauty-soft-pinch-blush.jpg"],
      description: "Cult-favorite weightless liquid blush infused with long-lasting pigments and a soothing botanical blend for a soft, healthy flush that lasts all day.",
      benefits: ["One dot delivers high-pigment buildable flush", "Blends seamlessly over bare skin or foundation without disturbing base"],
      howToUse: "Gently dab 1–2 dots onto the apples of cheeks and blend upward with fingertips or a brush.",
      fullIngredients: ["Hydrogenated Polyisobutene", "Dimethicone", "Nelumbo Nucifera Flower Extract", "Gardenia Taitensis Flower Extract"],
      collection: ["bridal-glow"],
      routineStep: "Makeup",
      inStock: true,
      stock: 22,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-maybelline-superstay",
      brandId: "brand-maybelline",
      brandName: "Maybelline",
      name: "SuperStay Matte Ink",
      category: "Makeup",
      subcategory: "Lip Makeup",
      productType: "Liquid Lipstick",
      subtitle: "16-Hour Transfer-Proof Saturated Matte Liquid Lipstick",
      price: 11,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["20 Pioneer • 5ml", "65 Seductress • 5ml", "70 Amazonian • 5ml", "130 Self-Starter • 5ml"],
      shades: ["20 Pioneer", "65 Seductress", "70 Amazonian", "130 Self-Starter"],
      selectedSize: "20 Pioneer • 5ml",
      skinTypes: ["All Skin Types"],
      concerns: ["Uneven Skin Tone"],
      actives: ["Elastic Ink Polymers"],
      badge: "NEW",
      image: "assets/images/products/makeup/maybelline-superstay-matte-ink.png",
      gallery: ["assets/images/products/makeup/maybelline-superstay-matte-ink.png"],
      description: "Intensely pigmented liquid matte lipstick featuring a precision arrow applicator and elastic ink technology for up to 16 hours of transfer-proof wear.",
      benefits: ["Saturated one-coat matte color", "Smudge-resistant and kiss-proof up to 16 hours"],
      howToUse: "Apply from the center of the upper lip following lip contours, then glide across bottom lip.",
      fullIngredients: ["Dimethicone", "Trimethylsiloxysilicate", "Isododecane", "Nylon-611/Dimethicone Copolymer"],
      collection: ["bridal-glow"],
      routineStep: "Makeup",
      inStock: true,
      stock: 36,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-charlotte-tilbury-lipstick",
      brandId: "brand-charlotte-tilbury",
      brandName: "Charlotte Tilbury",
      name: "Matte Revolution Lipstick",
      category: "Makeup",
      subcategory: "Lip Makeup",
      productType: "Matte Lipstick",
      subtitle: "Luminous Modern-Matte Lipstick with Orchid & Lipstick Tree Extracts",
      price: 35,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Pillow Talk Original • 3.5g", "Walk of No Shame • 3.5g", "Super Model • 3.5g"],
      shades: ["Pillow Talk Original", "Walk of No Shame", "Super Model"],
      selectedSize: "Pillow Talk Original • 3.5g",
      skinTypes: ["All Skin Types", "Dry"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Lipstick Tree Extract", "Orchid Extract", "Triglycerides"],
      badge: "NEW",
      image: "assets/images/products/makeup/charlotte-tilbury-matte-revolution.jpg",
      gallery: ["assets/images/products/makeup/charlotte-tilbury-matte-revolution.jpg"],
      description: "Cashmere-soft modern matte lipstick enriched with antioxidant Lipstick Tree and soothing Orchid extracts for fuller-looking, hydrated lips.",
      benefits: ["Square-angled tip mimics a lip brush for precision", "3D glowing pigments create fuller-looking lips"],
      howToUse: "Swipe straight from the bullet across clean lips for plush matte coverage.",
      fullIngredients: ["Neopentyl Glycol Dicaprylate/Dicaprate", "Octyldodecanol", "Bixa Orellana Seed Extract"],
      collection: ["bridal-glow"],
      routineStep: "Makeup",
      inStock: true,
      stock: 20,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-nyx-butter-gloss",
      brandId: "brand-nyx",
      brandName: "NYX",
      name: "Butter Gloss",
      category: "Makeup",
      subcategory: "Lip Makeup",
      productType: "Lip Gloss",
      subtitle: "Buttery Soft, Non-Sticky Sheer-to-Medium Shine Lip Gloss",
      price: 6,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["BLG15 Angel Food Cake • 8ml", "BLG05 Crème Brûlée • 8ml", "BLG17 Tiramisu • 8ml"],
      shades: ["BLG15 Angel Food Cake", "BLG05 Crème Brûlée", "BLG17 Tiramisu"],
      selectedSize: "BLG17 Tiramisu • 8ml",
      skinTypes: ["All Skin Types", "Dry"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Mineral Conditioning Esters", "Beeswax Alternatives"],
      badge: "NEW",
      image: "assets/images/products/makeup/nyx-butter-gloss.png",
      gallery: ["assets/images/products/makeup/nyx-butter-gloss.png"],
      description: "Iconic cushiony lip gloss that melts smoothly onto lips with glossy, non-sticky shine and wearable buildable color.",
      benefits: ["Never sticky, silky buttery slip", "Wear solo or layered over matte lipstick"],
      howToUse: "Swipe onto bare lips or layer over lip liner for plush, glass-like shine.",
      fullIngredients: ["Paraffinum Liquidum", "Polyisobutene", "Diisostearyl Malate", "Octyldodecanol"],
      collection: ["daily-skincare-essentials"],
      routineStep: "Makeup",
      inStock: true,
      stock: 40,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-faces-comfy-matte",
      brandId: "brand-faces-canada",
      brandName: "Faces Canada",
      name: "Comfy Matte Lipstick",
      category: "Makeup",
      subcategory: "Lip Makeup",
      productType: "Liquid Lipstick",
      subtitle: "10-Hour Transfer-Proof Matte Liquid Lipstick with Almond Oil & Vitamin E",
      price: 9,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["On My Way • 3ml", "Spill The Tea • 3ml", "Getting Ready • 3ml"],
      shades: ["On My Way", "Spill The Tea", "Getting Ready"],
      selectedSize: "On My Way • 3ml",
      skinTypes: ["All Skin Types", "Dry"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Almond Oil", "Vitamin E"],
      badge: "NEW",
      image: "assets/images/products/makeup/faces-canada-comfy-matte.png",
      gallery: ["assets/images/products/makeup/faces-canada-comfy-matte.png"],
      description: "Comfortable, alcohol-free matte liquid lipstick enriched with sweet almond oil and Vitamin E for zero-dryness 10-hour wear.",
      benefits: ["Transfer-proof and smudge-proof matte finish", "Nourishing almond oil keeps lips supple"],
      howToUse: "Trace Cupid's bow with the precision wand and fill evenly across both lips.",
      fullIngredients: ["Isododecane", "Dimethicone", "Prunus Amygdalus Dulcis Oil", "Tocopheryl Acetate"],
      collection: ["bridal-glow"],
      routineStep: "Makeup",
      inStock: true,
      stock: 30,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-maybelline-lash-sensational",
      brandId: "brand-maybelline",
      brandName: "Maybelline",
      name: "Lash Sensational Mascara",
      category: "Makeup",
      subcategory: "Eye Makeup",
      productType: "Mascara",
      subtitle: "Full Fan Effect Waterproof Mascara with 10-Layer Fanning Brush",
      price: 12,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Very Black Waterproof • 9.5ml", "Blackest Black Washable • 9.5ml"],
      shades: ["Very Black Waterproof", "Blackest Black Washable"],
      selectedSize: "Very Black Waterproof • 9.5ml",
      skinTypes: ["All Skin Types", "Sensitive"],
      concerns: ["Dullness & Lack of Glow"],
      actives: ["Rosehip Conditioning Oil", "Mineral Pigments"],
      badge: "NEW",
      image: "assets/images/products/makeup/maybelline-lash-sensational.png",
      gallery: ["assets/images/products/makeup/maybelline-lash-sensational.png"],
      description: "Curved 10-layer fanning brush catches and coats even the tiniest inner lashes from root to tip without clumping or flaking.",
      benefits: ["Builds fanned-out lash volume and separation", "Ophthalmologist-tested and safe for contact lens wearers"],
      howToUse: "Use the inner curve to reach lash roots, then sweep upward with the outer bristles.",
      fullIngredients: ["Isododecane", "Cera Alba / Beeswax", "Copernicia Cerifera Cera", "Rosa Canina Fruit Oil"],
      collection: ["daily-skincare-essentials"],
      routineStep: "Makeup",
      inStock: true,
      stock: 33,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-lakme-eyeconic-kajal",
      brandId: "brand-lakme",
      brandName: "Lakmé",
      name: "Eyeconic Kajal",
      category: "Makeup",
      subcategory: "Eye Makeup",
      productType: "Kajal",
      subtitle: "24-Hour Smudge-Proof & Waterproof Twist-Up Intense Kajal",
      price: 5,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Deep Black • 0.35g", "Classic Brown • 0.35g"],
      shades: ["Deep Black", "Classic Brown"],
      selectedSize: "Deep Black • 0.35g",
      skinTypes: ["All Skin Types", "Sensitive"],
      concerns: ["Sensitive & Reactive Skin"],
      actives: ["Mineral Carbon Pigments", "Conditioning Waxes"],
      badge: "NEW",
      image: "assets/images/products/makeup/lakme-eyeconic-kajal.jpg",
      gallery: ["assets/images/products/makeup/lakme-eyeconic-kajal.jpg"],
      description: "Dermatologically tested, smudge-proof twist-up kajal delivering rich matte pigment in one effortless glide across the waterline and lash line.",
      benefits: ["Waterproof up to 24 hours without transferring", "Matte finish safe for sensitive eyes"],
      howToUse: "Twist up gently and glide smoothly along upper and lower waterlines.",
      fullIngredients: ["Hydrogenated Polycyclopentadiene", "Isododecane", "Candelilla Cera", "Iron Oxides"],
      collection: ["daily-skincare-essentials"],
      routineStep: "Makeup",
      inStock: true,
      stock: 45,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-nyx-epic-ink-liner",
      brandId: "brand-nyx",
      brandName: "NYX",
      name: "Epic Ink Liner",
      category: "Makeup",
      subcategory: "Eye Makeup",
      productType: "Liquid Eyeliner",
      subtitle: "Waterproof Slender Brush-Tip Precision Liquid Eyeliner",
      price: 10,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Black • 1ml", "Dark Chocolate • 1ml"],
      shades: ["Black", "Dark Chocolate"],
      selectedSize: "Black • 1ml",
      skinTypes: ["All Skin Types"],
      concerns: ["Uneven Skin Tone"],
      actives: ["Waterproof Film Formers", "Intense Black Pigments"],
      badge: "NEW",
      image: "assets/images/products/makeup/nyx-epic-ink-liner.png",
      gallery: ["assets/images/products/makeup/nyx-epic-ink-liner.png"],
      description: "Ultra-fluid waterproof liquid liner with a supple tapered brush tip that creates razor-sharp micro lines or bold cat-eye wings effortlessly.",
      benefits: ["Flexible brush tip adapts to light or firm pressure", "Vegan, waterproof, and skip-free ink flow"],
      howToUse: "Glide brush tip along upper lash line from inner corner outward to extend a clean wing.",
      fullIngredients: ["Aqua / Water", "Propylene Glycol", "Acrylates/Ethylhexyl Acrylate Copolymer", "Carbon Black"],
      collection: ["bridal-glow"],
      routineStep: "Makeup",
      inStock: true,
      stock: 31,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-benefit-brow-pencil",
      brandId: "brand-benefit",
      brandName: "Benefit",
      name: "Precisely, My Brow Pencil",
      category: "Makeup",
      subcategory: "Eye Makeup",
      productType: "Brow Pencil",
      subtitle: "Ultra-Fine 1.5mm Waterproof Eyebrow Defining Pencil with Spoolie",
      price: 26,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Shade 3 Warm Light Brown • 0.08g", "Shade 3.5 Neutral Medium Brown • 0.08g", "Shade 4 Warm Deep Brown • 0.08g"],
      shades: ["Shade 3 Warm Light Brown", "Shade 3.5 Neutral Medium Brown", "Shade 4 Warm Deep Brown"],
      selectedSize: "Shade 3.5 Neutral Medium Brown • 0.08g",
      skinTypes: ["All Skin Types"],
      concerns: ["Uneven Skin Tone"],
      actives: ["Conditioning Waxes", "Vitamin E"],
      badge: "NEW",
      image: "assets/images/products/makeup/benefit-precisely-brow.png",
      gallery: ["assets/images/products/makeup/benefit-precisely-brow.png"],
      description: "Twist-up ultra-fine brow pencil engineered to draw natural, hair-like strokes with 12-hour waterproof, budge-proof pigment.",
      benefits: ["Micro 1.5mm tip fills sparse areas realistically", "Built-in spoolie blends pigment cleanly"],
      howToUse: "Draw short upward hair-like strokes following brow growth, then blend through with the spoolie.",
      fullIngredients: ["Stearic Acid", "Rhus Succedanea Fruit Wax", "Hydrogenated Castor Oil", "Tocopherol"],
      collection: ["bridal-glow"],
      routineStep: "Makeup",
      inStock: true,
      stock: 24,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-huda-nude-obsessions",
      brandId: "brand-huda-beauty",
      brandName: "Huda Beauty",
      name: "Nude Obsessions Palette",
      category: "Makeup",
      subcategory: "Eye Makeup",
      productType: "Eyeshadow Palette",
      subtitle: "9 Velvety Matte & Metallic Shimmer Neutrals in Travel-Friendly Compact",
      price: 32,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Nude Medium • 9 Pans", "Nude Light • 9 Pans", "Nude Rich • 9 Pans"],
      shades: ["Nude Medium", "Nude Light", "Nude Rich"],
      selectedSize: "Nude Medium • 9 Pans",
      skinTypes: ["All Skin Types"],
      concerns: ["Dullness & Lack of Glow"],
      actives: ["Jojoba Oil", "Mineral Shimmer Pearls"],
      badge: "NEW",
      image: "assets/images/products/makeup/huda-nude-obsessions.jpg",
      gallery: ["assets/images/products/makeup/huda-nude-obsessions.jpg"],
      description: "Curated 9-pan collection of buttery rose-brown mattes, creamy metallics, and reflective shimmers crafted for soft-glam to smokey eye looks.",
      benefits: ["High-impact pigment with effortless crease blending", "Zero-fallout creamy shimmer textures"],
      howToUse: "Blend matte shades through the crease and press metallic shimmers across the eyelid with fingertips.",
      fullIngredients: ["Mica", "Talc", "Zinc Stearate", "Dimethicone", "Simmondsia Chinensis Seed Oil"],
      collection: ["bridal-glow"],
      routineStep: "Makeup",
      inStock: true,
      stock: 21,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-charlotte-tilbury-light-wand",
      brandId: "brand-charlotte-tilbury",
      brandName: "Charlotte Tilbury",
      name: "Beauty Light Wand",
      category: "Makeup",
      subcategory: "Highlighter, Blush & Contour",
      productType: "Liquid Highlighter",
      subtitle: "Hollywood Cushion-Tip Liquid Highlighter for Lit-From-Within Luminosity",
      price: 42,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Spotlight • 12ml", "Pillow Talk • 12ml", "Pinkgasm • 12ml"],
      shades: ["Spotlight", "Pillow Talk", "Pinkgasm"],
      selectedSize: "Spotlight • 12ml",
      skinTypes: ["All Skin Types", "Dry", "Normal"],
      concerns: ["Dullness & Lack of Glow"],
      actives: ["Linde Oil", "Silica Soft-Focus Pearls"],
      badge: "NEW",
      image: "assets/images/products/makeup/charlotte-tilbury-light-wand.png",
      gallery: ["assets/images/products/makeup/charlotte-tilbury-light-wand.png"],
      description: "Iconic cushion-applicator liquid highlighter infused with treated light-reflecting pearls and Oleogel for a smooth, glassy high-cheekbone glow.",
      benefits: ["Treated pearls create soft-focus radiance without chunky glitter", "Twist-lock cushion sponge for controlled application"],
      howToUse: "Dot onto cheekbones, brow bone, and nose bridge, then tap softly to blend before setting.",
      fullIngredients: ["Aqua / Water", "Hydrogenated Didecene", "Isododecane", "Mica", "Glycerin"],
      collection: ["bridal-glow"],
      routineStep: "Makeup",
      inStock: true,
      stock: 19,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-rare-beauty-highlighter",
      brandId: "brand-rare-beauty",
      brandName: "Rare Beauty",
      name: "Positive Light Highlighter",
      category: "Makeup",
      subcategory: "Highlighter, Blush & Contour",
      productType: "Powder Highlighter",
      subtitle: "Silky Touch Baked-Gel Powder Highlighter for Glass-Like Sheen",
      price: 25,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Enlighten (Cool Champagne) • 2.8g", "Exhilarate (Champagne Gold) • 2.8g", "Mesmerize (Rose Bronze) • 2.8g"],
      shades: ["Enlighten", "Exhilarate", "Mesmerize"],
      selectedSize: "Exhilarate (Champagne Gold) • 2.8g",
      skinTypes: ["All Skin Types"],
      concerns: ["Dullness & Lack of Glow"],
      actives: ["Micro-Milled Luminous Pearls", "Squalane"],
      badge: "NEW",
      image: "assets/images/products/makeup/rare-beauty-positive-light.jpg",
      gallery: ["assets/images/products/makeup/rare-beauty-positive-light.jpg"],
      description: "Innovative liquid-to-powder highlighter packed with micro-fine luminous pearls that deliver an instant smooth, mirror-like sheen without emphasizing texture.",
      benefits: ["Talc-free, weightless formula feels silky on skin", "Water-resistant glow that never settles into pores"],
      howToUse: "Sweep lightly along cheekbones, inner eye corners, and Cupid's bow with a fluffy fan or tapered brush.",
      fullIngredients: ["Synthetic Fluorphlogopite", "Dimethicone", "Squalane", "Octyldodecyl Stearoyl Stearate"],
      collection: ["bridal-glow"],
      routineStep: "Makeup",
      inStock: true,
      stock: 25,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-kay-beauty-matte-blush",
      brandId: "brand-kay-beauty",
      brandName: "Kay Beauty",
      name: "Matte Blush",
      category: "Makeup",
      subcategory: "Highlighter, Blush & Contour",
      productType: "Matte Blush",
      subtitle: "Velvety Soft-Matte Pressed Powder Blush Enriched with Avocado & Mango Butter",
      price: 11,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Tender Salmon • 9g", "Soft Nude • 9g", "Coral Grace • 9g", "Sweetheart Pink • 9g"],
      shades: ["Tender Salmon", "Soft Nude", "Coral Grace", "Sweetheart Pink"],
      selectedSize: "Sweetheart Pink • 9g",
      skinTypes: ["All Skin Types", "Oily", "Combination"],
      concerns: ["Dullness & Lack of Glow"],
      actives: ["Avocado Butter", "Mango Seed Butter"],
      badge: "NEW",
      image: "assets/images/products/makeup/kay-beauty-matte-blush.jpg",
      gallery: ["assets/images/products/makeup/kay-beauty-matte-blush.jpg"],
      description: "Ultra-pigmented yet effortlessly blendable matte powder blush infused with avocado and mango butters for a soft, diffused flush.",
      benefits: ["Buildable second-skin matte color without patchiness", "Long-wearing and smooth across textured skin"],
      howToUse: "Swirl a soft blush brush in the pan, tap off excess, and sweep across cheeks toward temples.",
      fullIngredients: ["Talc", "Mica", "Persea Gratissima Oil", "Mangifera Indica Seed Butter"],
      collection: ["daily-skincare-essentials"],
      routineStep: "Makeup",
      inStock: true,
      stock: 29,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-pac-spotlight-bronzer",
      brandId: "brand-pac",
      brandName: "PAC",
      name: "Spotlight Liquid Bronzer",
      category: "Makeup",
      subcategory: "Highlighter, Blush & Contour",
      productType: "Bronzer",
      subtitle: "Sun-Kissed Warm Sculpting Bronzer for Natural Soft-Matte Definition",
      price: 14,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Big Shot • 6.72g", "Centre Stage • 6.72g", "Show Biz • 6.72g"],
      shades: ["Big Shot", "Centre Stage", "Show Biz"],
      selectedSize: "Centre Stage • 6.72g",
      skinTypes: ["All Skin Types", "Oily", "Combination"],
      concerns: ["Uneven Skin Tone"],
      actives: ["Micro-Milled Mineral Pigments", "Vitamin E"],
      badge: "NEW",
      image: "assets/images/products/makeup/pac-spotlight-bronzer.jpg",
      gallery: ["assets/images/products/makeup/pac-spotlight-bronzer.jpg"],
      description: "Soft-matte sculpting bronzer designed to warm cheekbones, jawline, and forehead seamlessly without muddy or orange undertones. (Packshot shown: PAC Spotlight Bronzer).",
      benefits: ["Seamless buildable warmth tailored for diverse undertones", "Long-wearing fade-resistant finish"],
      howToUse: "Sweep lightly below cheekbones, along the hairline, and jawline for warm sculpted dimension.",
      fullIngredients: ["Mica", "Silica", "Dimethicone", "Tocopheryl Acetate", "Iron Oxides"],
      collection: ["bridal-glow"],
      routineStep: "Makeup",
      inStock: true,
      stock: 23,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-huda-easy-bake",
      brandId: "brand-huda-beauty",
      brandName: "Huda Beauty",
      name: "Easy Bake Setting Powder",
      category: "Makeup",
      subcategory: "Palettes & Setting Products",
      productType: "Setting Powder",
      subtitle: "Silky Translucent Loose Baking & Setting Powder for Airbrushed Blur",
      price: 38,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Pound Cake • 20g", "Cherry Blossom • 20g", "Cupcake • 20g", "Banana Bread • 20g"],
      shades: ["Pound Cake", "Cherry Blossom", "Cupcake", "Banana Bread"],
      selectedSize: "Pound Cake • 20g",
      skinTypes: ["All Skin Types", "Oily", "Combination"],
      concerns: ["Uneven Skin Tone"],
      actives: ["Vitamin E", "Rice Starch"],
      badge: "NEW",
      image: "assets/images/products/makeup/huda-easy-bake-powder.jpg",
      gallery: ["assets/images/products/makeup/huda-easy-bake-powder.jpg"],
      description: "Ultra-refined loose setting powder that blurs pores and fine lines, locks concealer in place for 10 hours, and eliminates flashback in photos.",
      benefits: ["Zero flashback translucent airbrushed finish", "Mesh sifter dispenses controlled amount without mess"],
      howToUse: "Press powder gently under eyes and across T-zone with a puff or damp sponge, then dust off excess.",
      fullIngredients: ["Talc", "Synthetic Fluorphlogopite", "Silica", "Dimethicone", "Tocopheryl Acetate"],
      collection: ["bridal-glow"],
      routineStep: "Makeup",
      inStock: true,
      stock: 27,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-urban-decay-all-nighter",
      brandId: "brand-urban-decay",
      brandName: "Urban Decay",
      name: "All Nighter Setting Spray",
      category: "Makeup",
      subcategory: "Palettes & Setting Products",
      productType: "Setting Spray",
      subtitle: "16-Hour Waterproof & Temperature-Control Makeup Setting Mist",
      price: 36,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["118ml Full Size", "30ml Travel Size"],
      shades: ["Original Natural Finish"],
      selectedSize: "118ml Full Size",
      skinTypes: ["All Skin Types", "Oily", "Combination", "Normal"],
      concerns: ["Dullness & Lack of Glow"],
      actives: ["Temperature Control Technology", "Aloe Leaf Juice"],
      badge: "NEW",
      image: "assets/images/products/makeup/urban-decay-all-nighter.jpg",
      gallery: ["assets/images/products/makeup/urban-decay-all-nighter.jpg"],
      description: "Micro-fine setting mist powered by patented Temperature Control Technology to lower makeup surface temperature and keep base, blush, and shadow fresh for 16 hours.",
      benefits: ["Prevents melting, fading, or settling into fine lines", "Waterproof, smudge-proof, and paraben-free"],
      howToUse: "Shake bottle well, hold 8–10 inches away, and mist 2–4 times in an X and T formation after makeup.",
      fullIngredients: ["Aqua / Water", "Alcohol Denat.", "PVP", "Dimethicone PEG-7 Phosphate", "Aloe Barbadensis Leaf Juice"],
      collection: ["bridal-glow"],
      routineStep: "Makeup",
      inStock: true,
      stock: 26,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-elf-power-grip",
      brandId: "brand-elf",
      brandName: "e.l.f. Cosmetics",
      name: "Power Grip Primer",
      category: "Makeup",
      subcategory: "Palettes & Setting Products",
      productType: "Face Primer",
      subtitle: "Gel-Based Hydrating Gripping Face Primer with Hyaluronic Acid",
      price: 10,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["24ml Full Size", "15ml Travel Size"],
      shades: ["Original Hyaluronic Acid"],
      selectedSize: "24ml Full Size",
      skinTypes: ["All Skin Types", "Dry", "Combination", "Normal"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Hyaluronic Acid"],
      badge: "NEW",
      image: "assets/images/products/makeup/elf-power-grip-primer.png",
      gallery: ["assets/images/products/makeup/elf-power-grip-primer.png"],
      description: "Translucent sticky-gel hydrating primer enriched with hyaluronic acid that smooths texture and grips foundation securely for long-lasting dewy wear.",
      benefits: ["Translucent gel dries clear on every skin tone", "100% vegan, cruelty-free, and silicone-free"],
      howToUse: "Pat a pea-sized amount evenly onto clean moisturized skin and wait 30 seconds before foundation.",
      fullIngredients: ["Water (Aqua)", "Butylene Glycol", "Glycerin", "PEG-150 Distearate", "Sodium Hyaluronate"],
      collection: [],
      routineStep: "Makeup",
      inStock: true,
      stock: 38,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-makeup-revolution-reloaded",
      brandId: "brand-makeup-revolution",
      brandName: "Makeup Revolution",
      name: "Reloaded Eyeshadow Palette",
      category: "Makeup",
      subcategory: "Palettes & Setting Products",
      productType: "Eyeshadow Palette",
      subtitle: "15 Richly Pigmented Matte & Shimmer Shades for Everyday to Glam Looks",
      price: 8,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Hypnotic • 15 Pans", "Velvet Rose • 15 Pans", "Newtrals 2 • 15 Pans"],
      shades: ["Hypnotic", "Velvet Rose", "Newtrals 2"],
      selectedSize: "Hypnotic • 15 Pans",
      skinTypes: ["All Skin Types"],
      concerns: ["Dullness & Lack of Glow"],
      actives: ["Mineral Mica Pigments"],
      badge: "NEW",
      image: "assets/images/products/makeup/makeup-revolution-reloaded.jpg",
      gallery: ["assets/images/products/makeup/makeup-revolution-reloaded.jpg"],
      description: "Versatile 15-pan eyeshadow palette blending smooth transition mattes, smoky browns, and high-impact shimmers for seamless layering.",
      benefits: ["Highly pigmented, silky blendable powder pans", "Cruelty-free and vegan artistry formula"],
      howToUse: "Dust transition mattes into the crease and pack shimmer shades onto the lid with a flat brush.",
      fullIngredients: ["Mica", "Talc", "Magnesium Stearate", "Paraffinum Liquidum", "Ethylhexyl Palmitate"],
      collection: ["bridal-glow"],
      routineStep: "Makeup",
      inStock: true,
      stock: 28,
      availabilityStatus: "In Stock",
      isNew: true
    },

    // --- SKIN CARE ADDITIONS (COMPLETE SUBCATEGORIES) ---
    {
      id: "prod-la-roche-posay-anthelios",
      brandId: "brand-la-roche-posay",
      brandName: "La Roche-Posay",
      name: "Anthelios UVMune 400 Invisible Fluid SPF 50+",
      category: "Sunscreens (SPF)",
      subcategory: "Sunscreens",
      productType: "Fluids & UV Shields",
      subtitle: "Ultra-Long UVA Mexoryl 400 Fluid Sunscreen with Thermal Spring Water",
      price: 26,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["50ml"],
      selectedSize: "50ml",
      skinTypes: ["Sensitive", "Combination", "Oily", "Normal"],
      concerns: ["Sensitive & Reactive Skin", "Pigmentation & Dark Spots"],
      actives: ["Mexoryl 400", "Netlock Technology", "Thermal Spring Water"],
      badge: "NEW",
      image: "assets/images/products/skin/la-roche-posay-anthelios.png",
      gallery: ["assets/images/products/skin/la-roche-posay-anthelios.png"],
      description: "Dermatologist-tested invisible sun fluid formulated with Mexoryl 400 filter to shield skin against ultra-long UVA rays without white cast or stinging.",
      benefits: ["Very high broad-spectrum UVA/UVB protection", "Water-, sweat-, and sand-resistant fluid texture"],
      howToUse: "Shake well before use and apply generously 15 minutes prior to sun exposure.",
      fullIngredients: ["Aqua", "Alcohol Denat.", "Triethyl Citrate", "Diisopropyl Sebacate", "Silica", "Ethylhexyl Salicylate"],
      collection: ["summer-skincare", "daily-skincare-essentials"],
      routineStep: "Sunscreen",
      inStock: true,
      stock: 34,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-ordinary-rosehip-oil",
      brandId: "brand-ordinary",
      brandName: "The Ordinary",
      name: "100% Organic Cold-Pressed Rose Hip Seed Oil",
      category: "Serums & Essences",
      subcategory: "Face Oils",
      productType: "Botanical Face Oil",
      naturalOrganic: true,
      subtitle: "Unrefined Pro-Vitamin A & Essential Fatty Acid Barrier Oil",
      price: 12,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["30ml"],
      selectedSize: "30ml",
      skinTypes: ["Dry", "Normal", "Sensitive", "Mature"],
      concerns: ["Dryness & Dehydration", "Uneven Skin Tone", "Fine Lines & Firmness"],
      actives: ["Rosa Canina Seed Oil", "Linoleic Acid", "Linolenic Acid"],
      badge: "NEW",
      image: "assets/images/products/skin/the-ordinary-rose-hip-oil.jpg",
      gallery: ["assets/images/products/skin/the-ordinary-rose-hip-oil.jpg"],
      description: "Cold-pressed unrefined rose hip seed oil rich in linoleic acid and pro-vitamin A to soften dry texture and promote luminous evening barrier recovery.",
      benefits: ["100% pure cold-pressed organic botanical oil", "Locks in hydration and restores suppleness"],
      howToUse: "Apply a few drops over the face once daily, ideally at bedtime after water-based treatments.",
      fullIngredients: ["Rosa Canina Seed Oil"],
      collection: ["natural-organic"],
      routineStep: "Face Oil",
      inStock: true,
      stock: 29,
      availabilityStatus: "In Stock",
      isNew: true
    },

    // --- FRAGRANCE ---
    {
      id: "prod-dior-sauvage",
      brandId: "brand-dior",
      brandName: "Dior",
      name: "Sauvage Eau de Parfum",
      category: "Fragrance",
      subcategory: "Men's Perfumes",
      productType: "Eau de Parfum",
      subtitle: "Calabrian Bergamot, Sichuan Pepper & Papua New Guinean Vanilla",
      price: 145,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["60ml", "100ml"],
      selectedSize: "100ml",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["Bergamot", "Ambroxan", "Vanilla Absolute"],
      badge: "NEW",
      image: "assets/images/products/fragrance/dior-sauvage.png",
      gallery: ["assets/images/products/fragrance/dior-sauvage.png"],
      description: "Warm and spicy signature Eau de Parfum pairing crisp Calabrian bergamot with smoky vanilla and resonant amberwood notes.",
      benefits: ["Long-lasting amber-fougere sillage", "Refillable weighted glass flacon"],
      howToUse: "Mist onto pulse points at wrists, neck, and behind the ears.",
      fullIngredients: ["Alcohol", "Parfum (Fragrance)", "Aqua (Water)", "Limonene", "Linalool"],
      collection: ["premium-offers"],
      routineStep: "Fragrance",
      inStock: true,
      stock: 18,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-carolina-herrera-good-girl",
      brandId: "brand-carolina-herrera",
      brandName: "Carolina Herrera",
      name: "Good Girl Eau de Parfum",
      category: "Fragrance",
      subcategory: "Women's Perfumes",
      productType: "Eau de Parfum",
      subtitle: "Tuberoses, Jasmine Sambac, Tonka Bean & Dark Cacao",
      price: 132,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["50ml", "80ml"],
      selectedSize: "80ml",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["Jasmine Sambac", "Roasted Tonka Bean", "Cocoa Accord"],
      badge: "NEW",
      image: "assets/images/products/fragrance/carolina-herrera-good-girl.png",
      gallery: ["assets/images/products/fragrance/carolina-herrera-good-girl.png"],
      description: "Sensual amber-floral fragrance bottled in an iconic stiletto silhouette contrasting radiant white flowers with roasted tonka.",
      benefits: ["Rich sweet-floral longevity from day to night", "Iconic collectible high-heel glass bottle"],
      howToUse: "Spritz lightly onto warm pulse points without rubbing wrists together.",
      fullIngredients: ["Alcohol Denat.", "Parfum", "Aqua", "Benzyl Salicylate", "Linalool"],
      collection: ["bridal-glow"],
      routineStep: "Fragrance",
      inStock: true,
      stock: 15,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-versace-bright-crystal",
      brandId: "brand-versace",
      brandName: "Versace",
      name: "Bright Crystal Eau de Toilette",
      category: "Fragrance",
      subcategory: "Eau de Toilette",
      productType: "Eau de Toilette",
      subtitle: "Iced Yuzu, Pomegranate, Peony & Sheer Mahogany Musk",
      price: 98,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["50ml", "90ml"],
      selectedSize: "90ml",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["Yuzu", "Pink Peony", "Musk Amber"],
      badge: "NEW",
      image: "assets/images/products/fragrance/versace-bright-crystal.png",
      gallery: ["assets/images/products/fragrance/versace-bright-crystal.png"],
      description: "Fresh, sparkling floral-fruity Eau de Toilette with frosted citrus brightness and delicate peony elegance.",
      benefits: ["Crisp everyday radiance for warm weather", "Crystal-cut diamond cap"],
      howToUse: "Spray onto pulse points or clothing from 15 cm away.",
      fullIngredients: ["Alcohol Denat.", "Parfum", "Aqua", "Citronellol", "Limonene"],
      collection: ["bridal-glow"],
      routineStep: "Fragrance",
      inStock: true,
      stock: 22,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-burberry-her",
      brandId: "brand-burberry",
      brandName: "Burberry",
      name: "Her Eau de Parfum",
      category: "Fragrance",
      subcategory: "Eau de Parfum",
      productType: "Eau de Parfum",
      subtitle: "Crushed Blackcurrant, Strawberry, Violet & Dry Amber",
      price: 128,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["50ml", "100ml"],
      selectedSize: "100ml",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["Blackcurrant", "Jasmine Blossom", "Warm Musk"],
      badge: "NEW",
      image: "assets/images/products/fragrance/burberry-her.png",
      gallery: ["assets/images/products/fragrance/burberry-her.png"],
      description: "Gourmand berry-floral signature opening with juicy blackberry and raspberry before melting into creamy amber warmth.",
      benefits: ["Luminous fruit-amber trail", "Minimalist archival apothecary glass"],
      howToUse: "Mist over wrists, collarbone, and hairbrush.",
      fullIngredients: ["Alcohol Denat.", "Parfum", "Aqua", "Ethylhexyl Methoxycinnamate"],
      collection: ["bridal-glow"],
      routineStep: "Fragrance",
      inStock: true,
      stock: 20,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-acqua-di-gio",
      brandId: "brand-giorgio-armani",
      brandName: "Giorgio Armani",
      name: "Acqua di Giò Eau de Toilette",
      category: "Fragrance",
      subcategory: "Men's Perfumes",
      productType: "Eau de Toilette",
      subtitle: "Marine Accord, Calabrian Bergamot & Indonesian Patchouli",
      price: 110,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["50ml", "100ml"],
      selectedSize: "100ml",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["Marine Accord", "Neroli", "Cedarwood"],
      badge: "NEW",
      image: "assets/images/products/fragrance/acqua-di-gio.png",
      gallery: ["assets/images/products/fragrance/acqua-di-gio.png"],
      description: "Clean Mediterranean marine scent balancing crisp green bergamot, sea spray freshness, and earthy cedarwood.",
      benefits: ["Clean iconic aquatic trail", "Frosted glass architectural bottle"],
      howToUse: "Apply directly onto clean neck and wrist pulse points.",
      fullIngredients: ["Alcohol", "Parfum", "Aqua", "Linalool", "Limonene"],
      collection: [],
      routineStep: "Fragrance",
      inStock: true,
      stock: 24,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-ck-one",
      brandId: "brand-calvin-klein",
      brandName: "Calvin Klein",
      name: "CK One Eau de Toilette",
      category: "Fragrance",
      subcategory: "Unisex Fragrances",
      productType: "Eau de Toilette",
      subtitle: "Green Tea, Papaya, Bergamot & Clean Sheer Musk",
      price: 68,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["100ml", "200ml"],
      selectedSize: "100ml",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["Bergamot", "Green Tea Accord", "Musk"],
      badge: "NEW",
      image: "assets/images/products/fragrance/ck-one.png",
      gallery: ["assets/images/products/fragrance/ck-one.png"],
      description: "Refreshing citrus aromatic Eau de Toilette made for anyone—clean, energizing green tea layered with cardamom and warm amber.",
      benefits: ["Fresh unisex citrus signature", "Ideal everyday daytime wear"],
      howToUse: "Apply generously onto pulse points after showering.",
      fullIngredients: ["Alcohol Denat.", "Aqua", "Parfum", "Linalool", "Limonene"],
      collection: [],
      routineStep: "Fragrance",
      inStock: true,
      stock: 30,
      availabilityStatus: "In Stock",
      isNew: true
    },

    // --- BODY & BATH ---
    {
      id: "prod-vaseline-cocoa-glow",
      brandId: "brand-vaseline",
      brandName: "Vaseline",
      name: "Intensive Care Cocoa Glow Body Lotion",
      category: "Bodycare",
      subcategory: "Body Lotions",
      productType: "Body Lotion",
      subtitle: "100% Pure Cocoa Butter + Micro-Droplets of Vaseline Jelly",
      price: 10,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["200ml", "400ml"],
      selectedSize: "400ml",
      skinTypes: ["Dry", "Normal"],
      concerns: ["Dryness & Dehydration", "Dullness & Lack of Glow"],
      actives: ["Cocoa Seed Butter", "Glycerin", "Petrolatum Micro-Droplets"],
      badge: "NEW",
      image: "assets/images/products/body-bath/vaseline-cocoa-glow.jpg",
      gallery: ["assets/images/products/body-bath/vaseline-cocoa-glow.jpg"],
      description: "Rich non-greasy moisturizing body lotion infused with pure cocoa butter to restore natural radiance and lock moisture in for 48 hours.",
      benefits: ["Fast-absorbing warm cocoa glow finish", "Clinically proven deep dry-skin moisture"],
      howToUse: "Smooth generously across dry arms, legs, and elbows daily.",
      fullIngredients: ["Water", "Petrolatum", "Glycerin", "Theobroma Cacao Seed Butter", "Stearic Acid"],
      collection: [],
      routineStep: "Body Care",
      inStock: true,
      stock: 42,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-nivea-body-milk",
      brandId: "brand-nivea",
      brandName: "NIVEA",
      name: "Nourishing Body Milk 48h Deep Moisture",
      category: "Bodycare",
      subcategory: "Body Lotions",
      productType: "Body Milk",
      subtitle: "Deep Moisture Serum & 2x Almond Oil Intensive Care",
      price: 11,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["250ml", "400ml"],
      selectedSize: "400ml",
      skinTypes: ["Dry", "Very Dry"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Sweet Almond Oil", "Vitamin E", "Deep Moisture Serum"],
      badge: "NEW",
      image: "assets/images/products/body-bath/nivea-body-milk.jpg",
      gallery: ["assets/images/products/body-bath/nivea-body-milk.jpg"],
      description: "Creamy body milk enriched with sweet almond oil and vitamin E to visibly soften rough skin after the very first application.",
      benefits: ["48-hour soothing relief from tightness", "Rich milk emulsion glides smoothly"],
      howToUse: "Massage gently into damp skin immediately after towel drying.",
      fullIngredients: ["Aqua", "Paraffinum Liquidum", "Isohexadecane", "Glycerin", "Prunus Amygdalus Dulcis Oil"],
      collection: [],
      routineStep: "Body Care",
      inStock: true,
      stock: 38,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-body-shop-shea-butter",
      brandId: "brand-the-body-shop",
      brandName: "The Body Shop",
      name: "Shea Nourishing Body Butter",
      category: "Bodycare",
      subcategory: "Body Butters",
      productType: "Body Butter",
      naturalOrganic: true,
      subtitle: "97% Natural-Origin Community Fair Trade Ghanaian Shea Butter",
      price: 22,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["50ml", "200ml"],
      selectedSize: "200ml",
      skinTypes: ["Very Dry", "Dry", "Sensitive"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Community Fair Trade Shea Butter", "Sesame Seed Oil", "Babassu Oil"],
      badge: "NEW",
      image: "assets/images/products/body-bath/body-shop-shea-butter.jpg",
      gallery: ["assets/images/products/body-bath/body-shop-shea-butter.jpg"],
      description: "Creamy 96-hour nourishing body butter crafted with handcrafted shea butter from Ghana to comfort very dry skin without stickiness.",
      benefits: ["96-hour intensive barrier moisture", "Vegan Society certified with recyclable tub"],
      howToUse: "Scoop a generous dollop and melt onto dry elbows, knees, and shins.",
      fullIngredients: ["Aqua", "Butyrospermum Parkii Butter", "Glycerin", "Cetearyl Alcohol", "Orbignya Oleifera Seed Oil"],
      collection: ["natural-organic"],
      routineStep: "Body Care",
      inStock: true,
      stock: 26,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-dove-body-wash",
      brandId: "brand-dove",
      brandName: "Dove",
      name: "Deeply Nourishing Sulfate-Free Body Wash",
      category: "Bodycare",
      subcategory: "Body Wash",
      productType: "Body Wash",
      subtitle: "Moisture Renew Blend + Skin-Natural Microbiome Nutrients",
      price: 9,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["250ml", "500ml", "800ml"],
      selectedSize: "500ml",
      skinTypes: ["All Skin Types", "Dry", "Sensitive"],
      concerns: ["Dryness & Dehydration", "Sensitive & Reactive Skin"],
      actives: ["Stearic Acid", "Glycerin", "Glycinate Cleanser"],
      badge: "NEW",
      image: "assets/images/products/body-bath/dove-body-wash.jpg",
      gallery: ["assets/images/products/body-bath/dove-body-wash.jpg"],
      description: "Microbiome-gentle creamy shower cleanser with Moisture Renew Blend delivering softer, smoother skin in just one shower.",
      benefits: ["Zero harsh sulfates or tightness after rinsing", "Rich lather rinses clean"],
      howToUse: "Work into a lather onto wet skin with hands or loofah and rinse.",
      fullIngredients: ["Aqua", "Cocamidopropyl Betaine", "Sodium Lauroyl Glycinate", "Glycerin", "Helianthus Annuus Seed Oil"],
      collection: ["daily-skincare-essentials"],
      routineStep: "Body Wash",
      inStock: true,
      stock: 46,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-bioderma-atoderm-creme",
      brandId: "brand-bioderma",
      brandName: "Bioderma",
      name: "Atoderm Crème Ultra Nourishing Moisturiser",
      category: "Bodycare",
      subcategory: "Body Lotions",
      productType: "Barrier Body Cream",
      subtitle: "Skin Protect Complex Niacinamide + Omega 3, 6 & 9 Care",
      price: 21,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["200ml", "500ml"],
      selectedSize: "200ml",
      skinTypes: ["Dry", "Sensitive", "Very Dry"],
      concerns: ["Dryness & Dehydration", "Sensitive & Reactive Skin"],
      actives: ["Niacinamide", "Omega 3-6-9 Fatty Acids", "Vaseline-Glycerin Complex"],
      badge: "NEW",
      image: "assets/images/products/body-bath/bioderma-atoderm-creme.jpg",
      gallery: ["assets/images/products/body-bath/bioderma-atoderm-creme.jpg"],
      description: "Dermatological ultra-nourishing cream reinforcing the skin barrier immediately while delivering 24-hour lasting comfort.",
      benefits: ["Fragrance-free tolerance for reactive skin", "Melts smoothly for immediate dressing"],
      howToUse: "Apply once or twice daily to cleansed body skin after bathing.",
      fullIngredients: ["Aqua", "Paraffinum Liquidum", "Glycerin", "Niacinamide", "Brassica Campestris Seed Oil"],
      collection: ["sensitive-skin-care"],
      routineStep: "Body Care",
      inStock: true,
      stock: 25,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-bbw-fragrance-mist",
      brandId: "brand-bath-body-works",
      brandName: "Bath & Body Works",
      name: "Fine Fragrance Mist — In The Stars / Gingham",
      category: "Bodycare",
      subcategory: "Body Mists",
      productType: "Fine Fragrance Mist",
      subtitle: "Light Conditioning Aloe Mist Scents",
      price: 17,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["In The Stars • 236ml", "A Thousand Wishes • 236ml", "Gingham • 236ml"],
      shades: ["In The Stars", "A Thousand Wishes", "Gingham"],
      selectedSize: "In The Stars • 236ml",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["Aloe Barbadensis Leaf Extract", "Fine Mist Accord"],
      badge: "NEW",
      image: "assets/images/products/body-bath/bbw-fragrance-mist.jpg",
      gallery: ["assets/images/products/body-bath/bbw-fragrance-mist.jpg"],
      description: "Light refreshing conditioning aloe body mist engineered to layer clean luminous fragrance from morning through evening.",
      benefits: ["Conditioning mist with skin-soft aloe", "Layerable signature scent wardrobe"],
      howToUse: "Spritz lightly over shoulders, arms, and body lotion for lasting trail.",
      fullIngredients: ["Alcohol Denat.", "Water", "Fragrance", "Aloe Barbadensis Leaf Juice"],
      collection: [],
      routineStep: "Body Mist",
      inStock: true,
      stock: 36,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-tree-hut-shea-scrub",
      brandId: "brand-tree-hut",
      brandName: "Tree Hut",
      name: "Shea Sugar Scrub — Moroccan Rose",
      category: "Bodycare",
      subcategory: "Body Scrubs",
      productType: "Sugar Body Scrub",
      subtitle: "Real Sugar Exfoliator + Organic Shea Butter, Rosehip & Argan Oils",
      price: 12,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["510g"],
      selectedSize: "510g",
      skinTypes: ["All Skin Types", "Dry"],
      concerns: ["Dryness & Dehydration", "Dullness & Lack of Glow"],
      actives: ["Sucrose", "Butyrospermum Parkii Butter", "Rosa Canina Oil", "Argan Oil"],
      badge: "NEW",
      image: "assets/images/products/body-bath/tree-hut-shea-scrub.png",
      gallery: ["assets/images/products/body-bath/tree-hut-shea-scrub.png"],
      description: "Polishing real-sugar exfoliating body scrub infused with Moroccan argan, rosehip, and certified shea oils to buff away flaky dullness.",
      benefits: ["Removes dry skin buildup without micro-tears", "Rinses silky without slippery tub buildup"],
      howToUse: "Massage gently in circular motions across damp body skin in the shower and rinse.",
      fullIngredients: ["Sucrose", "Glycerin", "Polysorbate 20", "Silica", "Butyrospermum Parkii Butter", "Argania Spinosa Oil"],
      collection: ["bridal-glow"],
      routineStep: "Body Exfoliator",
      inStock: true,
      stock: 31,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-palmers-cocoa-lotion",
      brandId: "brand-palmers",
      brandName: "Palmer's",
      name: "Cocoa Butter Formula with Vitamin E Lotion",
      category: "Bodycare",
      subcategory: "Hand Care",
      productType: "Cocoa Butter Lotion",
      naturalOrganic: true,
      subtitle: "48-Hour Moisture for Very Dry Skin, Hands & Rough Patches",
      price: 10,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["250ml", "400ml"],
      selectedSize: "250ml",
      skinTypes: ["Dry", "Very Dry"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Theobroma Cacao Butter", "Tocopherol (Vitamin E)", "Coconut Oil"],
      badge: "NEW",
      image: "assets/images/products/body-bath/palmers-cocoa-lotion.jpg",
      gallery: ["assets/images/products/body-bath/palmers-cocoa-lotion.jpg"],
      description: "Velvety solid-melting cocoa butter formula enriched with vitamin E to smooth rough hands, elbows, and uneven body skin tone.",
      benefits: ["48-hour lasting richness for hands & body", "Dermatologist recommended ethically sourced cocoa"],
      howToUse: "Massage smoothly over hands, heels, and dry patches morning and evening.",
      fullIngredients: ["Water", "Theobroma Cacao Extract", "Glyceryl Stearate", "Petrolatum", "Tocopherol"],
      collection: ["natural-organic"],
      routineStep: "Hand & Body Care",
      inStock: true,
      stock: 33,
      availabilityStatus: "In Stock",
      isNew: true
    },

    // --- HAIR CARE ---
    {
      id: "prod-loreal-absolut-repair",
      brandId: "brand-loreal-professionnel",
      brandName: "L'Oréal Professionnel",
      name: "Serie Expert Absolut Repair Gold Quinoa Shampoo",
      category: "Haircare",
      subcategory: "Shampoos",
      productType: "Repair Shampoo",
      subtitle: "Gold Quinoa & Wheat Protein Salon Resurfacing Cleanser",
      price: 26,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["300ml", "500ml"],
      selectedSize: "300ml",
      skinTypes: ["Damaged Hair", "Dry Scalp"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Gold Quinoa Extract", "Hydrolyzed Wheat Protein"],
      badge: "NEW",
      image: "assets/images/products/hair/loreal-absolut-repair.jpg",
      gallery: ["assets/images/products/hair/loreal-absolut-repair.jpg"],
      description: "Instant resurfacing shampoo co-developed with hair professionals to reduce surface hair damage while leaving strands lightweight and luminous.",
      benefits: ["Up to 77% reduction in surface fiber damage", "High-shine salon bounce with zero weigh-down"],
      howToUse: "Work evenly into wet hair, emulsify into creamy lather, and rinse thoroughly.",
      fullIngredients: ["Aqua", "Sodium Laureth Sulfate", "Cocamidopropyl Betaine", "Chenopodium Quinoa Seed Extract"],
      collection: [],
      routineStep: "Shampoo",
      inStock: true,
      stock: 27,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-olaplex-no3",
      brandId: "brand-olaplex",
      brandName: "Olaplex",
      name: "No. 3 Hair Perfector Bond Building Treatment",
      category: "Haircare",
      subcategory: "Hair Treatments",
      productType: "Bond Treatment",
      subtitle: "Bis-Aminopropyl Diglycol Dimaleate Pre-Wash Repair",
      price: 30,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["100ml", "250ml"],
      selectedSize: "100ml",
      skinTypes: ["Bleached Hair", "Damaged Hair", "All Hair Types"],
      concerns: [],
      actives: ["Bis-Aminopropyl Diglycol Dimaleate", "Aloe Leaf Juice", "Jojoba Seed Oil"],
      badge: "NEW",
      image: "assets/images/products/hair/olaplex-no3.png",
      gallery: ["assets/images/products/hair/olaplex-no3.png"],
      description: "Weekly at-home bond builder that repairs disulfide bonds broken by color, chemical treatments, and daily heat styling.",
      benefits: ["Clinically strengthens weak, brittle strands", "Visibly smoother cuticle structure in 10 minutes"],
      howToUse: "Apply generously to damp towel-dried hair from roots to ends for 10+ minutes, then rinse and shampoo.",
      fullIngredients: ["Water", "Bis-Aminopropyl Diglycol Dimaleate", "Propylene Glycol", "Cetearyl Alcohol"],
      collection: [],
      routineStep: "Hair Treatment",
      inStock: true,
      stock: 22,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-kerastase-bain-satin",
      brandId: "brand-kerastase",
      brandName: "Kérastase",
      name: "Nutritive Bain Satin Hydrating Shampoo",
      category: "Haircare",
      subcategory: "Shampoos",
      productType: "Hydrating Shampoo",
      subtitle: "Plant-Based Proteins & Niacinamide for Dry Hair",
      price: 42,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["250ml", "500ml"],
      selectedSize: "250ml",
      skinTypes: ["Dry Hair", "Fine to Medium Hair"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Niacinamide", "Plant-Based Proteins", "Glycerin"],
      badge: "NEW",
      image: "assets/images/products/hair/kerastase-bain-satin.jpg",
      gallery: ["assets/images/products/hair/kerastase-bain-satin.jpg"],
      description: "Gentle moisturizing hair bath fortified with niacinamide and plant proteins to revitalize dry lengths without heaviness.",
      benefits: ["Softens brittle ends while boosting root volume", "Restores mirror shine and moisture balance"],
      howToUse: "Apply to wet hair, massage scalp gently with fingertips, rinse, and follow with conditioner.",
      fullIngredients: ["Aqua", "Sodium Laureth Sulfate", "Sodium Lauryl Sulfate", "Niacinamide", "Hydrolyzed Corn Protein"],
      collection: ["premium-offers"],
      routineStep: "Shampoo",
      inStock: true,
      stock: 19,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-schwarzkopf-bonacure",
      brandId: "brand-schwarzkopf",
      brandName: "Schwarzkopf",
      name: "Professional Bonacure Repair Rescue Arginine Shampoo",
      category: "Haircare",
      subcategory: "Shampoos",
      productType: "Vegan Care Shampoo",
      subtitle: "Vegan Keratin + Arginine Sulfate-Free Cleanser",
      price: 20,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["250ml"],
      selectedSize: "250ml",
      skinTypes: ["Damaged Hair", "Sensitized Hair"],
      concerns: [],
      actives: ["Vegan Keratin", "Arginine", "Cell Equalizer"],
      badge: "NEW",
      image: "assets/images/products/hair/schwarzkopf-bonacure.jpg",
      gallery: ["assets/images/products/hair/schwarzkopf-bonacure.jpg"],
      description: "Clean-vegan sulfate-free cleanser featuring vegan keratin and arginine to gently clean damaged porous hair.",
      benefits: ["Improves inner hair strength and elasticity", "Free from SLS, silicones, and artificial colorants"],
      howToUse: "Massage into wet hair for 1–2 minutes and rinse clean.",
      fullIngredients: ["Aqua", "Cocamidopropyl Betaine", "Sodium Methyl Cocoyl Taurate", "Arginine"],
      collection: [],
      routineStep: "Shampoo",
      inStock: true,
      stock: 28,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-biolage-smoothproof",
      brandId: "brand-biolage",
      brandName: "Biolage",
      name: "SmoothProof Camellia Anti-Frizz Shampoo",
      category: "Haircare",
      subcategory: "Shampoos",
      productType: "Smoothing Shampoo",
      subtitle: "Camellia Seed Oil Humidity Shield Shampoo",
      price: 18,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["200ml", "400ml"],
      selectedSize: "400ml",
      skinTypes: ["Frizzy Hair", "Unruly Hair"],
      concerns: [],
      actives: ["Camellia Oleifera Seed Oil"],
      badge: "NEW",
      image: "assets/images/products/hair/biolage-smoothproof.jpg",
      gallery: ["assets/images/products/hair/biolage-smoothproof.jpg"],
      description: "Humidity-controlling salon cleanser inspired by nature's water-resistant camellia flower to polish frizz and flyaways.",
      benefits: ["Up to 97% humidity control and sleek alignment", "Color-safe vegan formula"],
      howToUse: "Apply to wet hair with massaging motion, lather, and rinse.",
      fullIngredients: ["Aqua", "Sodium Laureth Sulfate", "Coco-Betaine", "Camellia Oleifera Seed Oil"],
      collection: [],
      routineStep: "Shampoo",
      inStock: true,
      stock: 30,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-moroccanoil-treatment",
      brandId: "brand-moroccanoil",
      brandName: "Moroccanoil",
      name: "Moroccanoil Treatment Original",
      category: "Haircare",
      subcategory: "Hair Oils",
      productType: "Argan Hair Oil",
      subtitle: "Cold-Pressed Argan Oil & Linseed Conditioning Elixir",
      price: 48,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["25ml", "50ml", "100ml"],
      selectedSize: "100ml",
      skinTypes: ["All Hair Types", "Medium to Thick Hair"],
      concerns: ["Dryness & Dehydration", "Dullness & Lack of Glow"],
      actives: ["Argania Spinosa Kernel Oil", "Linum Usitatissimum Seed Extract"],
      badge: "NEW",
      image: "assets/images/products/hair/moroccanoil-treatment.jpg",
      gallery: ["assets/images/products/hair/moroccanoil-treatment.jpg"],
      description: "The pioneering argan oil treatment that primes, detangles, tames flyaways, and delivers instant diamond sheen without greasy residue.",
      benefits: ["Boosts shine by up to 118% instantly", "Speeds up blow-dry time and smooths split ends"],
      howToUse: "Warm 1–2 pumps in palms and distribute cleanly through damp or dry mid-lengths and ends.",
      fullIngredients: ["Cyclomethicone", "Dimethicone", "Argania Spinosa Kernel Oil", "Linum Usitatissimum Seed Extract"],
      collection: ["premium-offers"],
      routineStep: "Hair Oil",
      inStock: true,
      stock: 25,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-minimalist-maleic-bond",
      brandId: "brand-minimalist",
      brandName: "Minimalist",
      name: "Maleic Bond Repair Complex 5% Hair Serum",
      category: "Haircare",
      subcategory: "Hair Serums",
      productType: "Bond Hair Serum",
      subtitle: "5% Maleic Acid + Amino Acids + Argan & Squalane",
      price: 10,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["50ml"],
      selectedSize: "50ml",
      skinTypes: ["Damaged Hair", "Frizzy Hair"],
      concerns: [],
      actives: ["5% Maleic Acid Complex", "Argan Oil", "Squalane"],
      badge: "NEW",
      image: "assets/images/products/hair/minimalist-maleic-bond.jpg",
      gallery: ["assets/images/products/hair/minimalist-maleic-bond.jpg"],
      description: "Pre-shampoo bond repairing hair serum clinically powered by patented Transglutaminase Maleic Complex to strengthen heat- and UV-stressed fibers.",
      benefits: ["Reduces hair breakage during combing", "Lightweight cold-pressed oil base"],
      howToUse: "Apply through dry hair before showering, leave for 1 hour, and shampoo clean.",
      fullIngredients: ["Squalane", "Coco-Caprylate", "Argania Spinosa Kernel Oil", "Maleic Acid"],
      collection: [],
      routineStep: "Hair Serum",
      inStock: true,
      stock: 35,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-tresemme-keratin-cond",
      brandId: "brand-tresemme",
      brandName: "TRESemmé",
      name: "Keratin Smooth Conditioning Treatment",
      category: "Haircare",
      subcategory: "Conditioners",
      productType: "Smoothing Conditioner",
      subtitle: "Keratin Protein + African Marula Oil 72h Frizz Control",
      price: 9,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["190ml", "370ml"],
      selectedSize: "370ml",
      skinTypes: ["Frizzy Hair", "Wavy & Straight Hair"],
      concerns: [],
      actives: ["Hydrolyzed Keratin", "Sclerocarya Birrea (Marula) Oil"],
      badge: "NEW",
      image: "assets/images/products/hair/tresemme-keratin-cond.jpg",
      gallery: ["assets/images/products/hair/tresemme-keratin-cond.jpg"],
      description: "Silky detangling conditioner fortified with hydrolyzed keratin and cold-pressed marula oil for effortless sleek styling.",
      benefits: ["Tames flyaways and boosts glass-hair softness", "Low-sulfate color-friendly smoothness"],
      howToUse: "Apply evenly from mid-lengths to ends after shampooing, wait 2 minutes, and rinse.",
      fullIngredients: ["Aqua", "Cetearyl Alcohol", "Dimethicone", "Hydrolyzed Keratin", "Sclerocarya Birrea Seed Oil"],
      collection: [],
      routineStep: "Conditioner",
      inStock: true,
      stock: 40,
      availabilityStatus: "In Stock",
      isNew: true
    },

    // --- MEN'S GROOMING ---
    {
      id: "prod-nivea-men-face-wash",
      brandId: "brand-nivea-men",
      brandName: "NIVEA MEN",
      name: "Deep Impact Intense Clean Face Wash",
      category: "Men's Grooming",
      subcategory: "Face Wash",
      productType: "Men's Face Wash",
      subtitle: "Black Carbon Mineral Clay Purifier for Oil & Pollution",
      price: 7,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["100g"],
      selectedSize: "100g",
      skinTypes: ["Oily", "Combination", "Normal"],
      concerns: ["Acne & Breakouts"],
      actives: ["Activated Charcoal Powder", "Glycerin"],
      badge: "NEW",
      image: "assets/images/products/mens-grooming/nivea-men-face-wash.jpg",
      gallery: ["assets/images/products/mens-grooming/nivea-men-face-wash.jpg"],
      description: "Deep-cleaning black carbon facial cleanser formulated to absorb excess sebum and urban impurities without leaving skin tight.",
      benefits: ["Instant clean matte finish", "Unclogs stubborn T-zone pores"],
      howToUse: "Lather a small amount over wet face morning and night, avoiding eyes, then rinse.",
      fullIngredients: ["Aqua", "Glycerin", "Myristic Acid", "Charcoal Powder"],
      collection: ["daily-skincare-essentials"],
      routineStep: "Cleanse",
      inStock: true,
      stock: 36,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-the-man-co-beard-oil",
      brandId: "brand-the-man-company",
      brandName: "The Man Company",
      name: "Beard Growth Oil with 3% RootBioTec & Thyme",
      category: "Men's Grooming",
      subcategory: "Beard Care",
      productType: "Beard Oil",
      subtitle: "RootBioTec + Thyme, Argan & Almond Beard Nourishment",
      price: 9,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["30ml"],
      selectedSize: "30ml",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["3% RootBioTec", "Thyme Oil", "Argan Oil", "Sweet Almond Oil"],
      badge: "NEW",
      image: "assets/images/products/mens-grooming/the-man-co-beard-oil.jpg",
      gallery: ["assets/images/products/mens-grooming/the-man-co-beard-oil.jpg"],
      description: "Lightweight beard conditioning oil combining basil root extract and cold-pressed botanical oils to soften coarse bristles and relieve itchiness.",
      benefits: ["Softens wiry facial hair cleanly", "Moisturizes underlying skin without greasiness"],
      howToUse: "Warm 3–4 drops in hands and massage into clean, towel-dried beard and skin beneath.",
      fullIngredients: ["Prunus Amygdalus Dulcis Oil", "Argania Spinosa Kernel Oil", "Ocimum Basilicum Extract"],
      collection: [],
      routineStep: "Beard Care",
      inStock: true,
      stock: 28,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-gillette-fusion5",
      brandId: "brand-gillette",
      brandName: "Gillette",
      name: "Fusion5 Men's Razor with Precision Trimmer",
      category: "Men's Grooming",
      subcategory: "Shaving Essentials",
      productType: "Shaving Razor",
      subtitle: "5 Anti-Friction Blades + Lubrication Strip + Back Precision Trimmer",
      price: 14,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Handle + 1 Cartridge", "Handle + 2 Cartridges"],
      selectedSize: "Handle + 1 Cartridge",
      skinTypes: ["All Skin Types", "Sensitive"],
      concerns: ["Sensitive & Reactive Skin"],
      actives: ["Anti-Friction Coated 5-Blade Cartridge", "Lubrastrip"],
      badge: "NEW",
      image: "assets/images/products/mens-grooming/gillette-fusion5.jpg",
      gallery: ["assets/images/products/mens-grooming/gillette-fusion5.jpg"],
      description: "Precision 5-blade razor with comfort microfins and back detailing edge delivering an effortlessly close, irritation-free shave.",
      benefits: ["Up to 20 comfortable shaves per refill blade", "Back precision blade defines sideburns and under-nose lines"],
      howToUse: "Glide lightly with the grain over damp skin cushioned with shaving foam.",
      fullIngredients: ["PEG-115M", "PEG-7M", "PEG-100", "Silica", "Tocopheryl Acetate"],
      collection: [],
      routineStep: "Shaving",
      inStock: true,
      stock: 30,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-beardo-godfather",
      brandId: "brand-beardo",
      brandName: "Beardo",
      name: "Godfather Eau de Parfum",
      category: "Men's Grooming",
      subcategory: "Men's Fragrances",
      productType: "Men's Eau de Parfum",
      subtitle: "Silician Mint, Spicy Lemon, Geranium & Haitian Vetiver",
      price: 18,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["50ml", "100ml"],
      selectedSize: "100ml",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["Italian Mint", "Green Apple", "Tonka Bean", "Vetiver"],
      badge: "NEW",
      image: "assets/images/products/mens-grooming/beardo-godfather.webp",
      gallery: ["assets/images/products/mens-grooming/beardo-godfather.webp"],
      description: "Bold aromatic-woody Eau de Parfum transitioning from crisp mint and citrus into warm tonka bean and Haitian vetiver.",
      benefits: ["High-concentration parfum oil for all-evening hold", "Sophisticated matte-black gold cap flacon"],
      howToUse: "Spray onto neck and pulse points from 15 cm away.",
      fullIngredients: ["Extra Neutral Alcohol", "Perfume", "Aqua", "Diethyl Phthalate"],
      collection: [],
      routineStep: "Fragrance",
      inStock: true,
      stock: 25,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-ustraa-beard-growth",
      brandId: "brand-ustraa",
      brandName: "Ustraa",
      name: "Beard Growth Oil with Redensyl & Argan",
      category: "Men's Grooming",
      subcategory: "Beard Care",
      productType: "Beard Growth Oil",
      subtitle: "Redensyl + Moroccan Argan + Castor Oil Density Boost",
      price: 10,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["35ml", "60ml"],
      selectedSize: "35ml",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["Redensyl", "Argania Spinosa Oil", "Acai Berry Oil"],
      badge: "NEW",
      image: "assets/images/products/mens-grooming/ustraa-beard-growth.jpg",
      gallery: ["assets/images/products/mens-grooming/ustraa-beard-growth.jpg"],
      description: "Mineral-oil-free beard growth oil formulated with Redensyl and 8 cold-pressed botanical oils to nourish follicles and condition beard hairs.",
      benefits: ["Non-sticky lightweight absorption", "Free from mineral oil, petrolatum, and silicones"],
      howToUse: "Massage gently into beard skin in upward circles before sleep.",
      fullIngredients: ["Helianthus Annuus Seed Oil", "Argania Spinosa Oil", "Ricinus Communis Oil", "Redensyl"],
      collection: [],
      routineStep: "Beard Care",
      inStock: true,
      stock: 32,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-loreal-men-hydra",
      brandId: "brand-loreal-men-expert",
      brandName: "L'Oréal Men Expert",
      name: "Hydra Energetic Anti-Fatigue 24H Moisturiser",
      category: "Men's Grooming",
      subcategory: "Men's Skincare",
      productType: "Men's Moisturizer",
      subtitle: "Vitamin C + Taurine Wake-Up Gel Cream",
      price: 15,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["50ml"],
      selectedSize: "50ml",
      skinTypes: ["Normal", "Combination", "Dry"],
      concerns: ["Dullness & Lack of Glow", "Dryness & Dehydration"],
      actives: ["Ascorbyl Glucoside (Vitamin C)", "Caffeine", "Guarana Extract"],
      badge: "NEW",
      image: "assets/images/products/mens-grooming/loreal-men-hydra.jpg",
      gallery: ["assets/images/products/mens-grooming/loreal-men-hydra.jpg"],
      description: "Cooling daily moisturizer designed for fatigued men's skin, instantly fighting dull tone, tightness, and dark circles.",
      benefits: ["24-hour matte hydration without shine", "Energizing non-greasy absorption even over stubble"],
      howToUse: "Smooth 1 pump onto face and neck morning and night after cleansing or shaving.",
      fullIngredients: ["Aqua", "Glycerin", "Alcohol Denat.", "Ascorbyl Glucoside", "Caffeine"],
      collection: ["daily-skincare-essentials"],
      routineStep: "Moisturizer",
      inStock: true,
      stock: 29,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-kerastase-genesis-homme",
      brandId: "brand-kerastase",
      brandName: "Kérastase",
      name: "Genesis Homme Bain de Force Quotidien Shampoo",
      category: "Men's Grooming",
      subcategory: "Hair Care",
      productType: "Thickening Shampoo",
      subtitle: "Creatine + Ginger Root Daily Purifying Hair Bath",
      price: 38,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["250ml"],
      selectedSize: "250ml",
      skinTypes: ["Weakened Hair", "Thinning Hair"],
      concerns: [],
      actives: ["Creatine", "Zingiber Officinale Root Extract"],
      badge: "NEW",
      image: "assets/images/products/mens-grooming/kerastase-genesis-homme.jpg",
      gallery: ["assets/images/products/mens-grooming/kerastase-genesis-homme.jpg"],
      description: "Daily fortifying cleanser engineered for men's hair prone to thinning, leaving scalp invigorated and hair fuller to the touch.",
      benefits: ["Removes scalp buildup gently while fortifying roots", "Softens and plumps weakened fibers"],
      howToUse: "Massage gently through wet scalp and hair, let sit 1 minute, and rinse cleanly.",
      fullIngredients: ["Aqua", "Sodium Laureth Sulfate", "Creatine", "Zingiber Officinale Root Extract"],
      collection: ["premium-offers"],
      routineStep: "Hair Wash",
      inStock: true,
      stock: 17,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-bsc-shaving-foam",
      brandId: "brand-bsc",
      brandName: "Bombay Shaving Company",
      name: "Charcoal Shaving Foam with Aloe & Tea Tree",
      category: "Men's Grooming",
      subcategory: "Shaving Essentials",
      productType: "Shaving Foam",
      subtitle: "Activated Bamboo Charcoal + Aloe Vera + Menthol Glide Foam",
      price: 6,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["200g"],
      selectedSize: "200g",
      skinTypes: ["Oily", "Combination", "Sensitive"],
      concerns: ["Sensitive & Reactive Skin"],
      actives: ["Activated Charcoal", "Aloe Vera Extract", "Tea Tree Oil"],
      badge: "NEW",
      image: "assets/images/products/mens-grooming/bsc-shaving-foam.webp",
      gallery: ["assets/images/products/mens-grooming/bsc-shaving-foam.webp"],
      description: "Whipped cushioned shaving lather enriched with bamboo charcoal and soothing aloe to prevent razor nicks and leave pores clean.",
      benefits: ["Thick cloud-like foam cushions razor glide", "Zero sulfates or harsh propellant burn"],
      howToUse: "Shake can well, dispense a walnut-sized dollop onto damp bristles, shave, and rinse.",
      fullIngredients: ["Water", "Stearic Acid", "Triethanolamine", "Charcoal Powder", "Aloe Barbadensis Extract"],
      collection: [],
      routineStep: "Shaving",
      inStock: true,
      stock: 34,
      availabilityStatus: "In Stock",
      isNew: true
    },

    // --- NAILS ---
    {
      id: "prod-opi-nail-lacquer",
      brandId: "brand-opi",
      brandName: "OPI",
      name: "Nail Lacquer — Big Apple Red / Bubble Bath",
      category: "Nails",
      subcategory: "Nail Polishes",
      productType: "Nail Polish",
      subtitle: "Up to 7 Days of Salon High-Shine & Chip-Resistant Color",
      price: 12,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Big Apple Red • 15ml", "Bubble Bath • 15ml", "Lincoln Park After Dark • 15ml"],
      shades: ["Big Apple Red", "Bubble Bath", "Lincoln Park After Dark"],
      selectedSize: "Big Apple Red • 15ml",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["ProWide Brush Lacquer Formula"],
      badge: "NEW",
      image: "assets/images/products/nails/opi-nail-lacquer.jpg",
      gallery: ["assets/images/products/nails/opi-nail-lacquer.jpg"],
      description: "Salon-icon fast-drying OPI Nail Lacquer equipped with the ProWide brush for streak-free full pigment coverage.",
      benefits: ["Rich mirror-finish pigment with up to 7-day hold", "Easy salon-precision ProWide applicator"],
      howToUse: "Apply OPI Base Coat, two thin coats of lacquer, and finish with top coat.",
      fullIngredients: ["Butyl Acetate", "Ethyl Acetate", "Nitrocellulose", "Tosylamide/Epoxy Resin"],
      collection: ["bridal-glow"],
      routineStep: "Nail Color",
      inStock: true,
      stock: 32,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-lakme-gel-stylist",
      brandId: "brand-lakme",
      brandName: "Lakmé",
      name: "Absolute Gel Stylist Nail Color",
      category: "Nails",
      subcategory: "Gel Nail Colors",
      productType: "Gel Nail Color",
      subtitle: "One-Stroke Rich Gel Gloss Color without UV Lamp",
      price: 6,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Scarlet Red • 12ml", "Petal Blush • 12ml", "Ivory Silk • 12ml"],
      shades: ["Scarlet Red", "Petal Blush", "Ivory Silk"],
      selectedSize: "Scarlet Red • 12ml",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["High-Gloss Gel Polymers"],
      badge: "NEW",
      image: "assets/images/products/nails/lakme-gel-stylist.jpg",
      gallery: ["assets/images/products/nails/lakme-gel-stylist.jpg"],
      description: "Gel-like glossy manicure color offering rich single-stroke opacity and cushion-plump shine that dries cleanly in air.",
      benefits: ["Mirror gel finish without UV lamp curing", "Wide fan brush hugs nail curves effortlessly"],
      howToUse: "Sweep 1–2 coats over clean bare or base-coated nails.",
      fullIngredients: ["Butyl Acetate", "Ethyl Acetate", "Nitrocellulose", "Acetyl Tributyl Citrate"],
      collection: [],
      routineStep: "Nail Color",
      inStock: true,
      stock: 40,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-faces-splash-nail",
      brandId: "brand-faces-canada",
      brandName: "Faces Canada",
      name: "Splash Nail Enamel",
      category: "Nails",
      subcategory: "Nail Polishes",
      productType: "Nail Enamel",
      subtitle: "Chip-Resistant High Gloss Quick-Dry Nail Polish",
      price: 4,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Snowflakes • 8ml", "Rosewood • 8ml", "Midnight Berry • 8ml"],
      shades: ["Snowflakes", "Rosewood", "Midnight Berry"],
      selectedSize: "Rosewood • 8ml",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["Color-Lock Resin"],
      badge: "NEW",
      image: "assets/images/products/nails/faces-splash-nail.jpg",
      gallery: ["assets/images/products/nails/faces-splash-nail.jpg"],
      description: "Lightweight travel-friendly nail enamel fortified for fast drying, even self-leveling shine, and chip resistance.",
      benefits: ["High-gloss finish in 60 seconds", "Non-yellowing gentle formula"],
      howToUse: "Apply two coats cleanly over base-coated nails.",
      fullIngredients: ["Ethyl Acetate", "Butyl Acetate", "Nitrocellulose", "Isopropyl Alcohol"],
      collection: [],
      routineStep: "Nail Color",
      inStock: true,
      stock: 45,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-sally-hansen-miracle-gel",
      brandId: "brand-sally-hansen",
      brandName: "Sally Hansen",
      name: "Miracle Gel Nail Polish",
      category: "Nails",
      subcategory: "Gel Nail Colors",
      productType: "Gel Nail Polish",
      subtitle: "Long-Wear Salon Gel Color with Zero UV Lamp Needed",
      price: 11,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Rhapsody Red • 14.7ml", "Birthday Suit • 14.7ml", "Tidal Wave • 14.7ml"],
      shades: ["Rhapsody Red", "Birthday Suit", "Tidal Wave"],
      selectedSize: "Rhapsody Red • 14.7ml",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["Oligomer Gel System"],
      badge: "NEW",
      image: "assets/images/products/nails/sally-hansen-miracle-gel.jpg",
      gallery: ["assets/images/products/nails/sally-hansen-miracle-gel.jpg"],
      description: "Chip-resistant two-step home gel manicure engineered to lock glossy salon color for up to 8 days without a UV light.",
      benefits: ["Removed cleanly with regular nail polish remover", "Smooth contoured salon brush"],
      howToUse: "Apply 2 coats on clean dry nails without base coat and seal with Miracle Gel Top Coat.",
      fullIngredients: ["Butyl Acetate", "Ethyl Acetate", "Nitrocellulose", "Isosorbide Dicaprylate/Caprate"],
      collection: ["bridal-glow"],
      routineStep: "Gel Polish",
      inStock: true,
      stock: 30,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-colorbar-nail-lacquer",
      brandId: "brand-colorbar",
      brandName: "Colorbar",
      name: "Luxe Nail Lacquer with Calcium & Biotin",
      category: "Nails",
      subcategory: "Nail Polishes",
      productType: "Vegan Nail Lacquer",
      subtitle: "Calcium + Biotin Fortified Mirror-Shine Nail Color",
      price: 6,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Coral Bliss • 12ml", "Peach Fuzz • 12ml", "Rosewood Glaze • 12ml"],
      shades: ["Coral Bliss", "Peach Fuzz", "Rosewood Glaze"],
      selectedSize: "Coral Bliss • 12ml",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["Calcium Pantothenate", "Biotin"],
      badge: "NEW",
      image: "assets/images/products/nails/colorbar-nail-lacquer.jpg",
      gallery: ["assets/images/products/nails/colorbar-nail-lacquer.jpg"],
      description: "Luxury high-shine 7-free vegan nail lacquer fortified with calcium and biotin to strengthen nail plates while wearing rich color.",
      benefits: ["Non-toxic 7-free vegan formula", "Calcium and biotin guard against peeling nails"],
      howToUse: "Glide one smooth stroke down the center and one down each side.",
      fullIngredients: ["Butyl Acetate", "Ethyl Acetate", "Nitrocellulose", "Biotin", "Calcium Pantothenate"],
      collection: [],
      routineStep: "Nail Color",
      inStock: true,
      stock: 34,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-nykaa-nail-enamel",
      brandId: "brand-nykaa",
      brandName: "Nykaa",
      name: "Breathable Gloss Nail Enamel",
      category: "Nails",
      subcategory: "Nail Polishes",
      productType: "Nail Enamel",
      subtitle: "Avocado Oil Infused High-Pigment Chip-Resistant Shade",
      price: 5,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["French Macaron • 9ml", "Berry Compote • 9ml", "Nude Cashmere • 9ml"],
      shades: ["French Macaron", "Berry Compote", "Nude Cashmere"],
      selectedSize: "Nude Cashmere • 9ml",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["Persea Gratissima (Avocado) Oil", "UV Absorbers"],
      badge: "NEW",
      image: "assets/images/products/nails/nykaa-nail-enamel.jpg",
      gallery: ["assets/images/products/nails/nykaa-nail-enamel.jpg"],
      description: "Plush nail enamel fortified with avocado oil to leave nails strong, glossy, and nourished even underneath saturated color.",
      benefits: ["Quick-drying UV-protected pigment", "Avocado oil prevents nail brittleness"],
      howToUse: "Paint two even coats and allow 90 seconds to set completely.",
      fullIngredients: ["Butyl Acetate", "Ethyl Acetate", "Nitrocellulose", "Persea Gratissima Oil"],
      collection: [],
      routineStep: "Nail Color",
      inStock: true,
      stock: 38,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-opi-nail-envy",
      brandId: "brand-opi",
      brandName: "OPI",
      name: "Nail Envy Original Nail Strengthener",
      category: "Nails",
      subcategory: "Nail Treatments",
      productType: "Nail Strengthener",
      subtitle: "Tri-Flex Technology + Biotin, Calcium & Vitamins A, C & E",
      price: 20,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["15ml"],
      selectedSize: "15ml",
      skinTypes: ["Weak & Peeling Nails"],
      concerns: [],
      actives: ["Tri-Flex Technology", "Biotin", "Calcium", "Vitamins A, C & E"],
      badge: "NEW",
      image: "assets/images/products/nails/opi-nail-envy.jpg",
      gallery: ["assets/images/products/nails/opi-nail-envy.jpg"],
      description: "Cult nail-hardening treatment powered by Tri-Flex Technology, vitamins, and calcium to restore weak, peeling nails within one week.",
      benefits: ["Builds hard, chip-resistant natural nails", "Clear satin sheen works alone or as a base coat"],
      howToUse: "Apply two coats on bare nails initially, then add one coat every other day for 7 days before removing.",
      fullIngredients: ["Ethyl Acetate", "Butyl Acetate", "Nitrocellulose", "Biotin", "Calcium Pantothenate"],
      collection: [],
      routineStep: "Nail Treatment",
      inStock: true,
      stock: 24,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-sally-hansen-cuticle-oil",
      brandId: "brand-sally-hansen",
      brandName: "Sally Hansen",
      name: "Vitamin E Nail & Cuticle Oil",
      category: "Nails",
      subcategory: "Nail Care",
      productType: "Cuticle Oil",
      subtitle: "Wheat Germ, Apricot Kernel & Vitamin E Moisture Complex",
      price: 8,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["13.3ml"],
      selectedSize: "13.3ml",
      skinTypes: ["Dry Cuticles", "Brittle Nails"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Tocopheryl Acetate (Vitamin E)", "Prunus Armeniaca Oil", "Panthenol"],
      badge: "NEW",
      image: "assets/images/products/nails/sally-hansen-cuticle-oil.png",
      gallery: ["assets/images/products/nails/sally-hansen-cuticle-oil.png"],
      description: "Silky cuticle conditioning elixir combining natural vitamin E, apricot kernel oil, and aloe to nourish ragged cuticles and dry nail beds.",
      benefits: ["Immediately softens flaky nail borders", "Boosts flexible resilience against snapping"],
      howToUse: "Brush lightly over cuticles and bare nails nightly, then massage gently inward.",
      fullIngredients: ["Carthamus Tinctorius Seed Oil", "Tocopheryl Acetate", "Prunus Armeniaca Kernel Oil", "Panthenol"],
      collection: [],
      routineStep: "Cuticle Care",
      inStock: true,
      stock: 36,
      availabilityStatus: "In Stock",
      isNew: true
    },

    // --- BEAUTY TOOLS & ACCESSORIES ---
    {
      id: "prod-real-techniques-brushes",
      brandId: "brand-real-techniques",
      brandName: "Real Techniques",
      name: "Everyday Essentials 5-Piece Makeup Brush & Sponge Set",
      category: "Tools & Accessories",
      subcategory: "Makeup Brushes",
      productType: "Brush Set",
      subtitle: "Blush, Expert Face, Setting, Deluxe Crease Brushes + Miracle Sponge",
      price: 20,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["5-Piece Full Face Set"],
      selectedSize: "5-Piece Full Face Set",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["UltraPlush Synthetic Bristles"],
      badge: "NEW",
      image: "assets/images/products/tools/real-techniques-brushes.jpg",
      gallery: ["assets/images/products/tools/real-techniques-brushes.jpg"],
      description: "All-in-one makeup artistry starter kit featuring UltraPlush synthetic brushes and the Miracle Complexion Sponge for seamless blending.",
      benefits: ["Handles liquid, cream, and powder formulations cleanly", "100% cruelty-free aluminum ferrules"],
      howToUse: "Use damp Miracle Sponge for base, RT 200 for buffing cream contour, and RT 400 for diffused blush.",
      fullIngredients: ["Synthetic Taklon Bristles", "Lightweight Aluminum Handle", "Latex-Free Foam"],
      collection: ["bridal-glow"],
      routineStep: "Makeup Tools",
      inStock: true,
      stock: 28,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-beautyblender-original",
      brandId: "brand-beautyblender",
      brandName: "Beautyblender",
      name: "Original Edgeless Aqua-Activated Makeup Sponge",
      category: "Tools & Accessories",
      subcategory: "Beauty Sponges",
      productType: "Makeup Sponge",
      subtitle: "Latex-Free Open-Cell Foam for Airbrushed Second-Skin Blending",
      price: 20,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["1 Original Pink Sponge"],
      selectedSize: "1 Original Pink Sponge",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["Aqua-Activated Open-Cell Foam"],
      badge: "NEW",
      image: "assets/images/products/tools/beautyblender-original.png",
      gallery: ["assets/images/products/tools/beautyblender-original.png"],
      description: "Award-winning teardop blender designed with open-cell foam that absorbs water first so your foundation stays on skin rather than inside the sponge.",
      benefits: ["Zero harsh edges or streak lines", "Expands cleanly for airbrushed stippling"],
      howToUse: "Wet thoroughly with water, squeeze out excess using a towel, and bounce foundation across face.",
      fullIngredients: ["Latex-Free Hydrophilic Polyurethane Foam"],
      collection: ["bridal-glow"],
      routineStep: "Makeup Tools",
      inStock: true,
      stock: 32,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-foreo-luna",
      brandId: "brand-foreo",
      brandName: "FOREO",
      name: "LUNA Facial Cleansing Brush Device",
      category: "Tools & Accessories",
      subcategory: "Cleansing Devices",
      productType: "Sonic Cleanser Device",
      subtitle: "T-Sonic Pulsations & Ultra-Hygienic Silicone Cleansing Brush",
      price: 89,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Pearl Pink Device"],
      selectedSize: "Pearl Pink Device",
      skinTypes: ["All Skin Types", "Sensitive"],
      concerns: ["Acne & Breakouts", "Dullness & Lack of Glow"],
      actives: ["8,000 T-Sonic Pulsations/Min", "Medical-Grade Silicone"],
      badge: "NEW",
      image: "assets/images/products/tools/foreo-luna.jpg",
      gallery: ["assets/images/products/tools/foreo-luna.jpg"],
      description: "Non-porous silicone sonic cleansing device sweeping away 99% of excess sebum, sunscreen residue, and grime without abrasive bristles.",
      benefits: ["35x more hygienic than nylon bristles", "Compact waterproof Swedish ergonomic design"],
      howToUse: "Dampen face, apply cleanser, and glide device in circular strokes for 60 seconds before rinsing.",
      fullIngredients: ["Body-Safe Medical Silicone", "ABS Medical Polymer"],
      collection: ["premium-offers"],
      routineStep: "Cleanse Tool",
      inStock: true,
      stock: 15,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-philips-facial-remover",
      brandId: "brand-philips",
      brandName: "Philips",
      name: "5000 Series Gentle Facial Hair Remover with LED Mirror",
      category: "Tools & Accessories",
      subcategory: "Facial Tools",
      productType: "Facial Hair Remover",
      subtitle: "Hypoallergenic Precision Head + 360° Halo LED Light",
      price: 29,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Rose Gold Kit (Battery + Brush)"],
      selectedSize: "Rose Gold Kit (Battery + Brush)",
      skinTypes: ["All Skin Types", "Sensitive"],
      concerns: [],
      actives: ["Self-Sharpening Hypoallergenic Foil"],
      badge: "NEW",
      image: "assets/images/products/tools/philips-facial-remover.jpg",
      gallery: ["assets/images/products/tools/philips-facial-remover.jpg"],
      description: "Painless pocket trimmer featuring a self-sharpening protective head and built-in mirror for effortless peach-fuzz removal.",
      benefits: ["Painless close glide without nicks or irritation", "Preps ultra-smooth canvas before foundation"],
      howToUse: "Hold skin taut and glide flat rotating head slowly in circular motions.",
      fullIngredients: ["Hypoallergenic Stainless Foil", "LED Ring Housing"],
      collection: [],
      routineStep: "Facial Tool",
      inStock: true,
      stock: 22,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-ghd-gold-styler",
      brandId: "brand-ghd",
      brandName: "GHD",
      name: "Gold Professional Hair Styler Straightener",
      category: "Tools & Accessories",
      subcategory: "Hair Styling Tools",
      productType: "Hair Straightener",
      subtitle: "Dual-Zone 185°C Optimum Styling Heat Ceramic Plates",
      price: 199,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Standard 1-Inch Plates"],
      selectedSize: "Standard 1-Inch Plates",
      skinTypes: ["All Hair Types"],
      concerns: [],
      actives: ["Dual-Zone Thermal Sensors"],
      badge: "NEW",
      image: "assets/images/products/tools/ghd-gold-styler.jpg",
      gallery: ["assets/images/products/tools/ghd-gold-styler.jpg"],
      description: "Salon-standard ceramic straightener equipped with dual heat sensors maintaining an even 185°C across both plates for sleek glossy waves.",
      benefits: ["25-second rapid heat-up with auto sleep mode", "Smooth rounded barrel glides cleanly for curls or sleek glass hair"],
      howToUse: "Mist dry hair with heat protectant and glide smoothly from root to tip in small sections.",
      fullIngredients: ["Floating Ceramic Plates", "Dual Thermal Sensors"],
      collection: ["premium-offers"],
      routineStep: "Hair Tool",
      inStock: true,
      stock: 14,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-vega-brush-set",
      brandId: "brand-vega",
      brandName: "Vega",
      name: "Essential 6-Piece Pro Makeup Brush Set with Pouch",
      category: "Tools & Accessories",
      subcategory: "Makeup Brushes",
      productType: "Brush Set",
      subtitle: "Powder, Blush, Foundation, Eyeshadow, Eye Applicator & Groomer",
      price: 14,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Set of 6 + Travel Pouch"],
      selectedSize: "Set of 6 + Travel Pouch",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["Soft Synthetic Hair Bristles"],
      badge: "NEW",
      image: "assets/images/products/tools/vega-brush-set.jpg",
      gallery: ["assets/images/products/tools/vega-brush-set.jpg"],
      description: "Everyday curated travel brush kit housing six precision synthetic face and eye brushes in a compact foldable organizer pouch.",
      benefits: ["Ultra-soft skin-friendly fibers", "Compact travel wallet keeps bristles protected"],
      howToUse: "Buff liquid foundation smoothly, sweep blush onto cheekbones, and wash brushes bi-weekly.",
      fullIngredients: ["Synthetic Fiber Bristles", "Ergonomic Resin Handles"],
      collection: [],
      routineStep: "Makeup Tools",
      inStock: true,
      stock: 30,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-tweezerman-slant-tweezer",
      brandId: "brand-tweezerman",
      brandName: "Tweezerman",
      name: "Classic Precision Stainless Slant Tweezer",
      category: "Tools & Accessories",
      subcategory: "Beauty Accessories",
      productType: "Brow Tweezer",
      subtitle: "Hand-Filed 25° Slanted Tips for Effortless Brow Shaping",
      price: 24,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Standard • Rose / Matte"],
      selectedSize: "Standard • Rose / Matte",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["Calibrated Tension Stainless Steel"],
      badge: "NEW",
      image: "assets/images/products/tools/tweezerman-slant-tweezer.jpg",
      gallery: ["assets/images/products/tools/tweezerman-slant-tweezer.jpg"],
      description: "Iconic Allure Best of Beauty winning tweezer featuring perfectly aligned hand-filed 25° tips to pull individual stray hairs cleanly.",
      benefits: ["Superior calibrated tension reduces breakage", "Stainless steel sterilizes cleanly"],
      howToUse: "Grip hair close to the root and pluck gently in the direction of hair growth.",
      fullIngredients: ["Medical-Grade Stainless Steel"],
      collection: [],
      routineStep: "Brow Tool",
      inStock: true,
      stock: 28,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-tangle-teezer-original",
      brandId: "brand-tangle-teezer",
      brandName: "Tangle Teezer",
      name: "The Original Two-Tiered Detangling Hairbrush",
      category: "Tools & Accessories",
      subcategory: "Beauty Accessories",
      productType: "Detangling Brush",
      subtitle: "Patented Soft-Flex Teeth for Wet & Dry Hair without Breakage",
      price: 16,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Pink Cupid / Standard"],
      selectedSize: "Pink Cupid / Standard",
      skinTypes: ["All Hair Types", "Curly & Fine Hair"],
      concerns: [],
      actives: ["Two-Tiered Regular-Flex Teeth"],
      badge: "NEW",
      image: "assets/images/products/tools/tangle-teezer-original.png",
      gallery: ["assets/images/products/tools/tangle-teezer-original.png"],
      description: "Palm-ergonomic brush featuring long detangling teeth and short smoothing teeth to release knots painlessly from roots to tips.",
      benefits: ["Minimizes split ends and mechanical shedding", "Glides effortlessly through conditioner in shower"],
      howToUse: "Brush gently starting from ends upward on wet or dry hair.",
      fullIngredients: ["Flexible Polymer Resin Teeth"],
      collection: [],
      routineStep: "Hair Tool",
      inStock: true,
      stock: 33,
      availabilityStatus: "In Stock",
      isNew: true
    },

    // --- GIFT SETS ---
    {
      id: "prod-laneige-lip-set",
      brandId: "brand-laneige",
      brandName: "Laneige",
      name: "Midnight Minis Lip Sleeping Mask Gift Set",
      category: "Gift Sets",
      subcategory: "Skincare Gift Sets",
      productType: "Lip Care Gift Set",
      subtitle: "Assorted Berry, Gummy Bear, Mango & Peppermint Deluxe Jars",
      price: 22,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Set of 5 × 3g"],
      selectedSize: "Set of 5 × 3g",
      skinTypes: ["All Skin Types", "Dry"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Berry Fruit Complex", "Murumuru Butter", "Vitamin C"],
      badge: "NEW",
      image: "assets/images/products/gift-sets/laneige-lip-set.jpg",
      gallery: ["assets/images/products/gift-sets/laneige-lip-set.jpg"],
      description: "Collector's limited edition Laneige holiday coffret housing five flavor variations of the iconic Moisture Wrap overnight lip mask.",
      benefits: ["Ready-to-gift keepsake holiday packaging", "Overnight berry antioxidant lip smoothing"],
      howToUse: "Smooth generously onto clean lips before bedtime.",
      fullIngredients: ["Diisostearyl Malate", "Shea Butter", "Murumuru Seed Butter", "Vitamin C"],
      collection: ["korean-skincare", "bridal-glow"],
      routineStep: "Gift Set",
      inStock: true,
      stock: 24,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-body-shop-gift-set",
      brandId: "brand-the-body-shop",
      brandName: "The Body Shop",
      name: "Nourishing Shea Essential Body Care Gift Set",
      category: "Gift Sets",
      subcategory: "Body Care Sets",
      productType: "Body Care Coffret",
      naturalOrganic: true,
      subtitle: "Shea Shower Cream, Body Butter, Mist & Bath Lily Duo Box",
      price: 38,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["4-Piece Gift Box"],
      selectedSize: "4-Piece Gift Box",
      skinTypes: ["Dry", "Normal", "Sensitive"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Community Fair Trade Shea Butter", "Glycerin"],
      badge: "NEW",
      image: "assets/images/products/gift-sets/body-shop-gift-set.jpg",
      gallery: ["assets/images/products/gift-sets/body-shop-gift-set.jpg"],
      description: "Complete nuttiness-warm bath ritual gift box enriched with handcrafted Ghanaian shea butter for dry-to-very-dry skin gifting.",
      benefits: ["Head-to-toe moisture ritual in plastic-free box", "100% vegan body care collection"],
      howToUse: "Cleanse with shower cream, buff dry towel, and seal in hydration with Shea Body Butter.",
      fullIngredients: ["Butyrospermum Parkii Butter", "Aqua", "Glycerin"],
      collection: ["natural-organic"],
      routineStep: "Gift Set",
      inStock: true,
      stock: 20,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-rituals-sakura-set",
      brandId: "brand-rituals",
      brandName: "Rituals",
      name: "The Ritual of Sakura Renewing Medium Gift Set",
      category: "Gift Sets",
      subcategory: "Luxury Gift Boxes",
      productType: "Luxury Bath Box",
      subtitle: "Cherry Blossom Foaming Shower Gel, Body Scrub, Cream & Diffuser",
      price: 49,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["4-Piece Signature Coffret"],
      selectedSize: "4-Piece Signature Coffret",
      skinTypes: ["All Skin Types"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Prunus Serrulata Blossom Extract", "Oryza Sativa Milk"],
      badge: "NEW",
      image: "assets/images/products/gift-sets/rituals-sakura-set.png",
      gallery: ["assets/images/products/gift-sets/rituals-sakura-set.png"],
      description: "Origami-inspired luxury keepsake coffret uniting cherry blossom and organic rice milk bath formulas to celebrate new beginnings.",
      benefits: ["Reusable luxury keepsake storage box", "Delicate creamy floral cherry blossom aroma"],
      howToUse: "Foam gel in warm bath, exfoliate with scrub, and finish with rich Sakura body cream.",
      fullIngredients: ["Aqua", "Oryza Sativa Extract", "Prunus Serrulata Flower Extract", "Glycerin"],
      collection: ["bridal-glow", "premium-offers"],
      routineStep: "Gift Set",
      inStock: true,
      stock: 16,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-clinique-skincare-set",
      brandId: "brand-clinique",
      brandName: "Clinique",
      name: "Moisture Surge Mega Hydration Trio Skincare Set",
      category: "Gift Sets",
      subcategory: "Skincare Gift Sets",
      productType: "Skincare Trio Set",
      subtitle: "Moisture Surge 100H Auto-Replenishing Gel, Eye Concentrate & Mist",
      price: 58,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["3-Piece Full + Travel Set"],
      selectedSize: "3-Piece Full + Travel Set",
      skinTypes: ["All Skin Types", "Dehydrated", "Sensitive"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Aloe Bioferment", "Hyaluronic Acid"],
      badge: "NEW",
      image: "assets/images/products/gift-sets/clinique-skincare-set.png",
      gallery: ["assets/images/products/gift-sets/clinique-skincare-set.png"],
      description: "Allergy-tested fragrance-free three-step hydration vault centered on Clinique's 100-hour Moisture Surge aloe-hyaluronic complex.",
      benefits: ["100% fragrance-free allergy-tested skincare", "Full-size jar plus travel eye and mist companions"],
      howToUse: "Sweep under-eye gel first, smooth Moisture Surge 100H over face, and spritz mist as needed.",
      fullIngredients: ["Water", "Dimethicone", "Butylene Glycol", "Aloe Barbadensis Leaf Bioferment"],
      collection: ["sensitive-skin-care"],
      routineStep: "Gift Set",
      inStock: true,
      stock: 18,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-bbw-gift-set",
      brandId: "brand-bath-body-works",
      brandName: "Bath & Body Works",
      name: "Gingham Gorgeous Fine Fragrance Body Care Gift Set",
      category: "Gift Sets",
      subcategory: "Fragrance Gift Sets",
      productType: "Fragrance Gift Box",
      subtitle: "Fine Fragrance Mist, Body Cream, Shower Gel & PocketBac",
      price: 42,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["4-Piece Ribbon Box"],
      selectedSize: "4-Piece Ribbon Box",
      skinTypes: ["All Skin Types"],
      concerns: [],
      actives: ["Pink Strawberries", "Peach Nectar", "Peony Blooms"],
      badge: "NEW",
      image: "assets/images/products/gift-sets/bbw-gift-set.jpg",
      gallery: ["assets/images/products/gift-sets/bbw-gift-set.jpg"],
      description: "Sparkling floral-fruity fragrance box curated for layered shower-to-mist perfume indulgence.",
      benefits: ["Ribbon-wrapped ready gift box", "Matches full layering scent routine"],
      howToUse: "Layer shower gel, hydrating cream, and fine mist cleanly.",
      fullIngredients: ["Water", "Sodium Laureth Sulfate", "Butyrospermum Parkii Butter", "Fragrance"],
      collection: ["bridal-glow"],
      routineStep: "Gift Set",
      inStock: true,
      stock: 21,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-nivea-gift-pack",
      brandId: "brand-nivea",
      brandName: "NIVEA",
      name: "Soft Berry & Fresh Care Beauty Gift Pack",
      category: "Gift Sets",
      subcategory: "Body Care Sets",
      productType: "Daily Care Gift Bag",
      subtitle: "Nivea Soft Cream, Body Milk, Fresh Roll-On & Lip Balm Kit",
      price: 24,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["4-Piece Value Kit"],
      selectedSize: "4-Piece Value Kit",
      skinTypes: ["All Skin Types", "Dry"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Jojoba Oil", "Vitamin E", "Sweet Almond Oil"],
      badge: "NEW",
      image: "assets/images/products/gift-sets/nivea-gift-pack.jpg",
      gallery: ["assets/images/products/gift-sets/nivea-gift-pack.jpg"],
      description: "Practical everyday moisture hamper bundling iconic NIVEA hydration staples in a clean travel-ready cosmetic pouch.",
      benefits: ["Complete daily face, body, and lip hydration", "Includes zip organizer vanity pouch"],
      howToUse: "Keep travel staples tucked cleanly inside your gym or weekend bag.",
      fullIngredients: ["Aqua", "Glycerin", "Simmondsia Chinensis Oil", "Tocopheryl Acetate"],
      collection: [],
      routineStep: "Gift Set",
      inStock: true,
      stock: 26,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-forest-essentials-gift",
      brandId: "brand-forest-essentials",
      brandName: "Forest Essentials",
      name: "Luxury Ayurvedic Ritual Discovery Gift Box",
      category: "Gift Sets",
      subcategory: "Luxury Gift Boxes",
      productType: "Ayurvedic Luxury Box",
      naturalOrganic: true,
      subtitle: "Cleanser, Silken Shower Wash, Body Mist & Soundarya Radiance Cream",
      price: 65,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Luxury Boxed Travel Set"],
      selectedSize: "Luxury Boxed Travel Set",
      skinTypes: ["All Skin Types"],
      concerns: ["Dullness & Lack of Glow", "Dryness & Dehydration"],
      actives: ["Kashmiri Saffron", "24K Gold Bhasma", "Nargis Floral Distillate"],
      badge: "NEW",
      image: "assets/images/products/gift-sets/forest-essentials-gift.jpg",
      gallery: ["assets/images/products/gift-sets/forest-essentials-gift.jpg"],
      description: "Opulent Ayurvedic keepsake box featuring gold-embossed packaging and miniature botanical skincare, bathing, and fragrance icons.",
      benefits: ["Handcrafted Indian Ayurvedic botanical elixirs", "Elegant gold-printed heirloom gift box"],
      howToUse: "Follow morning cleanse, bath wash, and Soundarya cream sequence for luminous nourishment.",
      fullIngredients: ["Crocus Sativus (Saffron)", "Aloe Barbadensis Juice", "Sesamum Indicum Oil"],
      collection: ["bridal-glow", "natural-organic"],
      routineStep: "Gift Set",
      inStock: true,
      stock: 15,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-sol-de-janeiro-set",
      brandId: "brand-sol-de-janeiro",
      brandName: "Sol de Janeiro",
      name: "Bum Bum Jet Set Cheirosa 62 Collection",
      category: "Gift Sets",
      subcategory: "Miniature Collections",
      productType: "Travel Body Trio",
      subtitle: "Brazilian Bum Bum Cream, Body Wash & Perfume Mist Minis",
      price: 32,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["3-Piece Travel Bag (50ml/90ml/30ml)"],
      selectedSize: "3-Piece Travel Bag (50ml/90ml/30ml)",
      skinTypes: ["All Skin Types"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Guarana Extract", "Cupuaçu Butter", "Pistachio & Salted Caramel Accord"],
      badge: "NEW",
      image: "assets/images/products/gift-sets/sol-de-janeiro-set.jpg",
      gallery: ["assets/images/products/gift-sets/sol-de-janeiro-set.jpg"],
      description: "Cult-favorite travel pouch packing Sol de Janeiro's signature pistachio-salted-caramel cleanser, firming Bum Bum Cream, and Cheirosa 62 mist.",
      benefits: ["TSA carry-on approved sunny holiday kit", "Layers tropical gourmet scent cleanly"],
      howToUse: "Cleanse in shower, massage cream quickly onto skin, and spritz Cheirosa 62 mist.",
      fullIngredients: ["Aqua", "Paullinia Cupana Seed Extract", "Theobroma Grandiflorum Seed Butter"],
      collection: ["summer-skincare"],
      routineStep: "Gift Set",
      inStock: true,
      stock: 22,
      availabilityStatus: "In Stock",
      isNew: true
    },

    // --- LIP CARE ---
    {
      id: "prod-vaseline-lip-therapy",
      brandId: "brand-vaseline",
      brandName: "Vaseline",
      name: "Lip Therapy Original Caring Balm",
      category: "Lip Care",
      subcategory: "Lip Balms",
      productType: "Lip Balm",
      subtitle: "Triple-Purified Petrolatum Barrier Lock for Chapped Lips",
      price: 4,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["20g Tin"],
      selectedSize: "20g Tin",
      skinTypes: ["Dry Lips", "Sensitive"],
      concerns: ["Dryness & Dehydration"],
      actives: ["100% Pure Triple-Purified Petroleum Jelly"],
      badge: "NEW",
      image: "assets/images/products/lip-care/vaseline-lip-therapy.png",
      gallery: ["assets/images/products/lip-care/vaseline-lip-therapy.png"],
      description: "Pocket-sized heritage lip therapy balm sealing in critical moisture to soothe windburned, dry, or flaking lips immediately.",
      benefits: ["Non-sticky glossy sheer cushion", "Clinically helps heal severely chapped lips"],
      howToUse: "Dab onto dry lips throughout the day or layer before matte lipstick.",
      fullIngredients: ["Petrolatum", "Tocopheryl Acetate"],
      collection: ["daily-skincare-essentials"],
      routineStep: "Lip Balm",
      inStock: true,
      stock: 50,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-cosrx-lip-butter",
      brandId: "brand-cosrx",
      brandName: "COSRX",
      name: "Full Fit Propolis / Ceramide Lip Sleep Butter",
      category: "Lip Care",
      subcategory: "Overnight Lip Care",
      productType: "Ceramide Lip Butter",
      subtitle: "Ceramide NP + Shea Butter Intensive Overnight Cushion",
      price: 16,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["20g Jar"],
      selectedSize: "20g Jar",
      skinTypes: ["Dry", "Sensitive"],
      concerns: ["Dryness & Dehydration", "Sensitive & Reactive Skin"],
      actives: ["Ceramide NP", "Shea Butter", "Propolis Honey Complex"],
      badge: "NEW",
      image: "assets/images/products/lip-care/cosrx-lip-butter.jpg",
      gallery: ["assets/images/products/lip-care/cosrx-lip-butter.jpg"],
      description: "Melting balm-to-oil lip treatment enriched with skin-identical Ceramide NP and natural shea butter to repair cracked lip barriers cleanly.",
      benefits: ["Fragrance-free mild formulation safe for sensitive lips", "Leaves bouncy, plump softness without synthetic dyes"],
      howToUse: "Smooth generously onto lips nightly or whenever dry patches appear.",
      fullIngredients: ["Bis-Diglyceryl Polyacyladipate-2", "Butyrospermum Parkii Butter", "Ceramide NP"],
      collection: ["korean-skincare", "sensitive-skin-care"],
      routineStep: "Lip Mask",
      inStock: true,
      stock: 28,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-burts-bees-lip-balm",
      brandId: "brand-burts-bees",
      brandName: "Burt's Bees",
      name: "100% Natural Origin Beeswax Lip Balm",
      category: "Lip Care",
      subcategory: "Lip Balms",
      productType: "Natural Lip Balm",
      naturalOrganic: true,
      subtitle: "Beeswax, Vitamin E & Crisp Peppermint Oil Matte Balm",
      price: 5,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["4.25g Stick"],
      selectedSize: "4.25g Stick",
      skinTypes: ["All Skin Types", "Dry"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Cera Alba (Beeswax)", "Cocos Nucifera Oil", "Mentha Piperita Oil"],
      badge: "NEW",
      image: "assets/images/products/lip-care/burts-bees-lip-balm.jpg",
      gallery: ["assets/images/products/lip-care/burts-bees-lip-balm.jpg"],
      description: "The beloved 100% natural beeswax lip stick blending responsibly harvested wax, coconut oil, and cooling peppermint with a smooth matte finish.",
      benefits: ["No parabens, phthalates, or petrolatum", "Pocket matte glide without slippery shine"],
      howToUse: "Swipe onto lips cleanly whenever hydration is needed.",
      fullIngredients: ["Cera Alba", "Cocos Nucifera Oil", "Helianthus Annuus Seed Oil", "Mentha Piperita Oil", "Tocopherol"],
      collection: ["natural-organic"],
      routineStep: "Lip Balm",
      inStock: true,
      stock: 48,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-minimalist-spf30-lip",
      brandId: "brand-minimalist",
      brandName: "Minimalist",
      name: "SPF 30 Lip Balm with Shea Butter & Ceramides",
      category: "Lip Care",
      subcategory: "SPF Lip Care",
      productType: "SPF Lip Balm",
      subtitle: "8% Ascorbyl Glucoside Vitamin C + Broad-Spectrum UV Protection",
      price: 6,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["12g Tube"],
      selectedSize: "12g Tube",
      skinTypes: ["All Skin Types", "Pigmented Lips"],
      concerns: ["Pigmentation & Dark Spots", "Dryness & Dehydration"],
      actives: ["Uvinul A Plus + Tinosorb S", "Ceramide NP", "Shea Butter"],
      badge: "NEW",
      image: "assets/images/products/lip-care/minimalist-spf30-lip.jpg",
      gallery: ["assets/images/products/lip-care/minimalist-spf30-lip.jpg"],
      description: "Tested broad-spectrum SPF 30 lip protector guarding delicate lips from UV-induced darkening while replenishing barrier ceramides.",
      benefits: ["No bitter sunscreen taste or chalky cast", "Helps prevent sun-induced lip pigmentation"],
      howToUse: "Apply evenly onto bare lips 15 minutes before stepping outdoors and reapply every 2 hours.",
      fullIngredients: ["Ricinus Communis Seed Oil", "Butyrospermum Parkii Butter", "Diethylamino Hydroxybenzoyl Hexyl Benzoate"],
      collection: ["summer-skincare", "daily-skincare-essentials"],
      routineStep: "SPF Lip Care",
      inStock: true,
      stock: 35,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-the-ordinary-lip-balm",
      brandId: "brand-ordinary",
      brandName: "The Ordinary",
      name: "Squalane + Amino Acids Multi-Use Lip & Skin Balm",
      category: "Lip Care",
      subcategory: "Lip Treatments",
      productType: "Hydrating Lip Balm",
      subtitle: "Plant Squalane + Skin-Identical Amino Acid Moisture Lock",
      price: 10,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["15ml"],
      selectedSize: "15ml",
      skinTypes: ["All Skin Types", "Dry"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Squalane", "Glycine", "Alanine", "Serine"],
      badge: "NEW",
      image: "assets/images/products/lip-care/the-ordinary-lip-balm.jpg",
      gallery: ["assets/images/products/lip-care/the-ordinary-lip-balm.jpg"],
      description: "Chic teardrop hydrating balm packed with squalane and bio-identical amino acids that soften lips, cuticles, and dry elbow patches.",
      benefits: ["Plump, weightless cushion that never feels sticky", "Multi-purpose balm for lips, brows, and cuticles"],
      howToUse: "Apply smoothly over lips or dry spots as needed throughout the day.",
      fullIngredients: ["Squalane", "Caprylic/Capric Triglyceride", "Polyhydroxystearic Acid", "Betaine", "PCA"],
      collection: [],
      routineStep: "Lip Treatment",
      inStock: true,
      stock: 30,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-nivea-original-lip",
      brandId: "brand-nivea",
      brandName: "NIVEA",
      name: "Original Care 24h Melt-In Moisture Lip Balm",
      category: "Lip Care",
      subcategory: "Lip Balms",
      productType: "Daily Lip Balm",
      subtitle: "Natural Shea Butter & Jojoba Seed Oil Everyday Stick",
      price: 4,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["4.8g Stick"],
      selectedSize: "4.8g Stick",
      skinTypes: ["All Skin Types", "Normal", "Dry"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Shea Butter", "Simmondsia Chinensis Oil", "Vitamin E"],
      badge: "NEW",
      image: "assets/images/products/lip-care/nivea-original-lip.jpg",
      gallery: ["assets/images/products/lip-care/nivea-original-lip.jpg"],
      description: "Mineral-oil-free daily moisturizing lip stick gliding onto lips smoothly to preserve 24-hour moisture.",
      benefits: ["Pure colorless daily shield under lipstick", "Natural oils keep lips soft all day"],
      howToUse: "Apply across lips smoothly daily as needed.",
      fullIngredients: ["Helianthus Annuus Hybrid Oil", "Cera Alba", "Butyrospermum Parkii Butter", "Simmondsia Chinensis Oil"],
      collection: ["daily-skincare-essentials"],
      routineStep: "Lip Balm",
      inStock: true,
      stock: 52,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-dot-key-gloss-boss",
      brandId: "brand-dot-key",
      brandName: "Dot & Key",
      name: "Gloss Boss Lip Balm SPF 30 — Cocoa Mint / Strawberry",
      category: "Lip Care",
      subcategory: "Tinted Lip Balms",
      productType: "Tinted SPF Balm",
      subtitle: "Sheer Tint Gloss Balm with Vitamin C, E & SPF 30 Shield",
      price: 5,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["Cocoa Mint • 12g", "Strawberry Crush • 12g", "Mango Passion • 12g"],
      shades: ["Cocoa Mint", "Strawberry Crush", "Mango Passion"],
      selectedSize: "Cocoa Mint • 12g",
      skinTypes: ["All Skin Types"],
      concerns: ["Dryness & Dehydration", "Pigmentation & Dark Spots"],
      actives: ["Avocado Butter", "Shea Butter", "SPF 30 UV Filters"],
      badge: "NEW",
      image: "assets/images/products/lip-care/dot-key-gloss-boss.jpg",
      gallery: ["assets/images/products/lip-care/dot-key-gloss-boss.jpg"],
      description: "Plush glossy lip balm uniting buildable sheer tint, peptide softness, and UVA/UVB SPF 30 care with a slanted comfort tip.",
      benefits: ["Glossy tint meets daytime SPF 30 protection", "Conditions flaky lines with avocado butter"],
      howToUse: "Glide tilted tip smoothly over bare lips 15 minutes before sun exposure.",
      fullIngredients: ["Octocrylene", "Ethylhexyl Methoxycinnamate", "Butyrospermum Parkii Butter", "Persea Gratissima Butter"],
      collection: ["summer-skincare"],
      routineStep: "Lip Care",
      inStock: true,
      stock: 36,
      availabilityStatus: "In Stock",
      isNew: true
    },

    // --- EYE CARE ---
    {
      id: "prod-the-ordinary-caffeine",
      brandId: "brand-ordinary",
      brandName: "The Ordinary",
      name: "Caffeine Solution 5% + EGCG Depuffing Eye Serum",
      category: "Eye Care",
      subcategory: "Dark Circle Care",
      productType: "Eye Serum",
      subtitle: "5% Caffeine + Purified Green Tea Epigallocatechin Gallate",
      price: 9,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["30ml"],
      selectedSize: "30ml",
      skinTypes: ["All Skin Types"],
      concerns: ["Pigmentation & Dark Spots", "Dullness & Lack of Glow"],
      actives: ["5% Caffeine", "EGCG (Green Tea Polyphenol)"],
      badge: "NEW",
      image: "assets/images/products/eye-care/the-ordinary-caffeine.png",
      gallery: ["assets/images/products/eye-care/the-ordinary-caffeine.png"],
      description: "Concentrated antioxidant serum packed with 5% caffeine and purified green tea polyphenols to visibly tighten morning puffiness and dark tone.",
      benefits: ["Visibly refreshes tired under-eye shadows", "Water-light texture layers cleanly under concealer"],
      howToUse: "Pat 1 tiny drop around orbital bone AM and PM before heavy moisturizers.",
      fullIngredients: ["Aqua", "Caffeine", "Maltodextrin", "Glycerin", "Propanediol", "Epigallocatechin Gallatyl Glucoside"],
      collection: ["daily-skincare-essentials"],
      routineStep: "Eye Serum",
      inStock: true,
      stock: 40,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-cerave-eye-repair",
      brandId: "brand-cerave",
      brandName: "CeraVe",
      name: "Eye Repair Cream with 3 Essential Ceramides",
      category: "Eye Care",
      subcategory: "Eye Creams",
      productType: "Eye Cream",
      subtitle: "Ceramides NP/AP/EOP + Niacinamide + Hyaluronic Acid",
      price: 18,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["14.2ml"],
      selectedSize: "14.2ml",
      skinTypes: ["All Skin Types", "Sensitive", "Dry"],
      concerns: ["Dryness & Dehydration", "Sensitive & Reactive Skin", "Pigmentation & Dark Spots"],
      actives: ["Ceramides 1, 3 & 6-II", "Niacinamide", "Marine & Botanical Complex"],
      badge: "NEW",
      image: "assets/images/products/eye-care/cerave-eye-repair.png",
      gallery: ["assets/images/products/eye-care/cerave-eye-repair.png"],
      description: "Ophthalmologist-tested MVE cream slowly releasing moisture and barrier ceramides around delicate under-eyes to reduce dark shadows and puffiness.",
      benefits: ["Fragrance-free & non-irritating near lash line", "Restores moisture barrier without milia"],
      howToUse: "Dot gently around the eye contour and smooth inward until absorbed.",
      fullIngredients: ["Aqua", "Niacinamide", "Cetyl Alcohol", "Caprylic/Capric Triglyceride", "Ceramide NP", "Hyaluronic Acid"],
      collection: ["sensitive-skin-care", "daily-skincare-essentials"],
      routineStep: "Eye Cream",
      inStock: true,
      stock: 34,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-kiehls-avocado-eye",
      brandId: "brand-kiehls",
      brandName: "Kiehl's",
      name: "Creamy Eye Treatment with Avocado",
      category: "Eye Care",
      subcategory: "Eye Creams",
      productType: "Hydrating Eye Cream",
      subtitle: "Cold-Pressed Avocado Oil + Beta-Carotene + Shea Butter",
      price: 38,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["14ml", "28ml"],
      selectedSize: "14ml",
      skinTypes: ["Dry", "Sensitive", "Normal"],
      concerns: ["Dryness & Dehydration", "Fine Lines & Firmness"],
      actives: ["Persea Gratissima Oil", "Beta-Carotene", "Shea Butter"],
      badge: "NEW",
      image: "assets/images/products/eye-care/kiehls-avocado-eye.png",
      gallery: ["assets/images/products/eye-care/kiehls-avocado-eye.png"],
      description: "Uniquely thick-to-watery concentrated eye emulsion transforming upon gentle tapping to drench parched under-eye creases in hydration.",
      benefits: ["Won't migrate into eyes or smear mascara", "Immediate burst of soothing orbital hydration"],
      howToUse: "Warm between ring fingertips until creamy formula breaks into cool water droplets, then tap gently along orbital bone.",
      fullIngredients: ["Aqua", "Butyrospermum Parkii Butter", "Persea Gratissima Oil", "Beta-Carotene"],
      collection: ["premium-offers"],
      routineStep: "Eye Cream",
      inStock: true,
      stock: 21,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-cosrx-snail-eye",
      brandId: "brand-cosrx",
      brandName: "COSRX",
      name: "Advanced Snail Peptide Eye Cream",
      category: "Eye Care",
      subcategory: "Under-Eye Treatments",
      productType: "Peptide Eye Cream",
      subtitle: "72% Snail Secretion Filtrate + 5-Peptide Complex + Niacinamide",
      price: 28,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["25ml"],
      selectedSize: "25ml",
      skinTypes: ["All Skin Types", "Combination", "Mature"],
      concerns: ["Fine Lines & Firmness", "Dullness & Lack of Glow"],
      actives: ["72% Snail Mucin Filtrate", "5 Peptides", "Niacinamide"],
      badge: "NEW",
      image: "assets/images/products/eye-care/cosrx-snail-eye.png",
      gallery: ["assets/images/products/eye-care/cosrx-snail-eye.png"],
      description: "Lightweight airy snail-mucin and multi-peptide eye pump cream engineered to visibly plump elasticity and illuminate fatigued contours.",
      benefits: ["Hygienic airless pump preserves active peptides", "Fast matte-satin absorption ideal under morning concealer"],
      howToUse: "Dispense half a pump onto ring finger and pat smoothly from inner to outer corner.",
      fullIngredients: ["Snail Secretion Filtrate", "Butylene Glycol", "Glycerin", "Niacinamide", "Copper Tripeptide-1"],
      collection: ["korean-skincare"],
      routineStep: "Eye Cream",
      inStock: true,
      stock: 27,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-neutrogena-hydro-eye",
      brandId: "brand-neutrogena",
      brandName: "Neutrogena",
      name: "Hydro Boost Water Gel-Cream for Eyes",
      category: "Eye Care",
      subcategory: "Eye Creams",
      productType: "Hyaluronic Eye Gel",
      subtitle: "Purified Hyaluronic Acid + Trehalose Weightless Cooling Gel",
      price: 19,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["15ml"],
      selectedSize: "15ml",
      skinTypes: ["All Skin Types", "Oily", "Combination"],
      concerns: ["Dryness & Dehydration"],
      actives: ["Hyaluronic Acid", "Trehalose Botanical Extract"],
      badge: "NEW",
      image: "assets/images/products/eye-care/neutrogena-hydro-eye.png",
      gallery: ["assets/images/products/eye-care/neutrogena-hydro-eye.png"],
      description: "Oil-free cooling water gel eye hydrator crafted to cushion dehydrated crow's feet and lock in supple bounce all day.",
      benefits: ["Non-comedogenic & ophthalmologist tested", "Instant cooling moisture without heaviness"],
      howToUse: "Tap small pea-sized dots gently below eye contour morning and night.",
      fullIngredients: ["Water", "Dimethicone", "Glycerin", "Sodium Hyaluronate", "Trehalose"],
      collection: [],
      routineStep: "Eye Cream",
      inStock: true,
      stock: 30,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-clinique-all-about-eyes",
      brandId: "brand-clinique",
      brandName: "Clinique",
      name: "All About Eyes Rich Moisture-Lock Eye Cream",
      category: "Eye Care",
      subcategory: "Puffiness Treatments",
      productType: "Depuffing Eye Cream",
      subtitle: "Botanical Depuffing Extracts + Moisture-Barrier Cushion",
      price: 39,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["15ml"],
      selectedSize: "15ml",
      skinTypes: ["All Skin Types", "Sensitive", "Dry"],
      concerns: ["Sensitive & Reactive Skin", "Fine Lines & Firmness"],
      actives: ["Green Tea Extract", "Whey Protein", "Caffeine"],
      badge: "NEW",
      image: "assets/images/products/eye-care/clinique-all-about-eyes.png",
      gallery: ["assets/images/products/eye-care/clinique-all-about-eyes.png"],
      description: "Rich soothing lightweight cream clinically allergy-tested to diminish puffy shadows and keep eye makeup neatly anchored.",
      benefits: ["100% fragrance-free & safe for contact lens wearers", "Smooths texture and grips eye primer cleanly"],
      howToUse: "Use twice daily, pressing gently around orbital rim including upper lids.",
      fullIngredients: ["Water", "Butyrospermum Parkii Butter", "Cetearyl Alcohol", "Camellia Sinensis Leaf Extract", "Caffeine"],
      collection: ["sensitive-skin-care", "premium-offers"],
      routineStep: "Eye Cream",
      inStock: true,
      stock: 19,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-minimalist-eye-cream",
      brandId: "brand-minimalist",
      brandName: "Minimalist",
      name: "Vitamin K + Retinal 01% Under-Eye Cream",
      category: "Eye Care",
      subcategory: "Under-Eye Treatments",
      productType: "Dark Circle Cream",
      subtitle: "1.5% Vitamin K + Encapsulated Retinal + 3% Caffeine",
      price: 8,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["14g"],
      selectedSize: "14g",
      skinTypes: ["All Skin Types"],
      concerns: ["Pigmentation & Dark Spots", "Fine Lines & Firmness"],
      actives: ["1.5% Phytonadione (Vitamin K)", "0.01% Retinaldehyde", "3% Caffeine"],
      badge: "NEW",
      image: "assets/images/products/eye-care/minimalist-eye-cream.png",
      gallery: ["assets/images/products/eye-care/minimalist-eye-cream.png"],
      description: "Targeted clinical eye treatment uniting stabilized Vitamin K, caffeine, and encapsulated retinal to brighten dark under-eyes and smooth creases.",
      benefits: ["Targets vascular dark circles and fine crow's feet", "Fragrance-free minimalist science"],
      howToUse: "Apply small amount at night along under-eye bone and follow with SPF next morning.",
      fullIngredients: ["Aqua", "Caffeine", "Phytonadione", "Retinal", "Chrysin"],
      collection: [],
      routineStep: "Eye Cream",
      inStock: true,
      stock: 35,
      availabilityStatus: "In Stock",
      isNew: true
    },

    // --- NATURAL & ORGANIC BEAUTY ---
    {
      id: "prod-forest-essentials-cleanser",
      brandId: "brand-forest-essentials",
      brandName: "Forest Essentials",
      name: "Delicate Facial Cleanser Kashmiri Saffron & Neem",
      category: "Natural & Organic",
      subcategory: "Natural Skincare",
      productType: "Ayurvedic Gel Cleanser",
      naturalOrganic: true,
      subtitle: "100% Natural Saponified Herb Cleanser with Pure Saffron",
      price: 22,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["100ml", "200ml"],
      selectedSize: "200ml",
      skinTypes: ["Sensitive", "Combination", "Dry", "Acne-Prone"],
      concerns: ["Acne & Breakouts", "Dullness & Lack of Glow"],
      actives: ["Kashmiri Kesar (Saffron)", "Neem Infusion", "Reetha Cleansing Nut"],
      badge: "NEW",
      image: "assets/images/products/natural-organic/forest-essentials-cleanser.jpg",
      gallery: ["assets/images/products/natural-organic/forest-essentials-cleanser.jpg"],
      description: "Ayurvedic sulfate-free cleanser infused with sweet Kashmiri saffron and purifying neem leaves to illuminate and calm troubled skin.",
      benefits: ["Gentle soapnut cleansing without stripping oils", "Pure Ayurvedic botanical infusions"],
      howToUse: "Massage a tiny pump onto damp face for 30 seconds and rinse cleanly.",
      fullIngredients: ["Aqua", "Sapindus Mukorossi (Reetha)", "Azadirachta Indica (Neem)", "Crocus Sativus (Saffron)"],
      collection: ["natural-organic", "bridal-glow"],
      routineStep: "Cleanse",
      inStock: true,
      stock: 24,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-kama-pure-rosewater",
      brandId: "brand-kama-ayurveda",
      brandName: "Kama Ayurveda",
      name: "Pure Rosewater Kannauj Floral Facial Mist",
      category: "Natural & Organic",
      subcategory: "Organic Face Care",
      productType: "Pure Floral Hydrosol",
      naturalOrganic: true,
      subtitle: "100% Pure Steam-Distilled Rosa Damascena Hydrosol",
      price: 18,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["50ml", "200ml"],
      selectedSize: "200ml",
      skinTypes: ["All Skin Types", "Sensitive"],
      concerns: ["Sensitive & Reactive Skin", "Dullness & Lack of Glow"],
      actives: ["100% Steam-Distilled Kannauj Rosa Damascena"],
      badge: "NEW",
      image: "assets/images/products/natural-organic/kama-pure-rosewater.jpg",
      gallery: ["assets/images/products/natural-organic/kama-pure-rosewater.jpg"],
      description: "Single-ingredient steam distillate crafted from copper deg distillation of fresh Kannauj damask roses to tone pores and balance pH naturally.",
      benefits: ["Zero synthetic fragrance, alcohol, or preservatives", "Instant cooling refresh over bare skin or makeup"],
      howToUse: "Mist onto cleansed face as toner or throughout the day to hydrate skin.",
      fullIngredients: ["100% Pure Steam Distilled Kannauj Rosa Damascena Flower Water"],
      collection: ["natural-organic", "sensitive-skin-care"],
      routineStep: "Toner",
      inStock: true,
      stock: 30,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-plum-green-tea-wash",
      brandId: "brand-plum",
      brandName: "Plum",
      name: "Green Tea Pore Cleansing Face Wash",
      category: "Natural & Organic",
      subcategory: "Natural Skincare",
      productType: "Vegan Gel Cleanser",
      naturalOrganic: true,
      subtitle: "Organic Green Tea + Natural Cellulose Exfoliating Beads",
      price: 6,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["100ml"],
      selectedSize: "100ml",
      skinTypes: ["Oily", "Combination", "Acne-Prone"],
      concerns: ["Acne & Breakouts"],
      actives: ["Camellia Sinensis Leaf Extract", "Glycolic Acid", "Natural Cellulose Beads"],
      badge: "NEW",
      image: "assets/images/products/natural-organic/plum-green-tea-wash.webp",
      gallery: ["assets/images/products/natural-organic/plum-green-tea-wash.webp"],
      description: "100% vegan soap-free face wash enriched with organic green tea antioxidants and mild glycolic acid to clarify oily T-zones.",
      benefits: ["Soft natural cellulose beads decongest pores without microplastics", "SLS- and paraben-free clean formula"],
      howToUse: "Lather gently over damp face and rinse completely.",
      fullIngredients: ["Aqua", "Cocamidopropyl Betaine", "Camellia Sinensis Leaf Extract", "Glycolic Acid"],
      collection: ["natural-organic", "acne-care"],
      routineStep: "Cleanse",
      inStock: true,
      stock: 42,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-juicy-chemistry-oil",
      brandId: "brand-juicy-chemistry",
      brandName: "Juicy Chemistry",
      name: "100% Organic Cold Pressed Rosehip Seed Carrier Oil",
      category: "Natural & Organic",
      subcategory: "Essential Oils",
      productType: "Organic Carrier Oil",
      naturalOrganic: true,
      subtitle: "ECOCERT Certified Organic Unrefined Wild Rosehip Seed Oil",
      price: 12,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["30ml"],
      selectedSize: "30ml",
      skinTypes: ["Dry", "Sensitive", "Uneven"],
      concerns: ["Pigmentation & Dark Spots", "Fine Lines & Firmness"],
      actives: ["100% Organic Rosa Canina Seed Oil"],
      badge: "NEW",
      image: "assets/images/products/natural-organic/juicy-chemistry-oil.jpg",
      gallery: ["assets/images/products/natural-organic/juicy-chemistry-oil.jpg"],
      description: "ECOCERT France certified organic cold-pressed wild rosehip oil brimming with trans-retinoic acid and omega fatty acids for scar fading.",
      benefits: ["COSMOS Certified Organic single-origin oil", "Unrefined cold extraction preserves phytonutrients"],
      howToUse: "Warm 2–3 drops on damp evening skin as the final barrier step.",
      fullIngredients: ["100% Rosa Canina (Rosehip) Seed Oil*"],
      collection: ["natural-organic"],
      routineStep: "Face Oil",
      inStock: true,
      stock: 22,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-mamaearth-ubtan-wash",
      brandId: "brand-mamaearth",
      brandName: "Mamaearth",
      name: "Ubtan Natural Face Wash with Turmeric & Saffron",
      category: "Natural & Organic",
      subcategory: "Natural Skincare",
      productType: "Botanical Face Wash",
      naturalOrganic: true,
      subtitle: "Turmeric + Saffron + Walnut Beads Tan-Removal Wash",
      price: 5,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["100ml", "150ml"],
      selectedSize: "100ml",
      skinTypes: ["All Skin Types", "Combination"],
      concerns: ["Dullness & Lack of Glow", "Uneven Skin Tone"],
      actives: ["Curcuma Longa (Turmeric)", "Crocus Sativus (Saffron)", "Juglans Regia Walnut"],
      badge: "NEW",
      image: "assets/images/products/natural-organic/mamaearth-ubtan-wash.jpg",
      gallery: ["assets/images/products/natural-organic/mamaearth-ubtan-wash.jpg"],
      description: "MadeSafe certified toxin-free herbal face wash combining age-old turmeric and saffron ubtan botanicals with gentle exfoliating walnut beads.",
      benefits: ["Removes tan buildup and revives dull skin", "Free from parabens, sulfates, and silicones"],
      howToUse: "Massage gently over damp skin in soft circles and rinse clean.",
      fullIngredients: ["Aqua", "Turmeric Extract", "Saffron Extract", "Juglans Regia Shell Powder"],
      collection: ["natural-organic"],
      routineStep: "Cleanse",
      inStock: true,
      stock: 44,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-biotique-morning-nectar",
      brandId: "brand-biotique",
      brandName: "Biotique",
      name: "Morning Nectar Visibly Flawless Skin Moisturizer",
      category: "Natural & Organic",
      subcategory: "Organic Face Care",
      productType: "Botanical Moisturizer",
      naturalOrganic: true,
      subtitle: "Pure Honey, Wheatgerm & Seaweed Botanical Lotion",
      price: 5,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["120ml", "190ml"],
      selectedSize: "120ml",
      skinTypes: ["All Skin Types", "Normal", "Dry"],
      concerns: ["Dryness & Dehydration", "Dullness & Lack of Glow"],
      actives: ["Wild Honey Nectar", "Triticum Vulgare Wheatgerm", "Seaweed"],
      badge: "NEW",
      image: "assets/images/products/natural-organic/biotique-morning-nectar.jpg",
      gallery: ["assets/images/products/natural-organic/biotique-morning-nectar.jpg"],
      description: "Ayurvedic 100% botanical emulsion absorbing cleanly into skin to replenish lost natural moisture levels all day.",
      benefits: ["Lightweight lotion balanced for humid climates", "Organically pure Ayurvedic recipe"],
      howToUse: "Smooth evenly onto cleansed face and neck twice daily.",
      fullIngredients: ["Mel (Honey)", "Triticum Vulgare Germ Oil", "Aloe Barbadensis", "Aqua"],
      collection: ["natural-organic"],
      routineStep: "Moisturizer",
      inStock: true,
      stock: 38,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-khadi-herbal-shampoo",
      brandId: "brand-khadi-natural",
      brandName: "Khadi Natural",
      name: "Amla & Bhringraj Herbal Hair Cleanser",
      category: "Natural & Organic",
      subcategory: "Herbal Hair Care",
      productType: "Herbal Hair Cleanser",
      naturalOrganic: true,
      subtitle: "SLS & Paraben-Free Ayurvedic Root-Strengthening Wash",
      price: 6,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["210ml"],
      selectedSize: "210ml",
      skinTypes: ["All Hair Types", "Thinning Hair"],
      concerns: [],
      actives: ["Emblica Officinalis (Amla)", "Eclipta Alba (Bhringraj)", "Reetha"],
      badge: "NEW",
      image: "assets/images/products/natural-organic/khadi-herbal-shampoo.jpg",
      gallery: ["assets/images/products/natural-organic/khadi-herbal-shampoo.jpg"],
      description: "Traditional herbal cleanser crafted with Amla, Bhringraj, and Reetha to purify scalp roots naturally without SLS or silicones.",
      benefits: ["Strengthens follicles and promotes glossy natural bounce", "Free from harsh sulfates and synthetic parabens"],
      howToUse: "Massage gently across wet hair and scalp for 2 minutes before rinsing.",
      fullIngredients: ["Aqua", "Phyllanthus Emblica Extract", "Eclipta Alba Extract", "Sapindus Mukorossi"],
      collection: ["natural-organic"],
      routineStep: "Hair Wash",
      inStock: true,
      stock: 32,
      availabilityStatus: "In Stock",
      isNew: true
    },
    {
      id: "prod-soulflower-rosemary-oil",
      brandId: "brand-soulflower",
      brandName: "Soulflower",
      name: "100% Pure Steam-Distilled Rosemary Essential Oil",
      category: "Natural & Organic",
      subcategory: "Essential Oils",
      productType: "Essential Oil",
      naturalOrganic: true,
      subtitle: "Farm-Grown Undiluted ECOCERT Natural Scalp & Aromatherapy Oil",
      price: 7,
      originalPrice: null,
      discount: "",
      rating: null,
      reviewsCount: 0,
      sizes: ["15ml", "30ml"],
      selectedSize: "30ml",
      skinTypes: ["All Hair & Skin Types"],
      concerns: [],
      actives: ["100% Rosmarinus Officinalis Leaf Oil"],
      badge: "NEW",
      image: "assets/images/products/natural-organic/soulflower-rosemary-oil.webp",
      gallery: ["assets/images/products/natural-organic/soulflower-rosemary-oil.webp"],
      description: "Single-ingredient ECOCERT Natural rosemary leaf essential oil steam-distilled cleanly from farm harvests to support healthy scalp density.",
      benefits: ["Undiluted pure essential oil free of mineral oil", "Supports stronger hair roots when diluted in carrier oil"],
      howToUse: "Dilute 3–4 drops inside 1 tablespoon of coconut, argan, or jojoba carrier oil before massaging onto scalp.",
      fullIngredients: ["100% Pure Rosmarinus Officinalis (Rosemary) Leaf Oil"],
      collection: ["natural-organic"],
      routineStep: "Scalp & Essential Oil",
      inStock: true,
      stock: 36,
      availabilityStatus: "In Stock",
      isNew: true
    }
,
    // Brand Storefront Collection Expansion (12 Featured Brands)
    {
          "id": "prod-cosrx-the-6-peptide-skin-booster-serum",
          "brandId": "brand-cosrx",
          "brandName": "COSRX",
          "name": "The 6 Peptide Skin Booster Serum",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Multi-Peptide Complex Clinical COSRX Formula",
          "price": 41,
          "originalPrice": 71,
          "discount": "42% OFF",
          "rating": 4.9,
          "reviewsCount": 1190,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Fine Lines & Firmness"
          ],
          "actives": [
                "Multi-Peptide Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/cosrx/the-6-peptide-skin-booster-serum.jpg",
          "gallery": [
                "assets/images/products/brands/cosrx/the-6-peptide-skin-booster-serum.jpg"
          ],
          "description": "Authentic COSRX The 6 Peptide Skin Booster Serum crafted with Multi-Peptide Complex to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Multi-Peptide Complex for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic COSRX packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Multi-Peptide Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-cosrx-salicylic-acid-daily-gentle-cleanser",
          "brandId": "brand-cosrx",
          "brandName": "COSRX",
          "name": "Salicylic Acid Daily Gentle Cleanser",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Salicylic Acid Clinical COSRX Formula",
          "price": 17,
          "originalPrice": 28,
          "discount": "39% OFF",
          "rating": 4.7,
          "reviewsCount": 215,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Acne & Breakouts"
          ],
          "actives": [
                "Salicylic Acid"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cosrx/salicylic-acid-daily-gentle-cleanser.jpg",
          "gallery": [
                "assets/images/products/brands/cosrx/salicylic-acid-daily-gentle-cleanser.jpg"
          ],
          "description": "Authentic COSRX Salicylic Acid Daily Gentle Cleanser crafted with Salicylic Acid to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Salicylic Acid for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic COSRX packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Salicylic Acid",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cosrx-low-ph-good-morning-gel-cleanser",
          "brandId": "brand-cosrx",
          "brandName": "COSRX",
          "name": "Low pH Good Morning Gel Cleanser",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Dermatological Hydrating Complex Clinical COSRX Formula",
          "price": 17,
          "originalPrice": 26,
          "discount": "35% OFF",
          "rating": 4.5,
          "reviewsCount": 740,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cosrx/low-ph-good-morning-gel-cleanser.jpg",
          "gallery": [
                "assets/images/products/brands/cosrx/low-ph-good-morning-gel-cleanser.jpg"
          ],
          "description": "Authentic COSRX Low pH Good Morning Gel Cleanser crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic COSRX packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cosrx-two-in-one-poreless-power-liquid",
          "brandId": "brand-cosrx",
          "brandName": "COSRX",
          "name": "Two In One Poreless Power Liquid",
          "category": "Toners & Mists",
          "subcategory": "Toners & Mists",
          "productType": "Toners & Mist",
          "subtitle": "Dermatological Hydrating Complex Clinical COSRX Formula",
          "price": 33,
          "originalPrice": 47,
          "discount": "30% OFF",
          "rating": 4.8,
          "reviewsCount": 2680,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/cosrx/two-in-one-poreless-power-liquid.jpg",
          "gallery": [
                "assets/images/products/brands/cosrx/two-in-one-poreless-power-liquid.jpg"
          ],
          "description": "Authentic COSRX Two In One Poreless Power Liquid crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic COSRX packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Toners & Mists",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-cosrx-ultra-light-invisible-sunscreen-spf50-pa",
          "brandId": "brand-cosrx",
          "brandName": "COSRX",
          "name": "Ultra-Light Invisible Sunscreen SPF50 PA++++",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Broad-Spectrum UV Filters Clinical COSRX Formula",
          "price": 27,
          "originalPrice": 36,
          "discount": "25% OFF",
          "rating": 4.3,
          "reviewsCount": 310,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Broad-Spectrum UV Filters"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cosrx/ultra-light-invisible-sunscreen-spf50-pa.jpg",
          "gallery": [
                "assets/images/products/brands/cosrx/ultra-light-invisible-sunscreen-spf50-pa.jpg"
          ],
          "description": "Authentic COSRX Ultra-Light Invisible Sunscreen SPF50 PA++++ crafted with Broad-Spectrum UV Filters to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Broad-Spectrum UV Filters for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic COSRX packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Broad-Spectrum UV Filters",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cosrx-galactomyces-95-tone-balancing-essence",
          "brandId": "brand-cosrx",
          "brandName": "COSRX",
          "name": "Galactomyces 95 Tone Balancing Essence",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Dermatological Hydrating Complex Clinical COSRX Formula",
          "price": 32,
          "originalPrice": 40,
          "discount": "20% OFF",
          "rating": 4.6,
          "reviewsCount": 890,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cosrx/galactomyces-95-tone-balancing-essence.jpg",
          "gallery": [
                "assets/images/products/brands/cosrx/galactomyces-95-tone-balancing-essence.jpg"
          ],
          "description": "Authentic COSRX Galactomyces 95 Tone Balancing Essence crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic COSRX packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cosrx-aha-7-whitehead-power-liquid",
          "brandId": "brand-cosrx",
          "brandName": "COSRX",
          "name": "AHA 7 Whitehead Power Liquid",
          "category": "Toners & Mists",
          "subcategory": "Toners & Mists",
          "productType": "Toners & Mist",
          "subtitle": "Hyaluronic Acid + Glycolic Acid Clinical COSRX Formula",
          "price": 27,
          "originalPrice": 32,
          "discount": "16% OFF",
          "rating": 3.8,
          "reviewsCount": 530,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Hyaluronic Acid",
                "Glycolic Acid"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cosrx/aha-7-whitehead-power-liquid.jpg",
          "gallery": [
                "assets/images/products/brands/cosrx/aha-7-whitehead-power-liquid.jpg"
          ],
          "description": "Authentic COSRX AHA 7 Whitehead Power Liquid crafted with Hyaluronic Acid, Glycolic Acid to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Hyaluronic Acid for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic COSRX packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Hyaluronic Acid",
                "Glycolic Acid",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Toners & Mists",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cosrx-the-retinol-0-5-face-oil",
          "brandId": "brand-cosrx",
          "brandName": "COSRX",
          "name": "The Retinol 0.5 Face Oil",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Retinol Clinical COSRX Formula",
          "price": 41,
          "originalPrice": 47,
          "discount": "13% OFF",
          "rating": 4.4,
          "reviewsCount": 410,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Fine Lines & Firmness"
          ],
          "actives": [
                "Retinol"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cosrx/the-retinol-0-5-face-oil.jpg",
          "gallery": [
                "assets/images/products/brands/cosrx/the-retinol-0-5-face-oil.jpg"
          ],
          "description": "Authentic COSRX The Retinol 0.5 Face Oil crafted with Retinol to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Retinol for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic COSRX packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Retinol",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cosrx-bha-blackhead-power-liquid",
          "brandId": "brand-cosrx",
          "brandName": "COSRX",
          "name": "BHA Blackhead Power Liquid",
          "category": "Toners & Mists",
          "subcategory": "Toners & Mists",
          "productType": "Toners & Mist",
          "subtitle": "Hyaluronic Acid + Salicylic Acid Clinical COSRX Formula",
          "price": 32,
          "originalPrice": null,
          "discount": "",
          "rating": 4.9,
          "reviewsCount": 2140,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Acne & Breakouts"
          ],
          "actives": [
                "Hyaluronic Acid",
                "Salicylic Acid"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/cosrx/bha-blackhead-power-liquid.jpg",
          "gallery": [
                "assets/images/products/brands/cosrx/bha-blackhead-power-liquid.jpg"
          ],
          "description": "Authentic COSRX BHA Blackhead Power Liquid crafted with Hyaluronic Acid, Salicylic Acid to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Hyaluronic Acid for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic COSRX packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Hyaluronic Acid",
                "Salicylic Acid",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Toners & Mists",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": true
    },
    {
          "id": "prod-cosrx-centella-blemish-cream",
          "brandId": "brand-cosrx",
          "brandName": "COSRX",
          "name": "Centella Blemish Cream",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Centella Asiatica Clinical COSRX Formula",
          "price": 31,
          "originalPrice": null,
          "discount": "",
          "rating": 3.9,
          "reviewsCount": 1480,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Acne & Breakouts",
                "Dryness & Dehydration",
                "Redness & Sensitivity"
          ],
          "actives": [
                "Centella Asiatica"
          ],
          "badge": "NEW",
          "image": "assets/images/products/brands/cosrx/centella-blemish-cream.jpg",
          "gallery": [
                "assets/images/products/brands/cosrx/centella-blemish-cream.jpg"
          ],
          "description": "Authentic COSRX Centella Blemish Cream crafted with Centella Asiatica to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Centella Asiatica for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic COSRX packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Centella Asiatica",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": true
    },
    {
          "id": "prod-cosrx-balancium-comfort-ceramide-cream",
          "brandId": "brand-cosrx",
          "brandName": "COSRX",
          "name": "Balancium Comfort Ceramide Cream",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Essential Ceramides Clinical COSRX Formula",
          "price": 39,
          "originalPrice": 50,
          "discount": "22% OFF",
          "rating": 4.7,
          "reviewsCount": 960,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Sensitive",
                "Dry",
                "Normal",
                "Combination"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Essential Ceramides"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cosrx/balancium-comfort-ceramide-cream.jpg",
          "gallery": [
                "assets/images/products/brands/cosrx/balancium-comfort-ceramide-cream.jpg"
          ],
          "description": "Authentic COSRX Balancium Comfort Ceramide Cream crafted with Essential Ceramides to support balanced, healthy skin across Sensitive, Dry, Normal complexions.",
          "benefits": [
                "Formulated with Essential Ceramides for targeted daily care",
                "Suitable for Sensitive, Dry, Normal skin types",
                "Dermatologist-tested authentic COSRX packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Essential Ceramides",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": false,
          "stock": 0,
          "availabilityStatus": "Out of Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-the-ordinary-glycolic-acid-7-toning-solution",
          "brandId": "brand-ordinary",
          "brandName": "The Ordinary",
          "name": "Glycolic Acid 7% Toning Solution",
          "category": "Toners & Mists",
          "subcategory": "Toners & Mists",
          "productType": "Toners & Mist",
          "subtitle": "Glycolic Acid Clinical The Ordinary Formula",
          "price": 26,
          "originalPrice": 45,
          "discount": "42% OFF",
          "rating": 4.9,
          "reviewsCount": 410,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Glycolic Acid"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/the-ordinary/glycolic-acid-7-toning-solution.jpg",
          "gallery": [
                "assets/images/products/brands/the-ordinary/glycolic-acid-7-toning-solution.jpg"
          ],
          "description": "Authentic The Ordinary Glycolic Acid 7% Toning Solution crafted with Glycolic Acid to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Glycolic Acid for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic The Ordinary packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Glycolic Acid",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Toners & Mists",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-the-ordinary-multi-peptide-lash-and-brow-serum-for-",
          "brandId": "brand-ordinary",
          "brandName": "The Ordinary",
          "name": "Multi-Peptide Lash and Brow Serum for Thicker, Fuller-Looking Lashes",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Multi-Peptide Complex Clinical The Ordinary Formula",
          "price": 36,
          "originalPrice": 60,
          "discount": "40% OFF",
          "rating": 4.7,
          "reviewsCount": 2140,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Fine Lines & Firmness"
          ],
          "actives": [
                "Multi-Peptide Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/the-ordinary/multi-peptide-lash-and-brow-serum-for-thic.jpg",
          "gallery": [
                "assets/images/products/brands/the-ordinary/multi-peptide-lash-and-brow-serum-for-thic.jpg"
          ],
          "description": "Authentic The Ordinary Multi-Peptide Lash and Brow Serum for Thicker, Fuller-Looking Lashes crafted with Multi-Peptide Complex to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Multi-Peptide Complex for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic The Ordinary packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Multi-Peptide Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-the-ordinary-multi-peptide-copper-peptides-1-serum-",
          "brandId": "brand-ordinary",
          "brandName": "The Ordinary",
          "name": "Multi-Peptide+Copper Peptides 1% Serum for AntiAging,Fine Lines & Skin",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Multi-Peptide Complex Clinical The Ordinary Formula",
          "price": 48,
          "originalPrice": 73,
          "discount": "34% OFF",
          "rating": 4.5,
          "reviewsCount": 1480,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Fine Lines & Firmness"
          ],
          "actives": [
                "Multi-Peptide Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/the-ordinary/multi-peptide-copper-peptides-1-serum-for-.jpg",
          "gallery": [
                "assets/images/products/brands/the-ordinary/multi-peptide-copper-peptides-1-serum-for-.jpg"
          ],
          "description": "Authentic The Ordinary Multi-Peptide+Copper Peptides 1% Serum for AntiAging,Fine Lines & Skin crafted with Multi-Peptide Complex to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Multi-Peptide Complex for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic The Ordinary packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Multi-Peptide Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-the-ordinary-multi-peptide-hair-serum-for-denser-th",
          "brandId": "brand-ordinary",
          "brandName": "The Ordinary",
          "name": "Multi-Peptide Hair Serum For Denser, Thicker, Healthier Hair (All Hair",
          "category": "Haircare",
          "subcategory": "Haircare",
          "productType": "Haircare",
          "subtitle": "Multi-Peptide Complex Clinical The Ordinary Formula",
          "price": 41,
          "originalPrice": 59,
          "discount": "31% OFF",
          "rating": 4.8,
          "reviewsCount": 960,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Fine Lines & Firmness"
          ],
          "actives": [
                "Multi-Peptide Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/the-ordinary/multi-peptide-hair-serum-for-denser-thicke.jpg",
          "gallery": [
                "assets/images/products/brands/the-ordinary/multi-peptide-hair-serum-for-denser-thicke.jpg"
          ],
          "description": "Authentic The Ordinary Multi-Peptide Hair Serum For Denser, Thicker, Healthier Hair (All Hair crafted with Multi-Peptide Complex to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Multi-Peptide Complex for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic The Ordinary packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Multi-Peptide Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Haircare",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-the-ordinary-aha-30-bha-2-peeling-solution-exfoliat",
          "brandId": "brand-ordinary",
          "brandName": "The Ordinary",
          "name": "AHA 30% + BHA 2% Peeling Solution Exfoliating for Uneven Texture &",
          "category": "Face Masks",
          "subcategory": "Face Masks",
          "productType": "Face Mask",
          "subtitle": "Hyaluronic Acid + Salicylic Acid Clinical The Ordinary Formula",
          "price": 21,
          "originalPrice": 28,
          "discount": "25% OFF",
          "rating": 4.3,
          "reviewsCount": 1820,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Acne & Breakouts"
          ],
          "actives": [
                "Hyaluronic Acid",
                "Salicylic Acid",
                "Glycolic Acid"
          ],
          "badge": "",
          "image": "assets/images/products/brands/the-ordinary/aha-30-bha-2-peeling-solution-exfoliating-.jpg",
          "gallery": [
                "assets/images/products/brands/the-ordinary/aha-30-bha-2-peeling-solution-exfoliating-.jpg"
          ],
          "description": "Authentic The Ordinary AHA 30% + BHA 2% Peeling Solution Exfoliating for Uneven Texture & crafted with Hyaluronic Acid, Salicylic Acid, Glycolic Acid to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Hyaluronic Acid for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic The Ordinary packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Hyaluronic Acid",
                "Salicylic Acid",
                "Glycolic Acid",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Masks",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-the-ordinary-hyaluronic-acid-2-b5-with-ceramides-al",
          "brandId": "brand-ordinary",
          "brandName": "The Ordinary",
          "name": "Hyaluronic Acid 2% + B5 with Ceramides All-Day Hydration,Skin Barrier",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Hyaluronic Acid + Essential Ceramides Clinical The Ordinary Formula",
          "price": 22,
          "originalPrice": 28,
          "discount": "21% OFF",
          "rating": 4.6,
          "reviewsCount": 620,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Sensitive",
                "Dry",
                "Normal",
                "Combination"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Hyaluronic Acid",
                "Essential Ceramides",
                "Panthenol (Pro-Vitamin B5)"
          ],
          "badge": "",
          "image": "assets/images/products/brands/the-ordinary/hyaluronic-acid-2-b5-with-ceramides-all-da.jpg",
          "gallery": [
                "assets/images/products/brands/the-ordinary/hyaluronic-acid-2-b5-with-ceramides-all-da.jpg"
          ],
          "description": "Authentic The Ordinary Hyaluronic Acid 2% + B5 with Ceramides All-Day Hydration,Skin Barrier crafted with Hyaluronic Acid, Essential Ceramides, Panthenol (Pro-Vitamin B5) to support balanced, healthy skin across Sensitive, Dry, Normal complexions.",
          "benefits": [
                "Formulated with Hyaluronic Acid for targeted daily care",
                "Suitable for Sensitive, Dry, Normal skin types",
                "Dermatologist-tested authentic The Ordinary packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Hyaluronic Acid",
                "Essential Ceramides",
                "Panthenol (Pro-Vitamin B5)",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials",
        "hydration-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-the-ordinary-salicylic-acid-2-solution-face-serum-f",
          "brandId": "brand-ordinary",
          "brandName": "The Ordinary",
          "name": "Salicylic Acid 2% Solution Face Serum for Clogged Pores,Blackheads and",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Salicylic Acid Clinical The Ordinary Formula",
          "price": 14,
          "originalPrice": 16,
          "discount": "13% OFF",
          "rating": 3.8,
          "reviewsCount": 1190,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Acne & Breakouts"
          ],
          "actives": [
                "Salicylic Acid"
          ],
          "badge": "",
          "image": "assets/images/products/brands/the-ordinary/salicylic-acid-2-solution-face-serum-for-c.jpg",
          "gallery": [
                "assets/images/products/brands/the-ordinary/salicylic-acid-2-solution-face-serum-for-c.jpg"
          ],
          "description": "Authentic The Ordinary Salicylic Acid 2% Solution Face Serum for Clogged Pores,Blackheads and crafted with Salicylic Acid to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Salicylic Acid for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic The Ordinary packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Salicylic Acid",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-the-ordinary-retinol-0-5-in-squalane-face-serum-for",
          "brandId": "brand-ordinary",
          "brandName": "The Ordinary",
          "name": "Retinol 0.5% In Squalane Face Serum for Signs of Aging and Improved",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Retinol + Plant Squalane Clinical The Ordinary Formula",
          "price": 19,
          "originalPrice": 22,
          "discount": "14% OFF",
          "rating": 4.4,
          "reviewsCount": 215,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Fine Lines & Firmness"
          ],
          "actives": [
                "Retinol",
                "Plant Squalane"
          ],
          "badge": "",
          "image": "assets/images/products/brands/the-ordinary/retinol-0-5-in-squalane-face-serum-for-sig.jpg",
          "gallery": [
                "assets/images/products/brands/the-ordinary/retinol-0-5-in-squalane-face-serum-for-sig.jpg"
          ],
          "description": "Authentic The Ordinary Retinol 0.5% In Squalane Face Serum for Signs of Aging and Improved crafted with Retinol, Plant Squalane to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Retinol for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic The Ordinary packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Retinol",
                "Plant Squalane",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-the-ordinary-azelaic-acid-suspension-10-light-weigh",
          "brandId": "brand-ordinary",
          "brandName": "The Ordinary",
          "name": "Azelaic Acid Suspension 10% Light-Weight Moisturizer for Brightening &",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical The Ordinary Formula",
          "price": 26,
          "originalPrice": null,
          "discount": "",
          "rating": 4.9,
          "reviewsCount": 740,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/the-ordinary/azelaic-acid-suspension-10-light-weight-mo.jpg",
          "gallery": [
                "assets/images/products/brands/the-ordinary/azelaic-acid-suspension-10-light-weight-mo.jpg"
          ],
          "description": "Authentic The Ordinary Azelaic Acid Suspension 10% Light-Weight Moisturizer for Brightening & crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic The Ordinary packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": true
    },
    {
          "id": "prod-the-ordinary-ascorbyl-glucoside-solution-12-brighte",
          "brandId": "brand-ordinary",
          "brandName": "The Ordinary",
          "name": "Ascorbyl Glucoside Solution 12% Brightening Vitamin C Serum For Even",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Vitamin C Clinical The Ordinary Formula",
          "price": 32,
          "originalPrice": null,
          "discount": "",
          "rating": 3.9,
          "reviewsCount": 2680,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Vitamin C"
          ],
          "badge": "",
          "image": "assets/images/products/brands/the-ordinary/ascorbyl-glucoside-solution-12-brightening.jpg",
          "gallery": [
                "assets/images/products/brands/the-ordinary/ascorbyl-glucoside-solution-12-brightening.jpg"
          ],
          "description": "Authentic The Ordinary Ascorbyl Glucoside Solution 12% Brightening Vitamin C Serum For Even crafted with Vitamin C to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Vitamin C for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic The Ordinary packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Vitamin C",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": false,
          "stock": 0,
          "availabilityStatus": "Out of Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cerave-moisturizer-cream-for-dry-skin-barrier-rep",
          "brandId": "brand-cerave",
          "brandName": "CeraVe",
          "name": "Moisturizer Cream For Dry Skin & Barrier Repair",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical CeraVe Formula",
          "price": 40,
          "originalPrice": 69,
          "discount": "42% OFF",
          "rating": 4.9,
          "reviewsCount": 215,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Fine Lines & Firmness"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/cerave/moisturizer-cream-for-dry-skin-barrier-rep.jpg",
          "gallery": [
                "assets/images/products/brands/cerave/moisturizer-cream-for-dry-skin-barrier-rep.jpg"
          ],
          "description": "Authentic CeraVe Moisturizer Cream For Dry Skin & Barrier Repair crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic CeraVe packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials",
        "skincare-starter-kit",
        "hydration-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-cerave-ha-water-gel-face-moisturizer-with-hyaluro",
          "brandId": "brand-cerave",
          "brandName": "CeraVe",
          "name": "HA Water Gel Face Moisturizer With Hyaluronic Acid & Ceramides",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Hyaluronic Acid + Essential Ceramides Clinical CeraVe Formula",
          "price": 21,
          "originalPrice": 35,
          "discount": "40% OFF",
          "rating": 4.7,
          "reviewsCount": 740,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Sensitive",
                "Dry",
                "Normal",
                "Combination"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Hyaluronic Acid",
                "Essential Ceramides"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cerave/ha-water-gel-face-moisturizer-with-hyaluro.jpg",
          "gallery": [
                "assets/images/products/brands/cerave/ha-water-gel-face-moisturizer-with-hyaluro.jpg"
          ],
          "description": "Authentic CeraVe HA Water Gel Face Moisturizer With Hyaluronic Acid & Ceramides crafted with Hyaluronic Acid, Essential Ceramides to support balanced, healthy skin across Sensitive, Dry, Normal complexions.",
          "benefits": [
                "Formulated with Hyaluronic Acid for targeted daily care",
                "Suitable for Sensitive, Dry, Normal skin types",
                "Dermatologist-tested authentic CeraVe packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Hyaluronic Acid",
                "Essential Ceramides",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cerave-hydrating-cleanser-non-foaming-face-wash-f",
          "brandId": "brand-cerave",
          "brandName": "CeraVe",
          "name": "Hydrating Cleanser Non-Foaming Face Wash for Dry Skin",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Dermatological Hydrating Complex Clinical CeraVe Formula",
          "price": 22,
          "originalPrice": 33,
          "discount": "33% OFF",
          "rating": 4.5,
          "reviewsCount": 2680,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cerave/hydrating-cleanser-non-foaming-face-wash-f.jpg",
          "gallery": [
                "assets/images/products/brands/cerave/hydrating-cleanser-non-foaming-face-wash-f.jpg"
          ],
          "description": "Authentic CeraVe Hydrating Cleanser Non-Foaming Face Wash for Dry Skin crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic CeraVe packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cerave-brightening-vitamin-c-face-wash-for-dull-u",
          "brandId": "brand-cerave",
          "brandName": "CeraVe",
          "name": "Brightening Vitamin C Face Wash For Dull & Uneven Skin, Reduces Dark Spots",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Vitamin C Clinical CeraVe Formula",
          "price": 28,
          "originalPrice": 40,
          "discount": "30% OFF",
          "rating": 4.8,
          "reviewsCount": 310,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Vitamin C"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/cerave/brightening-vitamin-c-face-wash-for-dull-u.jpg",
          "gallery": [
                "assets/images/products/brands/cerave/brightening-vitamin-c-face-wash-for-dull-u.jpg"
          ],
          "description": "Authentic CeraVe Brightening Vitamin C Face Wash For Dull & Uneven Skin, Reduces Dark Spots crafted with Vitamin C to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Vitamin C for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic CeraVe packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Vitamin C",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-cerave-sa-smoothing-cleanser-for-dry-skin",
          "brandId": "brand-cerave",
          "brandName": "CeraVe",
          "name": "SA Smoothing Cleanser For Dry Skin",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Dermatological Hydrating Complex Clinical CeraVe Formula",
          "price": 27,
          "originalPrice": 36,
          "discount": "25% OFF",
          "rating": 4.3,
          "reviewsCount": 890,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cerave/sa-smoothing-cleanser-for-dry-skin.jpg",
          "gallery": [
                "assets/images/products/brands/cerave/sa-smoothing-cleanser-for-dry-skin.jpg"
          ],
          "description": "Authentic CeraVe SA Smoothing Cleanser For Dry Skin crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic CeraVe packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cerave-foaming-cleanser-face-wash-for-oily-skin",
          "brandId": "brand-cerave",
          "brandName": "CeraVe",
          "name": "Foaming Cleanser Face Wash For Oily Skin",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Dermatological Hydrating Complex Clinical CeraVe Formula",
          "price": 26,
          "originalPrice": 33,
          "discount": "21% OFF",
          "rating": 4.6,
          "reviewsCount": 530,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cerave/foaming-cleanser-face-wash-for-oily-skin.jpg",
          "gallery": [
                "assets/images/products/brands/cerave/foaming-cleanser-face-wash-for-oily-skin.jpg"
          ],
          "description": "Authentic CeraVe Foaming Cleanser Face Wash For Oily Skin crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic CeraVe packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cerave-blemish-control-cleanser-with-2-salicylic-",
          "brandId": "brand-cerave",
          "brandName": "CeraVe",
          "name": "Blemish Control Cleanser with 2% Salicylic Acid",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Salicylic Acid Clinical CeraVe Formula",
          "price": 26,
          "originalPrice": 31,
          "discount": "16% OFF",
          "rating": 3.8,
          "reviewsCount": 410,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Acne & Breakouts"
          ],
          "actives": [
                "Salicylic Acid"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cerave/blemish-control-cleanser-with-2-salicylic-.jpg",
          "gallery": [
                "assets/images/products/brands/cerave/blemish-control-cleanser-with-2-salicylic-.jpg"
          ],
          "description": "Authentic CeraVe Blemish Control Cleanser with 2% Salicylic Acid crafted with Salicylic Acid to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Salicylic Acid for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic CeraVe packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Salicylic Acid",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cerave-moisturizing-lotion-for-dry-to-very-dry-sk",
          "brandId": "brand-cerave",
          "brandName": "CeraVe",
          "name": "Moisturizing Lotion For Dry To Very Dry Skin",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical CeraVe Formula",
          "price": 41,
          "originalPrice": 47,
          "discount": "13% OFF",
          "rating": 4.4,
          "reviewsCount": 2140,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cerave/moisturizing-lotion-for-dry-to-very-dry-sk.jpg",
          "gallery": [
                "assets/images/products/brands/cerave/moisturizing-lotion-for-dry-to-very-dry-sk.jpg"
          ],
          "description": "Authentic CeraVe Moisturizing Lotion For Dry To Very Dry Skin crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic CeraVe packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cerave-oil-control-moisturizing-gel-cream",
          "brandId": "brand-cerave",
          "brandName": "CeraVe",
          "name": "Oil Control Moisturizing Gel-Cream",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical CeraVe Formula",
          "price": 25,
          "originalPrice": null,
          "discount": "",
          "rating": 4.9,
          "reviewsCount": 1480,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/cerave/oil-control-moisturizing-gel-cream.jpg",
          "gallery": [
                "assets/images/products/brands/cerave/oil-control-moisturizing-gel-cream.jpg"
          ],
          "description": "Authentic CeraVe Oil Control Moisturizing Gel-Cream crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic CeraVe packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": true
    },
    {
          "id": "prod-cerave-sa-exfoliating-rough-bumpy-smoothing-cream",
          "brandId": "brand-cerave",
          "brandName": "CeraVe",
          "name": "SA Exfoliating Rough & Bumpy Smoothing Cream",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical CeraVe Formula",
          "price": 25,
          "originalPrice": null,
          "discount": "",
          "rating": 3.9,
          "reviewsCount": 960,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "NEW",
          "image": "assets/images/products/brands/cerave/sa-exfoliating-rough-bumpy-smoothing-cream.jpg",
          "gallery": [
                "assets/images/products/brands/cerave/sa-exfoliating-rough-bumpy-smoothing-cream.jpg"
          ],
          "description": "Authentic CeraVe SA Exfoliating Rough & Bumpy Smoothing Cream crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic CeraVe packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": true
    },
    {
          "id": "prod-cerave-pm-facial-moisturizer",
          "brandId": "brand-cerave",
          "brandName": "CeraVe",
          "name": "PM Facial Moisturizer",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical CeraVe Formula",
          "price": 27,
          "originalPrice": 35,
          "discount": "23% OFF",
          "rating": 4.7,
          "reviewsCount": 1820,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cerave/pm-facial-moisturizer.jpg",
          "gallery": [
                "assets/images/products/brands/cerave/pm-facial-moisturizer.jpg"
          ],
          "description": "Authentic CeraVe PM Facial Moisturizer crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic CeraVe packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cerave-resurfacing-retinol-serum",
          "brandId": "brand-cerave",
          "brandName": "CeraVe",
          "name": "Resurfacing Retinol Serum",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Retinol Clinical CeraVe Formula",
          "price": 34,
          "originalPrice": 40,
          "discount": "15% OFF",
          "rating": 4.2,
          "reviewsCount": 620,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Fine Lines & Firmness"
          ],
          "actives": [
                "Retinol"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cerave/resurfacing-retinol-serum.jpg",
          "gallery": [
                "assets/images/products/brands/cerave/resurfacing-retinol-serum.jpg"
          ],
          "description": "Authentic CeraVe Resurfacing Retinol Serum crafted with Retinol to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Retinol for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic CeraVe packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Retinol",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": false,
          "stock": 0,
          "availabilityStatus": "Out of Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cetaphil-moisturising-cream",
          "brandId": "brand-cetaphil",
          "brandName": "Cetaphil",
          "name": "Moisturising Cream",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical Cetaphil Formula",
          "price": 24,
          "originalPrice": 41,
          "discount": "41% OFF",
          "rating": 4.9,
          "reviewsCount": 2680,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/cetaphil/moisturising-cream.jpg",
          "gallery": [
                "assets/images/products/brands/cetaphil/moisturising-cream.jpg"
          ],
          "description": "Authentic Cetaphil Moisturising Cream crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic Cetaphil packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-cetaphil-sun-light-gel-spf50",
          "brandId": "brand-cetaphil",
          "brandName": "Cetaphil",
          "name": "Sun Light Gel SPF50+",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Broad-Spectrum UV Filters Clinical Cetaphil Formula",
          "price": 34,
          "originalPrice": 57,
          "discount": "40% OFF",
          "rating": 4.7,
          "reviewsCount": 310,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Broad-Spectrum UV Filters"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cetaphil/sun-light-gel-spf50.jpg",
          "gallery": [
                "assets/images/products/brands/cetaphil/sun-light-gel-spf50.jpg"
          ],
          "description": "Authentic Cetaphil Sun Light Gel SPF50+ crafted with Broad-Spectrum UV Filters to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Broad-Spectrum UV Filters for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Cetaphil packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Broad-Spectrum UV Filters",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cetaphil-oily-skin-cleanser",
          "brandId": "brand-cetaphil",
          "brandName": "Cetaphil",
          "name": "Oily Skin Cleanser",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Dermatological Hydrating Complex Clinical Cetaphil Formula",
          "price": 30,
          "originalPrice": 45,
          "discount": "33% OFF",
          "rating": 4.5,
          "reviewsCount": 890,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cetaphil/oily-skin-cleanser.jpg",
          "gallery": [
                "assets/images/products/brands/cetaphil/oily-skin-cleanser.jpg"
          ],
          "description": "Authentic Cetaphil Oily Skin Cleanser crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Cetaphil packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cetaphil-moisturising-lotion",
          "brandId": "brand-cetaphil",
          "brandName": "Cetaphil",
          "name": "Moisturising Lotion",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical Cetaphil Formula",
          "price": 48,
          "originalPrice": 69,
          "discount": "30% OFF",
          "rating": 4.8,
          "reviewsCount": 530,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/cetaphil/moisturising-lotion.jpg",
          "gallery": [
                "assets/images/products/brands/cetaphil/moisturising-lotion.jpg"
          ],
          "description": "Authentic Cetaphil Moisturising Lotion crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Cetaphil packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-cetaphil-hydrating-foaming-cream-cleanser",
          "brandId": "brand-cetaphil",
          "brandName": "Cetaphil",
          "name": "Hydrating Foaming Cream Cleanser",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Dermatological Hydrating Complex Clinical Cetaphil Formula",
          "price": 30,
          "originalPrice": 39,
          "discount": "23% OFF",
          "rating": 4.3,
          "reviewsCount": 410,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cetaphil/hydrating-foaming-cream-cleanser.jpg",
          "gallery": [
                "assets/images/products/brands/cetaphil/hydrating-foaming-cream-cleanser.jpg"
          ],
          "description": "Authentic Cetaphil Hydrating Foaming Cream Cleanser crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic Cetaphil packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cetaphil-bright-healthy-radiance-brightness-refresh",
          "brandId": "brand-cetaphil",
          "brandName": "Cetaphil",
          "name": "Bright Healthy Radiance Brightness Refresh Toner",
          "category": "Toners & Mists",
          "subcategory": "Toners & Mists",
          "productType": "Toners & Mist",
          "subtitle": "Dermatological Hydrating Complex Clinical Cetaphil Formula",
          "price": 32,
          "originalPrice": 40,
          "discount": "20% OFF",
          "rating": 4.6,
          "reviewsCount": 2140,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cetaphil/bright-healthy-radiance-brightness-refresh.jpg",
          "gallery": [
                "assets/images/products/brands/cetaphil/bright-healthy-radiance-brightness-refresh.jpg"
          ],
          "description": "Authentic Cetaphil Bright Healthy Radiance Brightness Refresh Toner crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Cetaphil packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Toners & Mists",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cetaphil-daily-advance-ultra-hydrating-lotion",
          "brandId": "brand-cetaphil",
          "brandName": "Cetaphil",
          "name": "Daily Advance Ultra Hydrating Lotion",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical Cetaphil Formula",
          "price": 20,
          "originalPrice": 24,
          "discount": "17% OFF",
          "rating": 3.8,
          "reviewsCount": 1480,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cetaphil/daily-advance-ultra-hydrating-lotion.jpg",
          "gallery": [
                "assets/images/products/brands/cetaphil/daily-advance-ultra-hydrating-lotion.jpg"
          ],
          "description": "Authentic Cetaphil Daily Advance Ultra Hydrating Lotion crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Cetaphil packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cetaphil-baby-daily-lotion",
          "brandId": "brand-cetaphil",
          "brandName": "Cetaphil",
          "name": "Baby Daily Lotion",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical Cetaphil Formula",
          "price": 27,
          "originalPrice": 31,
          "discount": "13% OFF",
          "rating": 4.4,
          "reviewsCount": 960,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cetaphil/baby-daily-lotion.jpg",
          "gallery": [
                "assets/images/products/brands/cetaphil/baby-daily-lotion.jpg"
          ],
          "description": "Authentic Cetaphil Baby Daily Lotion crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Cetaphil packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cetaphil-sun-gel-spf30",
          "brandId": "brand-cetaphil",
          "brandName": "Cetaphil",
          "name": "Sun Gel SPF30+",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Broad-Spectrum UV Filters Clinical Cetaphil Formula",
          "price": 38,
          "originalPrice": null,
          "discount": "",
          "rating": 4.9,
          "reviewsCount": 1820,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Broad-Spectrum UV Filters"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/cetaphil/sun-gel-spf30.jpg",
          "gallery": [
                "assets/images/products/brands/cetaphil/sun-gel-spf30.jpg"
          ],
          "description": "Authentic Cetaphil Sun Gel SPF30+ crafted with Broad-Spectrum UV Filters to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Broad-Spectrum UV Filters for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Cetaphil packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Broad-Spectrum UV Filters",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": true
    },
    {
          "id": "prod-cetaphil-advanced-recovery-serum",
          "brandId": "brand-cetaphil",
          "brandName": "Cetaphil",
          "name": "Advanced Recovery Serum",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Dermatological Hydrating Complex Clinical Cetaphil Formula",
          "price": 46,
          "originalPrice": null,
          "discount": "",
          "rating": 3.9,
          "reviewsCount": 620,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "NEW",
          "image": "assets/images/products/brands/cetaphil/advanced-recovery-serum.jpg",
          "gallery": [
                "assets/images/products/brands/cetaphil/advanced-recovery-serum.jpg"
          ],
          "description": "Authentic Cetaphil Advanced Recovery Serum crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Cetaphil packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": true
    },
    {
          "id": "prod-cetaphil-optimal-hydration-activation-serum-with-hy",
          "brandId": "brand-cetaphil",
          "brandName": "Cetaphil",
          "name": "Optimal Hydration Activation Serum with Hyaluronic Acid + Vitamin E",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Hyaluronic Acid Clinical Cetaphil Formula",
          "price": 25,
          "originalPrice": 32,
          "discount": "22% OFF",
          "rating": 4.7,
          "reviewsCount": 1190,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Hyaluronic Acid"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cetaphil/optimal-hydration-activation-serum-with-hy.jpg",
          "gallery": [
                "assets/images/products/brands/cetaphil/optimal-hydration-activation-serum-with-hy.jpg"
          ],
          "description": "Authentic Cetaphil Optimal Hydration Activation Serum with Hyaluronic Acid + Vitamin E crafted with Hyaluronic Acid to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Hyaluronic Acid for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Cetaphil packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Hyaluronic Acid",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cetaphil-optimal-healthy-renew-facial-serum",
          "brandId": "brand-cetaphil",
          "brandName": "Cetaphil",
          "name": "Optimal Healthy Renew Facial Serum",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Dermatological Hydrating Complex Clinical Cetaphil Formula",
          "price": 48,
          "originalPrice": 56,
          "discount": "14% OFF",
          "rating": 4.2,
          "reviewsCount": 215,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cetaphil/optimal-healthy-renew-facial-serum.jpg",
          "gallery": [
                "assets/images/products/brands/cetaphil/optimal-healthy-renew-facial-serum.jpg"
          ],
          "description": "Authentic Cetaphil Optimal Healthy Renew Facial Serum crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Cetaphil packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-cetaphil-dam-daily-advance-ultra-hydrating-lotion",
          "brandId": "brand-cetaphil",
          "brandName": "Cetaphil",
          "name": "DAM Daily Advance Ultra Hydrating Lotion",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical Cetaphil Formula",
          "price": 12,
          "originalPrice": null,
          "discount": "",
          "rating": 4.6,
          "reviewsCount": 740,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/cetaphil/dam-daily-advance-ultra-hydrating-lotion.jpg",
          "gallery": [
                "assets/images/products/brands/cetaphil/dam-daily-advance-ultra-hydrating-lotion.jpg"
          ],
          "description": "Authentic Cetaphil DAM Daily Advance Ultra Hydrating Lotion crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Cetaphil packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": false,
          "stock": 0,
          "availabilityStatus": "Out of Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-minimalist-10-vitamin-c-face-serum-brightens-illumi",
          "brandId": "brand-minimalist",
          "brandName": "Minimalist",
          "name": "10% Vitamin C Face Serum Brightens & Illuminates Skin For All Skin Type",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Vitamin C Clinical Minimalist Formula",
          "price": 19,
          "originalPrice": 33,
          "discount": "42% OFF",
          "rating": 4.9,
          "reviewsCount": 890,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Vitamin C"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/minimalist/10-vitamin-c-face-serum-brightens-illumina.jpg",
          "gallery": [
                "assets/images/products/brands/minimalist/10-vitamin-c-face-serum-brightens-illumina.jpg"
          ],
          "description": "Authentic Minimalist 10% Vitamin C Face Serum Brightens & Illuminates Skin For All Skin Type crafted with Vitamin C to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Vitamin C for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Minimalist packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Vitamin C",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials",
        "skincare-starter-kit"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-minimalist-2-salicylic-acid-lha-cleanser-reduces-se",
          "brandId": "brand-minimalist",
          "brandName": "Minimalist",
          "name": "2% Salicylic Acid + LHA Cleanser Reduces Sebum & Acne",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Hyaluronic Acid + Salicylic Acid Clinical Minimalist Formula",
          "price": 9,
          "originalPrice": 15,
          "discount": "40% OFF",
          "rating": 4.7,
          "reviewsCount": 530,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Acne & Breakouts"
          ],
          "actives": [
                "Hyaluronic Acid",
                "Salicylic Acid"
          ],
          "badge": "",
          "image": "assets/images/products/brands/minimalist/2-salicylic-acid-lha-cleanser-reduces-sebu.jpg",
          "gallery": [
                "assets/images/products/brands/minimalist/2-salicylic-acid-lha-cleanser-reduces-sebu.jpg"
          ],
          "description": "Authentic Minimalist 2% Salicylic Acid + LHA Cleanser Reduces Sebum & Acne crafted with Hyaluronic Acid, Salicylic Acid to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Hyaluronic Acid for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic Minimalist packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Hyaluronic Acid",
                "Salicylic Acid",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-minimalist-5-niacinamide-face-serum-with-bifida-fer",
          "brandId": "brand-minimalist",
          "brandName": "Minimalist",
          "name": "5% Niacinamide Face Serum With Bifida Ferment & Oat Extract For",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Niacinamide Clinical Minimalist Formula",
          "price": 16,
          "originalPrice": 24,
          "discount": "33% OFF",
          "rating": 4.5,
          "reviewsCount": 410,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Niacinamide"
          ],
          "badge": "",
          "image": "assets/images/products/brands/minimalist/5-niacinamide-face-serum-with-bifida-ferme.jpg",
          "gallery": [
                "assets/images/products/brands/minimalist/5-niacinamide-face-serum-with-bifida-ferme.jpg"
          ],
          "description": "Authentic Minimalist 5% Niacinamide Face Serum With Bifida Ferment & Oat Extract For crafted with Niacinamide to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Niacinamide for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Minimalist packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Niacinamide",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-minimalist-spf-50-pa-sunscreen-with-multi-vitamin-f",
          "brandId": "brand-minimalist",
          "brandName": "Minimalist",
          "name": "SPF 50 PA ++++ Sunscreen With Multi-Vitamin For Reducing Photoaging &",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Broad-Spectrum UV Filters Clinical Minimalist Formula",
          "price": 11,
          "originalPrice": 16,
          "discount": "31% OFF",
          "rating": 4.8,
          "reviewsCount": 2140,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Broad-Spectrum UV Filters"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/minimalist/spf-50-pa-sunscreen-with-multi-vitamin-for.jpg",
          "gallery": [
                "assets/images/products/brands/minimalist/spf-50-pa-sunscreen-with-multi-vitamin-for.jpg"
          ],
          "description": "Authentic Minimalist SPF 50 PA ++++ Sunscreen With Multi-Vitamin For Reducing Photoaging & crafted with Broad-Spectrum UV Filters to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Broad-Spectrum UV Filters for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Minimalist packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Broad-Spectrum UV Filters",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-minimalist-b12-oat-extract-6-5-gentle-cleanser",
          "brandId": "brand-minimalist",
          "brandName": "Minimalist",
          "name": "B12 + Oat Extract 6.5% Gentle Cleanser",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Dermatological Hydrating Complex Clinical Minimalist Formula",
          "price": 9,
          "originalPrice": 12,
          "discount": "25% OFF",
          "rating": 4.3,
          "reviewsCount": 1480,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Sensitive",
                "Dry",
                "Normal",
                "Combination"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/minimalist/b12-oat-extract-6-5-gentle-cleanser.jpg",
          "gallery": [
                "assets/images/products/brands/minimalist/b12-oat-extract-6-5-gentle-cleanser.jpg"
          ],
          "description": "Authentic Minimalist B12 + Oat Extract 6.5% Gentle Cleanser crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Sensitive, Dry, Normal complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Sensitive, Dry, Normal skin types",
                "Dermatologist-tested authentic Minimalist packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-minimalist-8-glycolic-acid-toner-for-glowing-skin-f",
          "brandId": "brand-minimalist",
          "brandName": "Minimalist",
          "name": "8% Glycolic Acid Toner For Glowing Skin for Body, Face, Underarms & Scalp",
          "category": "Toners & Mists",
          "subcategory": "Toners & Mists",
          "productType": "Toners & Mist",
          "subtitle": "Glycolic Acid Clinical Minimalist Formula",
          "price": 13,
          "originalPrice": 16,
          "discount": "19% OFF",
          "rating": 4.6,
          "reviewsCount": 960,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Glycolic Acid"
          ],
          "badge": "",
          "image": "assets/images/products/brands/minimalist/8-glycolic-acid-toner-for-glowing-skin-for.jpg",
          "gallery": [
                "assets/images/products/brands/minimalist/8-glycolic-acid-toner-for-glowing-skin-for.jpg"
          ],
          "description": "Authentic Minimalist 8% Glycolic Acid Toner For Glowing Skin for Body, Face, Underarms & Scalp crafted with Glycolic Acid to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Glycolic Acid for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Minimalist packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Glycolic Acid",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Toners & Mists",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-minimalist-salicylic-acid-lha-02-cleanser",
          "brandId": "brand-minimalist",
          "brandName": "Minimalist",
          "name": "Salicylic Acid + LHA 02% Cleanser",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Hyaluronic Acid + Salicylic Acid Clinical Minimalist Formula",
          "price": 16,
          "originalPrice": 19,
          "discount": "16% OFF",
          "rating": 3.8,
          "reviewsCount": 1820,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Acne & Breakouts"
          ],
          "actives": [
                "Hyaluronic Acid",
                "Salicylic Acid"
          ],
          "badge": "",
          "image": "assets/images/products/brands/minimalist/salicylic-acid-lha-02-cleanser.jpg",
          "gallery": [
                "assets/images/products/brands/minimalist/salicylic-acid-lha-02-cleanser.jpg"
          ],
          "description": "Authentic Minimalist Salicylic Acid + LHA 02% Cleanser crafted with Hyaluronic Acid, Salicylic Acid to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Hyaluronic Acid for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic Minimalist packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Hyaluronic Acid",
                "Salicylic Acid",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-minimalist-aquaporin-5-booster-face-wash-with-hyalu",
          "brandId": "brand-minimalist",
          "brandName": "Minimalist",
          "name": "Aquaporin 5% Booster Face Wash With Hyaluronic Acid",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Hyaluronic Acid Clinical Minimalist Formula",
          "price": 11,
          "originalPrice": 12,
          "discount": "8% OFF",
          "rating": 4.4,
          "reviewsCount": 620,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Hyaluronic Acid"
          ],
          "badge": "",
          "image": "assets/images/products/brands/minimalist/aquaporin-5-booster-face-wash-with-hyaluro.jpg",
          "gallery": [
                "assets/images/products/brands/minimalist/aquaporin-5-booster-face-wash-with-hyaluro.jpg"
          ],
          "description": "Authentic Minimalist Aquaporin 5% Booster Face Wash With Hyaluronic Acid crafted with Hyaluronic Acid to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Hyaluronic Acid for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Minimalist packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Hyaluronic Acid",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-minimalist-10-multi-peptide-face-serum-for-anti-agi",
          "brandId": "brand-minimalist",
          "brandName": "Minimalist",
          "name": "10% Multi Peptide Face Serum For Anti Aging & Collagen Boost With",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Multi-Peptide Complex Clinical Minimalist Formula",
          "price": 19,
          "originalPrice": null,
          "discount": "",
          "rating": 4.9,
          "reviewsCount": 1190,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Fine Lines & Firmness"
          ],
          "actives": [
                "Multi-Peptide Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/minimalist/10-multi-peptide-face-serum-for-anti-aging.jpg",
          "gallery": [
                "assets/images/products/brands/minimalist/10-multi-peptide-face-serum-for-anti-aging.jpg"
          ],
          "description": "Authentic Minimalist 10% Multi Peptide Face Serum For Anti Aging & Collagen Boost With crafted with Multi-Peptide Complex to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Multi-Peptide Complex for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Minimalist packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Multi-Peptide Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": true
    },
    {
          "id": "prod-minimalist-2-hyaluronic-acid-pga-with-face-serum-fo",
          "brandId": "brand-minimalist",
          "brandName": "Minimalist",
          "name": "2% Hyaluronic Acid + PGA with Face Serum For Deep, Multilevel Hydration",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Hyaluronic Acid Clinical Minimalist Formula",
          "price": 16,
          "originalPrice": null,
          "discount": "",
          "rating": 3.9,
          "reviewsCount": 215,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Hyaluronic Acid"
          ],
          "badge": "",
          "image": "assets/images/products/brands/minimalist/2-hyaluronic-acid-pga-with-face-serum-for-.jpg",
          "gallery": [
                "assets/images/products/brands/minimalist/2-hyaluronic-acid-pga-with-face-serum-for-.jpg"
          ],
          "description": "Authentic Minimalist 2% Hyaluronic Acid + PGA with Face Serum For Deep, Multilevel Hydration crafted with Hyaluronic Acid to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Hyaluronic Acid for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Minimalist packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Hyaluronic Acid",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": false,
          "stock": 0,
          "availabilityStatus": "Out of Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-plum-3-niacinamide-rice-water-toner-for-oily-co",
          "brandId": "brand-plum",
          "brandName": "Plum",
          "name": "3% Niacinamide & Rice Water Toner For Oily, Combination Skin,",
          "category": "Toners & Mists",
          "subcategory": "Toners & Mists",
          "productType": "Toners & Mist",
          "subtitle": "Niacinamide Clinical Plum Formula",
          "price": 12,
          "originalPrice": 21,
          "discount": "43% OFF",
          "rating": 4.9,
          "reviewsCount": 620,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Niacinamide"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/plum/3-niacinamide-rice-water-toner-for-oily-co.jpg",
          "gallery": [
                "assets/images/products/brands/plum/3-niacinamide-rice-water-toner-for-oily-co.jpg"
          ],
          "description": "Authentic Plum 3% Niacinamide & Rice Water Toner For Oily, Combination Skin, crafted with Niacinamide to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Niacinamide for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Plum packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Niacinamide",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Toners & Mists",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-plum-10-niacinamide-serum-with-rice-water-fades",
          "brandId": "brand-plum",
          "brandName": "Plum",
          "name": "10% Niacinamide Serum with Rice Water, Fades Acne Marks & Dark Spots,",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Niacinamide Clinical Plum Formula",
          "price": 22,
          "originalPrice": 37,
          "discount": "41% OFF",
          "rating": 4.7,
          "reviewsCount": 1190,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Acne & Breakouts",
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Niacinamide"
          ],
          "badge": "",
          "image": "assets/images/products/brands/plum/10-niacinamide-serum-with-rice-water-fades.jpg",
          "gallery": [
                "assets/images/products/brands/plum/10-niacinamide-serum-with-rice-water-fades.jpg"
          ],
          "description": "Authentic Plum 10% Niacinamide Serum with Rice Water, Fades Acne Marks & Dark Spots, crafted with Niacinamide to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Niacinamide for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic Plum packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Niacinamide",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-plum-black-rice-niacinamide-txa-10-night-clarit",
          "brandId": "brand-plum",
          "brandName": "Plum",
          "name": "Black Rice & Niacinamide-TXA 10% Night Clarity Jelly Serum",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Niacinamide Clinical Plum Formula",
          "price": 17,
          "originalPrice": 26,
          "discount": "35% OFF",
          "rating": 4.5,
          "reviewsCount": 215,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Niacinamide"
          ],
          "badge": "",
          "image": "assets/images/products/brands/plum/black-rice-niacinamide-txa-10-night-clarit.jpg",
          "gallery": [
                "assets/images/products/brands/plum/black-rice-niacinamide-txa-10-night-clarit.jpg"
          ],
          "description": "Authentic Plum Black Rice & Niacinamide-TXA 10% Night Clarity Jelly Serum crafted with Niacinamide to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Niacinamide for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Plum packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Niacinamide",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-plum-spf-50-pa-sunscreen-with-2-niacinamide-in-",
          "brandId": "brand-plum",
          "brandName": "Plum",
          "name": "SPF 50 PA++++ Sunscreen with 2% Niacinamide, In-Vivo & In Vitro",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Niacinamide Clinical Plum Formula",
          "price": 11,
          "originalPrice": 16,
          "discount": "31% OFF",
          "rating": 4.8,
          "reviewsCount": 740,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Niacinamide"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/plum/spf-50-pa-sunscreen-with-2-niacinamide-in-.jpg",
          "gallery": [
                "assets/images/products/brands/plum/spf-50-pa-sunscreen-with-2-niacinamide-in-.jpg"
          ],
          "description": "Authentic Plum SPF 50 PA++++ Sunscreen with 2% Niacinamide, In-Vivo & In Vitro crafted with Niacinamide to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Niacinamide for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Plum packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Niacinamide",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-plum-bodylovin-vanilla-caramello-body-lotion-wi",
          "brandId": "brand-plum",
          "brandName": "Plum",
          "name": "BodyLovin' Vanilla Caramello Body Lotion with Cocoa Butter & Vitamin B5",
          "category": "Bodycare",
          "subcategory": "Bodycare",
          "productType": "Bodycare",
          "subtitle": "Panthenol (Pro-Vitamin B5) Clinical Plum Formula",
          "price": 11,
          "originalPrice": 14,
          "discount": "21% OFF",
          "rating": 4.3,
          "reviewsCount": 2680,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Panthenol (Pro-Vitamin B5)"
          ],
          "badge": "",
          "image": "assets/images/products/brands/plum/bodylovin-vanilla-caramello-body-lotion-wi.jpg",
          "gallery": [
                "assets/images/products/brands/plum/bodylovin-vanilla-caramello-body-lotion-wi.jpg"
          ],
          "description": "Authentic Plum BodyLovin' Vanilla Caramello Body Lotion with Cocoa Butter & Vitamin B5 crafted with Panthenol (Pro-Vitamin B5) to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Panthenol (Pro-Vitamin B5) for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Plum packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Panthenol (Pro-Vitamin B5)",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Bodycare",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-plum-2-niacinamide-face-wash-for-oily-skin-fade",
          "brandId": "brand-plum",
          "brandName": "Plum",
          "name": "2% Niacinamide Face Wash for Oily Skin,Fades Acne Marks & Brightens",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Niacinamide Clinical Plum Formula",
          "price": 11,
          "originalPrice": 14,
          "discount": "21% OFF",
          "rating": 4.6,
          "reviewsCount": 310,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Acne & Breakouts",
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Niacinamide"
          ],
          "badge": "",
          "image": "assets/images/products/brands/plum/2-niacinamide-face-wash-for-oily-skin-fade.jpg",
          "gallery": [
                "assets/images/products/brands/plum/2-niacinamide-face-wash-for-oily-skin-fade.jpg"
          ],
          "description": "Authentic Plum 2% Niacinamide Face Wash for Oily Skin,Fades Acne Marks & Brightens crafted with Niacinamide to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Niacinamide for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic Plum packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Niacinamide",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-plum-calendula-10-vitamin-c-barrier-boosting-gl",
          "brandId": "brand-plum",
          "brandName": "Plum",
          "name": "Calendula & 10% Vitamin C Barrier Boosting + Glow Serum",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Vitamin C Clinical Plum Formula",
          "price": 15,
          "originalPrice": 18,
          "discount": "17% OFF",
          "rating": 3.8,
          "reviewsCount": 890,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Vitamin C"
          ],
          "badge": "",
          "image": "assets/images/products/brands/plum/calendula-10-vitamin-c-barrier-boosting-gl.jpg",
          "gallery": [
                "assets/images/products/brands/plum/calendula-10-vitamin-c-barrier-boosting-gl.jpg"
          ],
          "description": "Authentic Plum Calendula & 10% Vitamin C Barrier Boosting + Glow Serum crafted with Vitamin C to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Vitamin C for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Plum packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Vitamin C",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-plum-cerasense-moisturizing-creme-instant-barri",
          "brandId": "brand-plum",
          "brandName": "Plum",
          "name": "Cerasense Moisturizing Creme Instant Barrier Repair",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical Plum Formula",
          "price": 17,
          "originalPrice": 19,
          "discount": "11% OFF",
          "rating": 4.4,
          "reviewsCount": 530,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Fine Lines & Firmness"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/plum/cerasense-moisturizing-creme-instant-barri.jpg",
          "gallery": [
                "assets/images/products/brands/plum/cerasense-moisturizing-creme-instant-barri.jpg"
          ],
          "description": "Authentic Plum Cerasense Moisturizing Creme Instant Barrier Repair crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic Plum packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-plum-e-luminence-supple-cleansing-balm-non-dryi",
          "brandId": "brand-plum",
          "brandName": "Plum",
          "name": "E-Luminence Supple Cleansing Balm, Non-Drying Face, Lip & Eye",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical Plum Formula",
          "price": 15,
          "originalPrice": null,
          "discount": "",
          "rating": 4.9,
          "reviewsCount": 410,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Fine Lines & Firmness"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/plum/e-luminence-supple-cleansing-balm-non-dryi.jpg",
          "gallery": [
                "assets/images/products/brands/plum/e-luminence-supple-cleansing-balm-non-dryi.jpg"
          ],
          "description": "Authentic Plum E-Luminence Supple Cleansing Balm, Non-Drying Face, Lip & Eye crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Plum packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": true
    },
    {
          "id": "prod-plum-peptides-shampoo-with-coconut-milk-for-dry",
          "brandId": "brand-plum",
          "brandName": "Plum",
          "name": "Peptides Shampoo with Coconut Milk for Dry & Rough Hair 22x Softer",
          "category": "Haircare",
          "subcategory": "Haircare",
          "productType": "Haircare",
          "subtitle": "Multi-Peptide Complex Clinical Plum Formula",
          "price": 15,
          "originalPrice": null,
          "discount": "",
          "rating": 3.9,
          "reviewsCount": 2140,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Fine Lines & Firmness"
          ],
          "actives": [
                "Multi-Peptide Complex"
          ],
          "badge": "NEW",
          "image": "assets/images/products/brands/plum/peptides-shampoo-with-coconut-milk-for-dry.jpg",
          "gallery": [
                "assets/images/products/brands/plum/peptides-shampoo-with-coconut-milk-for-dry.jpg"
          ],
          "description": "Authentic Plum Peptides Shampoo with Coconut Milk for Dry & Rough Hair 22x Softer crafted with Multi-Peptide Complex to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Multi-Peptide Complex for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Plum packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Multi-Peptide Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Haircare",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": true
    },
    {
          "id": "prod-plum-bodylovin-hazelnut-eclair-body-butter",
          "brandId": "brand-plum",
          "brandName": "Plum",
          "name": "BodyLovin' Hazelnut Eclair Body Butter",
          "category": "Bodycare",
          "subcategory": "Bodycare",
          "productType": "Bodycare",
          "subtitle": "Dermatological Hydrating Complex Clinical Plum Formula",
          "price": 15,
          "originalPrice": 19,
          "discount": "21% OFF",
          "rating": 4.7,
          "reviewsCount": 1480,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/plum/bodylovin-hazelnut-eclair-body-butter.jpg",
          "gallery": [
                "assets/images/products/brands/plum/bodylovin-hazelnut-eclair-body-butter.jpg"
          ],
          "description": "Authentic Plum BodyLovin' Hazelnut Eclair Body Butter crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Plum packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Bodycare",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-plum-bodylovin-boardroom-in-bora-bora-lotion",
          "brandId": "brand-plum",
          "brandName": "Plum",
          "name": "BodyLovin' Boardroom In Bora Bora Lotion",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical Plum Formula",
          "price": 13,
          "originalPrice": 15,
          "discount": "13% OFF",
          "rating": 4.2,
          "reviewsCount": 960,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/plum/bodylovin-boardroom-in-bora-bora-lotion.jpg",
          "gallery": [
                "assets/images/products/brands/plum/bodylovin-boardroom-in-bora-bora-lotion.jpg"
          ],
          "description": "Authentic Plum BodyLovin' Boardroom In Bora Bora Lotion crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Plum packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": false,
          "stock": 0,
          "availabilityStatus": "Out of Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-dot-key-plushie-jelly-lip-balm-spf-50",
          "brandId": "brand-dot-key",
          "brandName": "Dot & Key",
          "name": "Plushie Jelly Lip Balm SPF 50+",
          "category": "Lip Care",
          "subcategory": "Lip Care",
          "productType": "Lip Care",
          "subtitle": "Dermatological Hydrating Complex Clinical Dot & Key Formula",
          "price": 9,
          "originalPrice": 16,
          "discount": "44% OFF",
          "rating": 4.9,
          "reviewsCount": 740,
          "sizes": [
                "10g"
          ],
          "selectedSize": "10g",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/dot-key/plushie-jelly-lip-balm-spf-50.jpg",
          "gallery": [
                "assets/images/products/brands/dot-key/plushie-jelly-lip-balm-spf-50.jpg"
          ],
          "description": "Authentic Dot & Key Plushie Jelly Lip Balm SPF 50+ crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Dot & Key packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Lip Care",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-dot-key-dragon-fruit-bounce-jelly-moisturizer-with",
          "brandId": "brand-dot-key",
          "brandName": "Dot & Key",
          "name": "Dragon Fruit Bounce Jelly Moisturizer With Plant PDRN",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical Dot & Key Formula",
          "price": 14,
          "originalPrice": 23,
          "discount": "39% OFF",
          "rating": 4.7,
          "reviewsCount": 2680,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/dot-key/dragon-fruit-bounce-jelly-moisturizer-with.jpg",
          "gallery": [
                "assets/images/products/brands/dot-key/dragon-fruit-bounce-jelly-moisturizer-with.jpg"
          ],
          "description": "Authentic Dot & Key Dragon Fruit Bounce Jelly Moisturizer With Plant PDRN crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Dot & Key packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-dot-key-strawberry-dew-micellar-face-wash",
          "brandId": "brand-dot-key",
          "brandName": "Dot & Key",
          "name": "Strawberry Dew Micellar Face Wash",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Dermatological Hydrating Complex Clinical Dot & Key Formula",
          "price": 9,
          "originalPrice": 14,
          "discount": "36% OFF",
          "rating": 4.5,
          "reviewsCount": 310,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/dot-key/strawberry-dew-micellar-face-wash.jpg",
          "gallery": [
                "assets/images/products/brands/dot-key/strawberry-dew-micellar-face-wash.jpg"
          ],
          "description": "Authentic Dot & Key Strawberry Dew Micellar Face Wash crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Dot & Key packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-dot-key-watermelon-clay-mask",
          "brandId": "brand-dot-key",
          "brandName": "Dot & Key",
          "name": "Watermelon Clay Mask",
          "category": "Face Masks",
          "subcategory": "Face Masks",
          "productType": "Face Mask",
          "subtitle": "Dermatological Hydrating Complex Clinical Dot & Key Formula",
          "price": 14,
          "originalPrice": 20,
          "discount": "30% OFF",
          "rating": 4.8,
          "reviewsCount": 890,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/dot-key/watermelon-clay-mask.jpg",
          "gallery": [
                "assets/images/products/brands/dot-key/watermelon-clay-mask.jpg"
          ],
          "description": "Authentic Dot & Key Watermelon Clay Mask crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Dot & Key packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Masks",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-dot-key-strawberry-bright-niacinamide-gel-face-was",
          "brandId": "brand-dot-key",
          "brandName": "Dot & Key",
          "name": "Strawberry Bright Niacinamide Gel Face Wash",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Niacinamide Clinical Dot & Key Formula",
          "price": 9,
          "originalPrice": 12,
          "discount": "25% OFF",
          "rating": 4.3,
          "reviewsCount": 530,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Niacinamide"
          ],
          "badge": "",
          "image": "assets/images/products/brands/dot-key/strawberry-bright-niacinamide-gel-face-was.jpg",
          "gallery": [
                "assets/images/products/brands/dot-key/strawberry-bright-niacinamide-gel-face-was.jpg"
          ],
          "description": "Authentic Dot & Key Strawberry Bright Niacinamide Gel Face Wash crafted with Niacinamide to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Niacinamide for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Dot & Key packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Niacinamide",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-dot-key-vitamin-c-e-100-mineral-sunscreen-in-vivo-",
          "brandId": "brand-dot-key",
          "brandName": "Dot & Key",
          "name": "Vitamin C + E 100% Mineral Sunscreen IN-VIVO tested SPF 50+, PA++++",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Vitamin C Clinical Dot & Key Formula",
          "price": 19,
          "originalPrice": 24,
          "discount": "21% OFF",
          "rating": 4.6,
          "reviewsCount": 410,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Vitamin C"
          ],
          "badge": "",
          "image": "assets/images/products/brands/dot-key/vitamin-c-e-100-mineral-sunscreen-in-vivo-.jpg",
          "gallery": [
                "assets/images/products/brands/dot-key/vitamin-c-e-100-mineral-sunscreen-in-vivo-.jpg"
          ],
          "description": "Authentic Dot & Key Vitamin C + E 100% Mineral Sunscreen IN-VIVO tested SPF 50+, PA++++ crafted with Vitamin C to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Vitamin C for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Dot & Key packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Vitamin C",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-dot-key-meltie-lip-balm-in-vivo-tested-spf-50-pa",
          "brandId": "brand-dot-key",
          "brandName": "Dot & Key",
          "name": "Meltie Lip Balm In-Vivo Tested SPF 50 PA+++",
          "category": "Lip Care",
          "subcategory": "Lip Care",
          "productType": "Lip Care",
          "subtitle": "Dermatological Hydrating Complex Clinical Dot & Key Formula",
          "price": 10,
          "originalPrice": 12,
          "discount": "17% OFF",
          "rating": 3.8,
          "reviewsCount": 2140,
          "sizes": [
                "10g"
          ],
          "selectedSize": "10g",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/dot-key/meltie-lip-balm-in-vivo-tested-spf-50-pa.jpg",
          "gallery": [
                "assets/images/products/brands/dot-key/meltie-lip-balm-in-vivo-tested-spf-50-pa.jpg"
          ],
          "description": "Authentic Dot & Key Meltie Lip Balm In-Vivo Tested SPF 50 PA+++ crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Dot & Key packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Lip Care",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-dot-key-strawberry-dew-tinted-sunscreen-spf-50-pa-",
          "brandId": "brand-dot-key",
          "brandName": "Dot & Key",
          "name": "Strawberry Dew Tinted Sunscreen SPF 50+ PA++++ With New-Age UV Filters",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Broad-Spectrum UV Filters Clinical Dot & Key Formula",
          "price": 17,
          "originalPrice": 19,
          "discount": "11% OFF",
          "rating": 4.4,
          "reviewsCount": 1480,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Broad-Spectrum UV Filters"
          ],
          "badge": "",
          "image": "assets/images/products/brands/dot-key/strawberry-dew-tinted-sunscreen-spf-50-pa-.jpg",
          "gallery": [
                "assets/images/products/brands/dot-key/strawberry-dew-tinted-sunscreen-spf-50-pa-.jpg"
          ],
          "description": "Authentic Dot & Key Strawberry Dew Tinted Sunscreen SPF 50+ PA++++ With New-Age UV Filters crafted with Broad-Spectrum UV Filters to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Broad-Spectrum UV Filters for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Dot & Key packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Broad-Spectrum UV Filters",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-dot-key-barrier-repair-intense-moisturizer-with-ce",
          "brandId": "brand-dot-key",
          "brandName": "Dot & Key",
          "name": "Barrier Repair Intense Moisturizer With Ceramides",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Essential Ceramides Clinical Dot & Key Formula",
          "price": 12,
          "originalPrice": null,
          "discount": "",
          "rating": 4.9,
          "reviewsCount": 960,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Sensitive",
                "Dry",
                "Normal",
                "Combination"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Fine Lines & Firmness"
          ],
          "actives": [
                "Essential Ceramides"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/dot-key/barrier-repair-intense-moisturizer-with-ce.jpg",
          "gallery": [
                "assets/images/products/brands/dot-key/barrier-repair-intense-moisturizer-with-ce.jpg"
          ],
          "description": "Authentic Dot & Key Barrier Repair Intense Moisturizer With Ceramides crafted with Essential Ceramides to support balanced, healthy skin across Sensitive, Dry, Normal complexions.",
          "benefits": [
                "Formulated with Essential Ceramides for targeted daily care",
                "Suitable for Sensitive, Dry, Normal skin types",
                "Dermatologist-tested authentic Dot & Key packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Essential Ceramides",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": true
    },
    {
          "id": "prod-dot-key-blueberry-hydrate-barrier-repair-milk-face",
          "brandId": "brand-dot-key",
          "brandName": "Dot & Key",
          "name": "Blueberry Hydrate Barrier Repair Milk Face Toner",
          "category": "Toners & Mists",
          "subcategory": "Toners & Mists",
          "productType": "Toners & Mist",
          "subtitle": "Dermatological Hydrating Complex Clinical Dot & Key Formula",
          "price": 12,
          "originalPrice": null,
          "discount": "",
          "rating": 3.9,
          "reviewsCount": 1820,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Fine Lines & Firmness"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "NEW",
          "image": "assets/images/products/brands/dot-key/blueberry-hydrate-barrier-repair-milk-face.jpg",
          "gallery": [
                "assets/images/products/brands/dot-key/blueberry-hydrate-barrier-repair-milk-face.jpg"
          ],
          "description": "Authentic Dot & Key Blueberry Hydrate Barrier Repair Milk Face Toner crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Dot & Key packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Toners & Mists",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": true
    },
    {
          "id": "prod-dot-key-watermelon-cool-ctm-regime",
          "brandId": "brand-dot-key",
          "brandName": "Dot & Key",
          "name": "Watermelon Cool CTM Regime",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Dermatological Hydrating Complex Clinical Dot & Key Formula",
          "price": 28,
          "originalPrice": 36,
          "discount": "22% OFF",
          "rating": 4.7,
          "reviewsCount": 620,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/dot-key/watermelon-cool-ctm-regime.jpg",
          "gallery": [
                "assets/images/products/brands/dot-key/watermelon-cool-ctm-regime.jpg"
          ],
          "description": "Authentic Dot & Key Watermelon Cool CTM Regime crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Dot & Key packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-dot-key-strawberry-sunscreen-face-mist-in-vivo-tes",
          "brandId": "brand-dot-key",
          "brandName": "Dot & Key",
          "name": "Strawberry Sunscreen Face Mist In-Vivo Tested SPF 50+ PA+++",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Broad-Spectrum UV Filters Clinical Dot & Key Formula",
          "price": 18,
          "originalPrice": 21,
          "discount": "14% OFF",
          "rating": 4.2,
          "reviewsCount": 1190,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Broad-Spectrum UV Filters"
          ],
          "badge": "",
          "image": "assets/images/products/brands/dot-key/strawberry-sunscreen-face-mist-in-vivo-tes.jpg",
          "gallery": [
                "assets/images/products/brands/dot-key/strawberry-sunscreen-face-mist-in-vivo-tes.jpg"
          ],
          "description": "Authentic Dot & Key Strawberry Sunscreen Face Mist In-Vivo Tested SPF 50+ PA+++ crafted with Broad-Spectrum UV Filters to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Broad-Spectrum UV Filters for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Dot & Key packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Broad-Spectrum UV Filters",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-dot-key-watermelon-gel-moisturizer-with-hyaluronic",
          "brandId": "brand-dot-key",
          "brandName": "Dot & Key",
          "name": "Watermelon Gel Moisturizer With Hyaluronic",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Hyaluronic Acid Clinical Dot & Key Formula",
          "price": 15,
          "originalPrice": null,
          "discount": "",
          "rating": 4.6,
          "reviewsCount": 215,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Hyaluronic Acid"
          ],
          "badge": "",
          "image": "assets/images/products/brands/dot-key/watermelon-gel-moisturizer-with-hyaluronic.jpg",
          "gallery": [
                "assets/images/products/brands/dot-key/watermelon-gel-moisturizer-with-hyaluronic.jpg"
          ],
          "description": "Authentic Dot & Key Watermelon Gel Moisturizer With Hyaluronic crafted with Hyaluronic Acid to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Hyaluronic Acid for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Dot & Key packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Hyaluronic Acid",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": false,
          "stock": 0,
          "availabilityStatus": "Out of Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-mamaearth-multani-mitti-oil-balance-face-pack-multa",
          "brandId": "brand-mamaearth",
          "brandName": "Mamaearth",
          "name": "Multani Mitti Oil Balance Face Pack Multani Mitti & Bulgarian Rose",
          "category": "Face Masks",
          "subcategory": "Face Masks",
          "productType": "Face Mask",
          "subtitle": "Damask Rose Distillate Clinical Mamaearth Formula",
          "price": 12,
          "originalPrice": 21,
          "discount": "43% OFF",
          "rating": 4.9,
          "reviewsCount": 310,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Redness & Sensitivity"
          ],
          "actives": [
                "Damask Rose Distillate"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/mamaearth/multani-mitti-oil-balance-face-pack-multan.jpg",
          "gallery": [
                "assets/images/products/brands/mamaearth/multani-mitti-oil-balance-face-pack-multan.jpg"
          ],
          "description": "Authentic Mamaearth Multani Mitti Oil Balance Face Pack Multani Mitti & Bulgarian Rose crafted with Damask Rose Distillate to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Damask Rose Distillate for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic Mamaearth packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Damask Rose Distillate",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Masks",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-mamaearth-rice-water-hydrating-body-lotion-for-dewy",
          "brandId": "brand-mamaearth",
          "brandName": "Mamaearth",
          "name": "Rice Water Hydrating Body Lotion For Dewy Glass Skin",
          "category": "Bodycare",
          "subcategory": "Bodycare",
          "productType": "Bodycare",
          "subtitle": "Dermatological Hydrating Complex Clinical Mamaearth Formula",
          "price": 10,
          "originalPrice": 17,
          "discount": "41% OFF",
          "rating": 4.7,
          "reviewsCount": 890,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/mamaearth/rice-water-hydrating-body-lotion-for-dewy-.jpg",
          "gallery": [
                "assets/images/products/brands/mamaearth/rice-water-hydrating-body-lotion-for-dewy-.jpg"
          ],
          "description": "Authentic Mamaearth Rice Water Hydrating Body Lotion For Dewy Glass Skin crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Mamaearth packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Bodycare",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-mamaearth-rice-face-wash",
          "brandId": "brand-mamaearth",
          "brandName": "Mamaearth",
          "name": "Rice Face Wash",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Dermatological Hydrating Complex Clinical Mamaearth Formula",
          "price": 9,
          "originalPrice": 14,
          "discount": "36% OFF",
          "rating": 4.5,
          "reviewsCount": 530,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/mamaearth/rice-face-wash.jpg",
          "gallery": [
                "assets/images/products/brands/mamaearth/rice-face-wash.jpg"
          ],
          "description": "Authentic Mamaearth Rice Face Wash crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Mamaearth packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-mamaearth-vitamin-c-daily-glow-sunscreen-with-vitam",
          "brandId": "brand-mamaearth",
          "brandName": "Mamaearth",
          "name": "Vitamin C Daily Glow Sunscreen with Vitamin C & Turmeric for Tan",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Vitamin C + Saffron & Ayurvedic Botanicals Clinical Mamaearth Formula",
          "price": 9,
          "originalPrice": 13,
          "discount": "31% OFF",
          "rating": 4.8,
          "reviewsCount": 410,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Vitamin C",
                "Saffron & Ayurvedic Botanicals"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/mamaearth/vitamin-c-daily-glow-sunscreen-with-vitami.jpg",
          "gallery": [
                "assets/images/products/brands/mamaearth/vitamin-c-daily-glow-sunscreen-with-vitami.jpg"
          ],
          "description": "Authentic Mamaearth Vitamin C Daily Glow Sunscreen with Vitamin C & Turmeric for Tan crafted with Vitamin C, Saffron & Ayurvedic Botanicals to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Vitamin C for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Mamaearth packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Vitamin C",
                "Saffron & Ayurvedic Botanicals",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-mamaearth-aloe-vera-gel",
          "brandId": "brand-mamaearth",
          "brandName": "Mamaearth",
          "name": "Aloe Vera Gel",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical Mamaearth Formula",
          "price": 9,
          "originalPrice": 12,
          "discount": "25% OFF",
          "rating": 4.3,
          "reviewsCount": 2140,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Sensitive",
                "Dry",
                "Normal",
                "Combination"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/mamaearth/aloe-vera-gel.jpg",
          "gallery": [
                "assets/images/products/brands/mamaearth/aloe-vera-gel.jpg"
          ],
          "description": "Authentic Mamaearth Aloe Vera Gel crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Sensitive, Dry, Normal complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Sensitive, Dry, Normal skin types",
                "Dermatologist-tested authentic Mamaearth packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-mamaearth-bye-bye-dark-circles",
          "brandId": "brand-mamaearth",
          "brandName": "Mamaearth",
          "name": "Bye Bye Dark Circles",
          "category": "Eye Care",
          "subcategory": "Eye Care",
          "productType": "Eye Care",
          "subtitle": "Dermatological Hydrating Complex Clinical Mamaearth Formula",
          "price": 10,
          "originalPrice": 13,
          "discount": "23% OFF",
          "rating": 4.6,
          "reviewsCount": 1480,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Fine Lines & Firmness"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/mamaearth/bye-bye-dark-circles.jpg",
          "gallery": [
                "assets/images/products/brands/mamaearth/bye-bye-dark-circles.jpg"
          ],
          "description": "Authentic Mamaearth Bye Bye Dark Circles crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Mamaearth packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Eye Care",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-mamaearth-beetroot-tinted-100-natural-lip-balm-pink",
          "brandId": "brand-mamaearth",
          "brandName": "Mamaearth",
          "name": "Beetroot Tinted 100% Natural Lip Balm - Pink",
          "category": "Lip Care",
          "subcategory": "Lip Care",
          "productType": "Lip Care",
          "subtitle": "Dermatological Hydrating Complex Clinical Mamaearth Formula",
          "price": 10,
          "originalPrice": 12,
          "discount": "17% OFF",
          "rating": 3.8,
          "reviewsCount": 960,
          "sizes": [
                "10g"
          ],
          "selectedSize": "10g",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/mamaearth/beetroot-tinted-100-natural-lip-balm-pink.jpg",
          "gallery": [
                "assets/images/products/brands/mamaearth/beetroot-tinted-100-natural-lip-balm-pink.jpg"
          ],
          "description": "Authentic Mamaearth Beetroot Tinted 100% Natural Lip Balm - Pink crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Mamaearth packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Lip Care",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-mamaearth-cocoa-rich-moisturizing-body-lotion-for-d",
          "brandId": "brand-mamaearth",
          "brandName": "Mamaearth",
          "name": "Cocoa Rich Moisturizing Body Lotion For Deep 48H Moisturization",
          "category": "Bodycare",
          "subcategory": "Bodycare",
          "productType": "Bodycare",
          "subtitle": "Dermatological Hydrating Complex Clinical Mamaearth Formula",
          "price": 11,
          "originalPrice": 13,
          "discount": "15% OFF",
          "rating": 4.4,
          "reviewsCount": 1820,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/mamaearth/cocoa-rich-moisturizing-body-lotion-for-de.jpg",
          "gallery": [
                "assets/images/products/brands/mamaearth/cocoa-rich-moisturizing-body-lotion-for-de.jpg"
          ],
          "description": "Authentic Mamaearth Cocoa Rich Moisturizing Body Lotion For Deep 48H Moisturization crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic Mamaearth packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Bodycare",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-mamaearth-glow-serum-blush-rosy-flush",
          "brandId": "brand-mamaearth",
          "brandName": "Mamaearth",
          "name": "Glow Serum Blush - Rosy Flush",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Dermatological Hydrating Complex Clinical Mamaearth Formula",
          "price": 12,
          "originalPrice": null,
          "discount": "",
          "rating": 4.9,
          "reviewsCount": 620,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/mamaearth/glow-serum-blush-rosy-flush.jpg",
          "gallery": [
                "assets/images/products/brands/mamaearth/glow-serum-blush-rosy-flush.jpg"
          ],
          "description": "Authentic Mamaearth Glow Serum Blush - Rosy Flush crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Mamaearth packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": true
    },
    {
          "id": "prod-mamaearth-onion-shampoo-for-hair-growth-hair-fall",
          "brandId": "brand-mamaearth",
          "brandName": "Mamaearth",
          "name": "Onion Shampoo For Hair Growth & Hair Fall",
          "category": "Haircare",
          "subcategory": "Haircare",
          "productType": "Haircare",
          "subtitle": "Dermatological Hydrating Complex Clinical Mamaearth Formula",
          "price": 17,
          "originalPrice": null,
          "discount": "",
          "rating": 3.9,
          "reviewsCount": 1190,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "NEW",
          "image": "assets/images/products/brands/mamaearth/onion-shampoo-for-hair-growth-hair-fall.jpg",
          "gallery": [
                "assets/images/products/brands/mamaearth/onion-shampoo-for-hair-growth-hair-fall.jpg"
          ],
          "description": "Authentic Mamaearth Onion Shampoo For Hair Growth & Hair Fall crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Mamaearth packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Haircare",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": true
    },
    {
          "id": "prod-mamaearth-rice-dewy-bright-face-wash-with-rice-wate",
          "brandId": "brand-mamaearth",
          "brandName": "Mamaearth",
          "name": "Rice Dewy Bright Face Wash with Rice Water & Niacinamide",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Niacinamide Clinical Mamaearth Formula",
          "price": 11,
          "originalPrice": 14,
          "discount": "21% OFF",
          "rating": 4.7,
          "reviewsCount": 215,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Niacinamide"
          ],
          "badge": "",
          "image": "assets/images/products/brands/mamaearth/rice-dewy-bright-face-wash-with-rice-water.jpg",
          "gallery": [
                "assets/images/products/brands/mamaearth/rice-dewy-bright-face-wash-with-rice-water.jpg"
          ],
          "description": "Authentic Mamaearth Rice Dewy Bright Face Wash with Rice Water & Niacinamide crafted with Niacinamide to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Niacinamide for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Mamaearth packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Niacinamide",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-mamaearth-ubtan-detan-face-pack-with-turmeric-saffr",
          "brandId": "brand-mamaearth",
          "brandName": "Mamaearth",
          "name": "Ubtan Detan Face Pack With Turmeric & Saffron 200 G",
          "category": "Face Masks",
          "subcategory": "Face Masks",
          "productType": "Face Mask",
          "subtitle": "Saffron & Ayurvedic Botanicals Clinical Mamaearth Formula",
          "price": 11,
          "originalPrice": 13,
          "discount": "15% OFF",
          "rating": 4.2,
          "reviewsCount": 740,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Saffron & Ayurvedic Botanicals"
          ],
          "badge": "",
          "image": "assets/images/products/brands/mamaearth/ubtan-detan-face-pack-with-turmeric-saffro.jpg",
          "gallery": [
                "assets/images/products/brands/mamaearth/ubtan-detan-face-pack-with-turmeric-saffro.jpg"
          ],
          "description": "Authentic Mamaearth Ubtan Detan Face Pack With Turmeric & Saffron 200 G crafted with Saffron & Ayurvedic Botanicals to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Saffron & Ayurvedic Botanicals for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Mamaearth packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Saffron & Ayurvedic Botanicals",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Masks",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-mamaearth-ubtan-moisturizing-body-lotion-for-glowin",
          "brandId": "brand-mamaearth",
          "brandName": "Mamaearth",
          "name": "Ubtan Moisturizing Body Lotion For Glowing Skin",
          "category": "Bodycare",
          "subcategory": "Bodycare",
          "productType": "Bodycare",
          "subtitle": "Saffron & Ayurvedic Botanicals Clinical Mamaearth Formula",
          "price": 10,
          "originalPrice": null,
          "discount": "",
          "rating": 4.6,
          "reviewsCount": 2680,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Saffron & Ayurvedic Botanicals"
          ],
          "badge": "",
          "image": "assets/images/products/brands/mamaearth/ubtan-moisturizing-body-lotion-for-glowing.jpg",
          "gallery": [
                "assets/images/products/brands/mamaearth/ubtan-moisturizing-body-lotion-for-glowing.jpg"
          ],
          "description": "Authentic Mamaearth Ubtan Moisturizing Body Lotion For Glowing Skin crafted with Saffron & Ayurvedic Botanicals to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Saffron & Ayurvedic Botanicals for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Mamaearth packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Saffron & Ayurvedic Botanicals",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Bodycare",
          "inStock": false,
          "stock": 0,
          "availabilityStatus": "Out of Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-bioderma-pigmentbio-foaming-cream-brightening-exfol",
          "brandId": "brand-bioderma",
          "brandName": "Bioderma",
          "name": "Pigmentbio Foaming Cream Brightening Exfoliating Cleanser",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Dermatological Hydrating Complex Clinical Bioderma Formula",
          "price": 24,
          "originalPrice": 41,
          "discount": "41% OFF",
          "rating": 4.9,
          "reviewsCount": 2680,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/bioderma/pigmentbio-foaming-cream-brightening-exfol.jpg",
          "gallery": [
                "assets/images/products/brands/bioderma/pigmentbio-foaming-cream-brightening-exfol.jpg"
          ],
          "description": "Authentic Bioderma Pigmentbio Foaming Cream Brightening Exfoliating Cleanser crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic Bioderma packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-bioderma-sebium-gel-moussant-acne-defence-cleanser-",
          "brandId": "brand-bioderma",
          "brandName": "Bioderma",
          "name": "Sebium Gel Moussant Acne Defence Cleanser For Oily Acne Prone Skin",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Dermatological Hydrating Complex Clinical Bioderma Formula",
          "price": 20,
          "originalPrice": 33,
          "discount": "39% OFF",
          "rating": 4.7,
          "reviewsCount": 310,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Acne & Breakouts"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/bioderma/sebium-gel-moussant-acne-defence-cleanser-.jpg",
          "gallery": [
                "assets/images/products/brands/bioderma/sebium-gel-moussant-acne-defence-cleanser-.jpg"
          ],
          "description": "Authentic Bioderma Sebium Gel Moussant Acne Defence Cleanser For Oily Acne Prone Skin crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic Bioderma packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-bioderma-atoderm-intensive-gel-creme-moisturizer-li",
          "brandId": "brand-bioderma",
          "brandName": "Bioderma",
          "name": "Atoderm Intensive Gel Creme Moisturizer - Lightweight & Non Greasy -",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical Bioderma Formula",
          "price": 34,
          "originalPrice": 52,
          "discount": "35% OFF",
          "rating": 4.5,
          "reviewsCount": 890,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/bioderma/atoderm-intensive-gel-creme-moisturizer-li.jpg",
          "gallery": [
                "assets/images/products/brands/bioderma/atoderm-intensive-gel-creme-moisturizer-li.jpg"
          ],
          "description": "Authentic Bioderma Atoderm Intensive Gel Creme Moisturizer - Lightweight & Non Greasy - crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic Bioderma packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-bioderma-atoderm-huile-de-douche-cleansing-oil-with",
          "brandId": "brand-bioderma",
          "brandName": "Bioderma",
          "name": "Atoderm Huile De Douche Cleansing Oil - With Niacinamide",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Niacinamide Clinical Bioderma Formula",
          "price": 36,
          "originalPrice": 51,
          "discount": "29% OFF",
          "rating": 4.8,
          "reviewsCount": 530,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Niacinamide"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/bioderma/atoderm-huile-de-douche-cleansing-oil-with.jpg",
          "gallery": [
                "assets/images/products/brands/bioderma/atoderm-huile-de-douche-cleansing-oil-with.jpg"
          ],
          "description": "Authentic Bioderma Atoderm Huile De Douche Cleansing Oil - With Niacinamide crafted with Niacinamide to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Niacinamide for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic Bioderma packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Niacinamide",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-bioderma-anti-itching-balm-atoderm-intensive-baume",
          "brandId": "brand-bioderma",
          "brandName": "Bioderma",
          "name": "Anti Itching Balm Atoderm Intensive Baume",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical Bioderma Formula",
          "price": 48,
          "originalPrice": 63,
          "discount": "24% OFF",
          "rating": 4.3,
          "reviewsCount": 410,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Sensitive",
                "Dry",
                "Normal",
                "Combination"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/bioderma/anti-itching-balm-atoderm-intensive-baume.jpg",
          "gallery": [
                "assets/images/products/brands/bioderma/anti-itching-balm-atoderm-intensive-baume.jpg"
          ],
          "description": "Authentic Bioderma Anti Itching Balm Atoderm Intensive Baume crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Sensitive, Dry, Normal complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Sensitive, Dry, Normal skin types",
                "Dermatologist-tested authentic Bioderma packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-bioderma-sebium-actif-cleanser-with-salicylic-glyco",
          "brandId": "brand-bioderma",
          "brandName": "Bioderma",
          "name": "Sebium Actif Cleanser with Salicylic & Glycolic Acid for Acne Prone,",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Salicylic Acid + Glycolic Acid Clinical Bioderma Formula",
          "price": 36,
          "originalPrice": 45,
          "discount": "20% OFF",
          "rating": 4.6,
          "reviewsCount": 2140,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Acne & Breakouts"
          ],
          "actives": [
                "Salicylic Acid",
                "Glycolic Acid"
          ],
          "badge": "",
          "image": "assets/images/products/brands/bioderma/sebium-actif-cleanser-with-salicylic-glyco.jpg",
          "gallery": [
                "assets/images/products/brands/bioderma/sebium-actif-cleanser-with-salicylic-glyco.jpg"
          ],
          "description": "Authentic Bioderma Sebium Actif Cleanser with Salicylic & Glycolic Acid for Acne Prone, crafted with Salicylic Acid, Glycolic Acid to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Salicylic Acid for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic Bioderma packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Salicylic Acid",
                "Glycolic Acid",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-bioderma-sebium-hydra-moisturizer-for-oily-acne-pro",
          "brandId": "brand-bioderma",
          "brandName": "Bioderma",
          "name": "Sebium Hydra Moisturizer for Oily, Acne-Prone Skin with Ceramides for",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Essential Ceramides Clinical Bioderma Formula",
          "price": 24,
          "originalPrice": 28,
          "discount": "14% OFF",
          "rating": 3.8,
          "reviewsCount": 1480,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Acne & Breakouts",
                "Dryness & Dehydration"
          ],
          "actives": [
                "Essential Ceramides"
          ],
          "badge": "",
          "image": "assets/images/products/brands/bioderma/sebium-hydra-moisturizer-for-oily-acne-pro.jpg",
          "gallery": [
                "assets/images/products/brands/bioderma/sebium-hydra-moisturizer-for-oily-acne-pro.jpg"
          ],
          "description": "Authentic Bioderma Sebium Hydra Moisturizer for Oily, Acne-Prone Skin with Ceramides for crafted with Essential Ceramides to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Essential Ceramides for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic Bioderma packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Essential Ceramides",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-bioderma-photoderm-cr-me-spf-50-pa-hydrating-sunscr",
          "brandId": "brand-bioderma",
          "brandName": "Bioderma",
          "name": "Photoderm Crème SPF 50+ PA++++ Hydrating Sunscreen for Normal to Dry",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Broad-Spectrum UV Filters Clinical Bioderma Formula",
          "price": 24,
          "originalPrice": 27,
          "discount": "11% OFF",
          "rating": 4.4,
          "reviewsCount": 960,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Broad-Spectrum UV Filters"
          ],
          "badge": "",
          "image": "assets/images/products/brands/bioderma/photoderm-cr-me-spf-50-pa-hydrating-sunscr.jpg",
          "gallery": [
                "assets/images/products/brands/bioderma/photoderm-cr-me-spf-50-pa-hydrating-sunscr.jpg"
          ],
          "description": "Authentic Bioderma Photoderm Crème SPF 50+ PA++++ Hydrating Sunscreen for Normal to Dry crafted with Broad-Spectrum UV Filters to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Broad-Spectrum UV Filters for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Bioderma packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Broad-Spectrum UV Filters",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-bioderma-sensibio-defensive-rich-soothing-12hr-mois",
          "brandId": "brand-bioderma",
          "brandName": "Bioderma",
          "name": "Sensibio Defensive Rich Soothing 12hr Moisturizer With Vitamin E -",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical Bioderma Formula",
          "price": 18,
          "originalPrice": null,
          "discount": "",
          "rating": 4.9,
          "reviewsCount": 1820,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Sensitive",
                "Dry",
                "Normal",
                "Combination"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Redness & Sensitivity"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/bioderma/sensibio-defensive-rich-soothing-12hr-mois.jpg",
          "gallery": [
                "assets/images/products/brands/bioderma/sensibio-defensive-rich-soothing-12hr-mois.jpg"
          ],
          "description": "Authentic Bioderma Sensibio Defensive Rich Soothing 12hr Moisturizer With Vitamin E - crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Sensitive, Dry, Normal complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Sensitive, Dry, Normal skin types",
                "Dermatologist-tested authentic Bioderma packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": true
    },
    {
          "id": "prod-bioderma-sebium-kerato-anti-blemish-gel-cream",
          "brandId": "brand-bioderma",
          "brandName": "Bioderma",
          "name": "Sebium Kerato + Anti-Blemish Gel Cream",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical Bioderma Formula",
          "price": 34,
          "originalPrice": null,
          "discount": "",
          "rating": 3.9,
          "reviewsCount": 620,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Acne & Breakouts",
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "NEW",
          "image": "assets/images/products/brands/bioderma/sebium-kerato-anti-blemish-gel-cream.jpg",
          "gallery": [
                "assets/images/products/brands/bioderma/sebium-kerato-anti-blemish-gel-cream.jpg"
          ],
          "description": "Authentic Bioderma Sebium Kerato + Anti-Blemish Gel Cream crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic Bioderma packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": true
    },
    {
          "id": "prod-bioderma-photoderm-aquafluide-claire-spf-50-pa-tint",
          "brandId": "brand-bioderma",
          "brandName": "Bioderma",
          "name": "Photoderm Aquafluide Claire SPF 50+ PA++++ Tinted Sunscreen, All Skin",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Broad-Spectrum UV Filters Clinical Bioderma Formula",
          "price": 40,
          "originalPrice": 51,
          "discount": "22% OFF",
          "rating": 4.7,
          "reviewsCount": 1190,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Broad-Spectrum UV Filters"
          ],
          "badge": "",
          "image": "assets/images/products/brands/bioderma/photoderm-aquafluide-claire-spf-50-pa-tint.jpg",
          "gallery": [
                "assets/images/products/brands/bioderma/photoderm-aquafluide-claire-spf-50-pa-tint.jpg"
          ],
          "description": "Authentic Bioderma Photoderm Aquafluide Claire SPF 50+ PA++++ Tinted Sunscreen, All Skin crafted with Broad-Spectrum UV Filters to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Broad-Spectrum UV Filters for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Bioderma packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Broad-Spectrum UV Filters",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-bioderma-photoderm-xdefense-ultra-fluid-spf-50-tint",
          "brandId": "brand-bioderma",
          "brandName": "Bioderma",
          "name": "Photoderm XDefense Ultra-Fluid SPF 50+ Tinted Sunscreen PA ++++",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Broad-Spectrum UV Filters Clinical Bioderma Formula",
          "price": 48,
          "originalPrice": 56,
          "discount": "14% OFF",
          "rating": 4.2,
          "reviewsCount": 215,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Broad-Spectrum UV Filters"
          ],
          "badge": "",
          "image": "assets/images/products/brands/bioderma/photoderm-xdefense-ultra-fluid-spf-50-tint.jpg",
          "gallery": [
                "assets/images/products/brands/bioderma/photoderm-xdefense-ultra-fluid-spf-50-tint.jpg"
          ],
          "description": "Authentic Bioderma Photoderm XDefense Ultra-Fluid SPF 50+ Tinted Sunscreen PA ++++ crafted with Broad-Spectrum UV Filters to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Broad-Spectrum UV Filters for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Bioderma packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Broad-Spectrum UV Filters",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": false,
          "stock": 0,
          "availabilityStatus": "Out of Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-la-roche-posay-anthelios-sunscreen-uvmune-anti-dark",
          "brandId": "brand-la-roche-posay",
          "brandName": "La Roche-Posay",
          "name": "Anthelios Sunscreen UVMune Anti-Dark Spot Fluid SPF50",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Broad-Spectrum UV Filters Clinical La Roche-Posay Formula",
          "price": 33,
          "originalPrice": 57,
          "discount": "42% OFF",
          "rating": 4.9,
          "reviewsCount": 1480,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Broad-Spectrum UV Filters"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/la-roche-posay/anthelios-sunscreen-uvmune-anti-dark-spot-.jpg",
          "gallery": [
                "assets/images/products/brands/la-roche-posay/anthelios-sunscreen-uvmune-anti-dark-spot-.jpg"
          ],
          "description": "Authentic La Roche-Posay Anthelios Sunscreen UVMune Anti-Dark Spot Fluid SPF50 crafted with Broad-Spectrum UV Filters to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Broad-Spectrum UV Filters for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic La Roche-Posay packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Broad-Spectrum UV Filters",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-la-roche-posay-cicaplast-baume-b5-repair-moisturize",
          "brandId": "brand-la-roche-posay",
          "brandName": "La Roche-Posay",
          "name": "Cicaplast Baume B5+ Repair Moisturizer Balm",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Centella Asiatica + Panthenol (Pro-Vitamin B5) Clinical La Roche-Posay Formula",
          "price": 28,
          "originalPrice": 47,
          "discount": "40% OFF",
          "rating": 4.7,
          "reviewsCount": 960,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Sensitive",
                "Dry",
                "Normal",
                "Combination"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Fine Lines & Firmness",
                "Redness & Sensitivity"
          ],
          "actives": [
                "Centella Asiatica",
                "Panthenol (Pro-Vitamin B5)"
          ],
          "badge": "",
          "image": "assets/images/products/brands/la-roche-posay/cicaplast-baume-b5-repair-moisturizer-balm.jpg",
          "gallery": [
                "assets/images/products/brands/la-roche-posay/cicaplast-baume-b5-repair-moisturizer-balm.jpg"
          ],
          "description": "Authentic La Roche-Posay Cicaplast Baume B5+ Repair Moisturizer Balm crafted with Centella Asiatica, Panthenol (Pro-Vitamin B5) to support balanced, healthy skin across Sensitive, Dry, Normal complexions.",
          "benefits": [
                "Formulated with Centella Asiatica for targeted daily care",
                "Suitable for Sensitive, Dry, Normal skin types",
                "Dermatologist-tested authentic La Roche-Posay packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Centella Asiatica",
                "Panthenol (Pro-Vitamin B5)",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-la-roche-posay-effaclar-purifying-anti-acne-gel-fac",
          "brandId": "brand-la-roche-posay",
          "brandName": "La Roche-Posay",
          "name": "Effaclar Purifying Anti-Acne Gel Face Wash",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Dermatological Hydrating Complex Clinical La Roche-Posay Formula",
          "price": 12,
          "originalPrice": 18,
          "discount": "33% OFF",
          "rating": 4.5,
          "reviewsCount": 1820,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Acne & Breakouts"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/la-roche-posay/effaclar-purifying-anti-acne-gel-face-wash.jpg",
          "gallery": [
                "assets/images/products/brands/la-roche-posay/effaclar-purifying-anti-acne-gel-face-wash.jpg"
          ],
          "description": "Authentic La Roche-Posay Effaclar Purifying Anti-Acne Gel Face Wash crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic La Roche-Posay packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-la-roche-posay-mela-b3-anti-dark-spot-serum",
          "brandId": "brand-la-roche-posay",
          "brandName": "La Roche-Posay",
          "name": "Mela B3 Anti-Dark Spot Serum",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Dermatological Hydrating Complex Clinical La Roche-Posay Formula",
          "price": 48,
          "originalPrice": 69,
          "discount": "30% OFF",
          "rating": 4.8,
          "reviewsCount": 620,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/la-roche-posay/mela-b3-anti-dark-spot-serum.jpg",
          "gallery": [
                "assets/images/products/brands/la-roche-posay/mela-b3-anti-dark-spot-serum.jpg"
          ],
          "description": "Authentic La Roche-Posay Mela B3 Anti-Dark Spot Serum crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic La Roche-Posay packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-la-roche-posay-mela-b3-anti-dark-spots-face-wash",
          "brandId": "brand-la-roche-posay",
          "brandName": "La Roche-Posay",
          "name": "Mela B3 Anti-Dark Spots Face Wash",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Dermatological Hydrating Complex Clinical La Roche-Posay Formula",
          "price": 32,
          "originalPrice": 42,
          "discount": "24% OFF",
          "rating": 4.3,
          "reviewsCount": 1190,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/la-roche-posay/mela-b3-anti-dark-spots-face-wash.jpg",
          "gallery": [
                "assets/images/products/brands/la-roche-posay/mela-b3-anti-dark-spots-face-wash.jpg"
          ],
          "description": "Authentic La Roche-Posay Mela B3 Anti-Dark Spots Face Wash crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic La Roche-Posay packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-la-roche-posay-anthelios-invisible-fluid-sunscreen-",
          "brandId": "brand-la-roche-posay",
          "brandName": "La Roche-Posay",
          "name": "Anthelios Invisible Fluid Sunscreen UVMune 400 SPF50",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Broad-Spectrum UV Filters Clinical La Roche-Posay Formula",
          "price": 31,
          "originalPrice": 39,
          "discount": "21% OFF",
          "rating": 4.6,
          "reviewsCount": 215,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Broad-Spectrum UV Filters"
          ],
          "badge": "",
          "image": "assets/images/products/brands/la-roche-posay/anthelios-invisible-fluid-sunscreen-uvmune.jpg",
          "gallery": [
                "assets/images/products/brands/la-roche-posay/anthelios-invisible-fluid-sunscreen-uvmune.jpg"
          ],
          "description": "Authentic La Roche-Posay Anthelios Invisible Fluid Sunscreen UVMune 400 SPF50 crafted with Broad-Spectrum UV Filters to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Broad-Spectrum UV Filters for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic La Roche-Posay packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Broad-Spectrum UV Filters",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-la-roche-posay-mela-b3-serum-for-anti-dark-spot-pig",
          "brandId": "brand-la-roche-posay",
          "brandName": "La Roche-Posay",
          "name": "Mela B3 Serum For Anti-Dark Spot & Pigmented Skin With Melasyl +",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Dermatological Hydrating Complex Clinical La Roche-Posay Formula",
          "price": 28,
          "originalPrice": 33,
          "discount": "15% OFF",
          "rating": 3.8,
          "reviewsCount": 740,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/la-roche-posay/mela-b3-serum-for-anti-dark-spot-pigmented.jpg",
          "gallery": [
                "assets/images/products/brands/la-roche-posay/mela-b3-serum-for-anti-dark-spot-pigmented.jpg"
          ],
          "description": "Authentic La Roche-Posay Mela B3 Serum For Anti-Dark Spot & Pigmented Skin With Melasyl + crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic La Roche-Posay packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-la-roche-posay-mela-b3-anti-dark-spots-moisturiser-",
          "brandId": "brand-la-roche-posay",
          "brandName": "La Roche-Posay",
          "name": "Mela B3 Anti-Dark Spots Moisturiser SPF30 Sunscreen",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical La Roche-Posay Formula",
          "price": 43,
          "originalPrice": 49,
          "discount": "12% OFF",
          "rating": 4.4,
          "reviewsCount": 2680,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/la-roche-posay/mela-b3-anti-dark-spots-moisturiser-spf30-.jpg",
          "gallery": [
                "assets/images/products/brands/la-roche-posay/mela-b3-anti-dark-spots-moisturiser-spf30-.jpg"
          ],
          "description": "Authentic La Roche-Posay Mela B3 Anti-Dark Spots Moisturiser SPF30 Sunscreen crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic La Roche-Posay packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-la-roche-posay-toleriane-dermallergo-cream",
          "brandId": "brand-la-roche-posay",
          "brandName": "La Roche-Posay",
          "name": "Toleriane Dermallergo Cream",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical La Roche-Posay Formula",
          "price": 48,
          "originalPrice": null,
          "discount": "",
          "rating": 4.9,
          "reviewsCount": 310,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Sensitive",
                "Dry",
                "Normal",
                "Combination"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/la-roche-posay/toleriane-dermallergo-cream.jpg",
          "gallery": [
                "assets/images/products/brands/la-roche-posay/toleriane-dermallergo-cream.jpg"
          ],
          "description": "Authentic La Roche-Posay Toleriane Dermallergo Cream crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Sensitive, Dry, Normal complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Sensitive, Dry, Normal skin types",
                "Dermatologist-tested authentic La Roche-Posay packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": true
    },
    {
          "id": "prod-la-roche-posay-effaclar-mat-moisturizer",
          "brandId": "brand-la-roche-posay",
          "brandName": "La Roche-Posay",
          "name": "Effaclar MAT Moisturizer",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical La Roche-Posay Formula",
          "price": 48,
          "originalPrice": null,
          "discount": "",
          "rating": 3.9,
          "reviewsCount": 890,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Acne & Breakouts",
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "NEW",
          "image": "assets/images/products/brands/la-roche-posay/effaclar-mat-moisturizer.jpg",
          "gallery": [
                "assets/images/products/brands/la-roche-posay/effaclar-mat-moisturizer.jpg"
          ],
          "description": "Authentic La Roche-Posay Effaclar MAT Moisturizer crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic La Roche-Posay packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": true
    },
    {
          "id": "prod-la-roche-posay-anthelios-uvair-tinted-serum-sunscre",
          "brandId": "brand-la-roche-posay",
          "brandName": "La Roche-Posay",
          "name": "Anthelios UVAIR Tinted Serum Sunscreen SPF50+ Deep",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Broad-Spectrum UV Filters Clinical La Roche-Posay Formula",
          "price": 48,
          "originalPrice": 62,
          "discount": "23% OFF",
          "rating": 4.7,
          "reviewsCount": 530,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Broad-Spectrum UV Filters"
          ],
          "badge": "",
          "image": "assets/images/products/brands/la-roche-posay/anthelios-uvair-tinted-serum-sunscreen-spf.jpg",
          "gallery": [
                "assets/images/products/brands/la-roche-posay/anthelios-uvair-tinted-serum-sunscreen-spf.jpg"
          ],
          "description": "Authentic La Roche-Posay Anthelios UVAIR Tinted Serum Sunscreen SPF50+ Deep crafted with Broad-Spectrum UV Filters to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Broad-Spectrum UV Filters for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic La Roche-Posay packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Broad-Spectrum UV Filters",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-la-roche-posay-effaclar-salicylic-acid-acne-treatme",
          "brandId": "brand-la-roche-posay",
          "brandName": "La Roche-Posay",
          "name": "Effaclar Salicylic Acid Acne Treatment Serum",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Salicylic Acid Clinical La Roche-Posay Formula",
          "price": 48,
          "originalPrice": 56,
          "discount": "14% OFF",
          "rating": 4.2,
          "reviewsCount": 410,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Acne & Breakouts"
          ],
          "actives": [
                "Salicylic Acid"
          ],
          "badge": "",
          "image": "assets/images/products/brands/la-roche-posay/effaclar-salicylic-acid-acne-treatment-ser.jpg",
          "gallery": [
                "assets/images/products/brands/la-roche-posay/effaclar-salicylic-acid-acne-treatment-ser.jpg"
          ],
          "description": "Authentic La Roche-Posay Effaclar Salicylic Acid Acne Treatment Serum crafted with Salicylic Acid to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Salicylic Acid for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic La Roche-Posay packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Salicylic Acid",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-la-roche-posay-toleriane-soothing-protective-skinca",
          "brandId": "brand-la-roche-posay",
          "brandName": "La Roche-Posay",
          "name": "Toleriane Soothing Protective Skincare cream",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical La Roche-Posay Formula",
          "price": 48,
          "originalPrice": null,
          "discount": "",
          "rating": 4.6,
          "reviewsCount": 2140,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Sensitive",
                "Dry",
                "Normal",
                "Combination"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Redness & Sensitivity"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/la-roche-posay/toleriane-soothing-protective-skincare-cre.jpg",
          "gallery": [
                "assets/images/products/brands/la-roche-posay/toleriane-soothing-protective-skincare-cre.jpg"
          ],
          "description": "Authentic La Roche-Posay Toleriane Soothing Protective Skincare cream crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Sensitive, Dry, Normal complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Sensitive, Dry, Normal skin types",
                "Dermatologist-tested authentic La Roche-Posay packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": false,
          "stock": 0,
          "availabilityStatus": "Out of Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-neutrogena-ultrasheer-sunblock-spf50-pa-face-sunscr",
          "brandId": "brand-neutrogena",
          "brandName": "Neutrogena",
          "name": "Ultrasheer Sunblock SPF50+ PA+++ Face Sunscreen",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Broad-Spectrum UV Filters Clinical Neutrogena Formula",
          "price": 19,
          "originalPrice": 33,
          "discount": "42% OFF",
          "rating": 4.9,
          "reviewsCount": 890,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Broad-Spectrum UV Filters"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/neutrogena/ultrasheer-sunblock-spf50-pa-face-sunscree.jpg",
          "gallery": [
                "assets/images/products/brands/neutrogena/ultrasheer-sunblock-spf50-pa-face-sunscree.jpg"
          ],
          "description": "Authentic Neutrogena Ultrasheer Sunblock SPF50+ PA+++ Face Sunscreen crafted with Broad-Spectrum UV Filters to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Broad-Spectrum UV Filters for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Neutrogena packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Broad-Spectrum UV Filters",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-neutrogena-visible-repair-regenerating-cream",
          "brandId": "brand-neutrogena",
          "brandName": "Neutrogena",
          "name": "Visible Repair Regenerating Cream",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical Neutrogena Formula",
          "price": 41,
          "originalPrice": 68,
          "discount": "40% OFF",
          "rating": 4.7,
          "reviewsCount": 530,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Fine Lines & Firmness"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/neutrogena/visible-repair-regenerating-cream.jpg",
          "gallery": [
                "assets/images/products/brands/neutrogena/visible-repair-regenerating-cream.jpg"
          ],
          "description": "Authentic Neutrogena Visible Repair Regenerating Cream crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic Neutrogena packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-neutrogena-neutrogena-ultrasheer-fluid-sunscreen",
          "brandId": "brand-neutrogena",
          "brandName": "Neutrogena",
          "name": "Neutrogena UltraSheer Fluid Sunscreen",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Broad-Spectrum UV Filters Clinical Neutrogena Formula",
          "price": 26,
          "originalPrice": 39,
          "discount": "33% OFF",
          "rating": 4.5,
          "reviewsCount": 410,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Broad-Spectrum UV Filters"
          ],
          "badge": "",
          "image": "assets/images/products/brands/neutrogena/neutrogena-ultrasheer-fluid-sunscreen.jpg",
          "gallery": [
                "assets/images/products/brands/neutrogena/neutrogena-ultrasheer-fluid-sunscreen.jpg"
          ],
          "description": "Authentic Neutrogena Neutrogena UltraSheer Fluid Sunscreen crafted with Broad-Spectrum UV Filters to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Broad-Spectrum UV Filters for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Neutrogena packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Broad-Spectrum UV Filters",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-neutrogena-deep-clean-facial-cleanser",
          "brandId": "brand-neutrogena",
          "brandName": "Neutrogena",
          "name": "Deep Clean Facial Cleanser",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Dermatological Hydrating Complex Clinical Neutrogena Formula",
          "price": 15,
          "originalPrice": 21,
          "discount": "29% OFF",
          "rating": 4.8,
          "reviewsCount": 2140,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/neutrogena/deep-clean-facial-cleanser.jpg",
          "gallery": [
                "assets/images/products/brands/neutrogena/deep-clean-facial-cleanser.jpg"
          ],
          "description": "Authentic Neutrogena Deep Clean Facial Cleanser crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Neutrogena packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-neutrogena-rainbath-refreshing-shower-bath-gel",
          "brandId": "brand-neutrogena",
          "brandName": "Neutrogena",
          "name": "Rainbath Refreshing Shower & Bath Gel",
          "category": "Bodycare",
          "subcategory": "Bodycare",
          "productType": "Bodycare",
          "subtitle": "Dermatological Hydrating Complex Clinical Neutrogena Formula",
          "price": 35,
          "originalPrice": 46,
          "discount": "24% OFF",
          "rating": 4.3,
          "reviewsCount": 1480,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/neutrogena/rainbath-refreshing-shower-bath-gel.jpg",
          "gallery": [
                "assets/images/products/brands/neutrogena/rainbath-refreshing-shower-bath-gel.jpg"
          ],
          "description": "Authentic Neutrogena Rainbath Refreshing Shower & Bath Gel crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Neutrogena packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Bodycare",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-neutrogena-norwegian-formula-daily-body-lotion",
          "brandId": "brand-neutrogena",
          "brandName": "Neutrogena",
          "name": "Norwegian Formula Daily Body Lotion",
          "category": "Bodycare",
          "subcategory": "Bodycare",
          "productType": "Bodycare",
          "subtitle": "Dermatological Hydrating Complex Clinical Neutrogena Formula",
          "price": 25,
          "originalPrice": 31,
          "discount": "19% OFF",
          "rating": 4.6,
          "reviewsCount": 960,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/neutrogena/norwegian-formula-daily-body-lotion.jpg",
          "gallery": [
                "assets/images/products/brands/neutrogena/norwegian-formula-daily-body-lotion.jpg"
          ],
          "description": "Authentic Neutrogena Norwegian Formula Daily Body Lotion crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Neutrogena packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Bodycare",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-neutrogena-ultra-sheer-dry-touch-sunscreen-spf50",
          "brandId": "brand-neutrogena",
          "brandName": "Neutrogena",
          "name": "Ultra Sheer Dry Touch Sunscreen - SPF50",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Broad-Spectrum UV Filters Clinical Neutrogena Formula",
          "price": 10,
          "originalPrice": 12,
          "discount": "17% OFF",
          "rating": 3.8,
          "reviewsCount": 1820,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Broad-Spectrum UV Filters"
          ],
          "badge": "",
          "image": "assets/images/products/brands/neutrogena/ultra-sheer-dry-touch-sunscreen-spf50.jpg",
          "gallery": [
                "assets/images/products/brands/neutrogena/ultra-sheer-dry-touch-sunscreen-spf50.jpg"
          ],
          "description": "Authentic Neutrogena Ultra Sheer Dry Touch Sunscreen - SPF50 crafted with Broad-Spectrum UV Filters to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Broad-Spectrum UV Filters for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Neutrogena packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Broad-Spectrum UV Filters",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-neutrogena-ultra-gentle-daily-moisturiser",
          "brandId": "brand-neutrogena",
          "brandName": "Neutrogena",
          "name": "Ultra Gentle Daily Moisturiser",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical Neutrogena Formula",
          "price": 20,
          "originalPrice": 23,
          "discount": "13% OFF",
          "rating": 4.4,
          "reviewsCount": 620,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Sensitive",
                "Dry",
                "Normal",
                "Combination"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/neutrogena/ultra-gentle-daily-moisturiser.jpg",
          "gallery": [
                "assets/images/products/brands/neutrogena/ultra-gentle-daily-moisturiser.jpg"
          ],
          "description": "Authentic Neutrogena Ultra Gentle Daily Moisturiser crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Sensitive, Dry, Normal complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Sensitive, Dry, Normal skin types",
                "Dermatologist-tested authentic Neutrogena packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-neutrogena-hydroboost-hydrating-fluid-spf-50",
          "brandId": "brand-neutrogena",
          "brandName": "Neutrogena",
          "name": "Hydroboost Hydrating Fluid SPF 50",
          "category": "Sunscreens",
          "subcategory": "Sunscreens",
          "productType": "Sunscreen",
          "subtitle": "Broad-Spectrum UV Filters Clinical Neutrogena Formula",
          "price": 27,
          "originalPrice": null,
          "discount": "",
          "rating": 4.9,
          "reviewsCount": 1190,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Oily",
                "Dry",
                "Combination",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Broad-Spectrum UV Filters"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/neutrogena/hydroboost-hydrating-fluid-spf-50.jpg",
          "gallery": [
                "assets/images/products/brands/neutrogena/hydroboost-hydrating-fluid-spf-50.jpg"
          ],
          "description": "Authentic Neutrogena Hydroboost Hydrating Fluid SPF 50 crafted with Broad-Spectrum UV Filters to support balanced, healthy skin across Oily, Dry, Combination complexions.",
          "benefits": [
                "Formulated with Broad-Spectrum UV Filters for targeted daily care",
                "Suitable for Oily, Dry, Combination skin types",
                "Dermatologist-tested authentic Neutrogena packaging"
          ],
          "howToUse": "Apply generously 15 minutes before sun exposure and reapply every 2 hours.",
          "fullIngredients": [
                "Broad-Spectrum UV Filters",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Sunscreens",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": true
    },
    {
          "id": "prod-neutrogena-oil-free-acne-face-wash",
          "brandId": "brand-neutrogena",
          "brandName": "Neutrogena",
          "name": "Oil Free Acne Face Wash",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Dermatological Hydrating Complex Clinical Neutrogena Formula",
          "price": 18,
          "originalPrice": null,
          "discount": "",
          "rating": 3.9,
          "reviewsCount": 215,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Acne & Breakouts"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "NEW",
          "image": "assets/images/products/brands/neutrogena/oil-free-acne-face-wash.jpg",
          "gallery": [
                "assets/images/products/brands/neutrogena/oil-free-acne-face-wash.jpg"
          ],
          "description": "Authentic Neutrogena Oil Free Acne Face Wash crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic Neutrogena packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": true
    },
    {
          "id": "prod-neutrogena-deep-clean-gentle-foaming-cleanser",
          "brandId": "brand-neutrogena",
          "brandName": "Neutrogena",
          "name": "Deep Clean Gentle Foaming Cleanser",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Dermatological Hydrating Complex Clinical Neutrogena Formula",
          "price": 9,
          "originalPrice": 12,
          "discount": "25% OFF",
          "rating": 4.7,
          "reviewsCount": 740,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Sensitive",
                "Dry",
                "Normal",
                "Combination"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/neutrogena/deep-clean-gentle-foaming-cleanser.jpg",
          "gallery": [
                "assets/images/products/brands/neutrogena/deep-clean-gentle-foaming-cleanser.jpg"
          ],
          "description": "Authentic Neutrogena Deep Clean Gentle Foaming Cleanser crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Sensitive, Dry, Normal complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Sensitive, Dry, Normal skin types",
                "Dermatologist-tested authentic Neutrogena packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-neutrogena-deep-clean-blackhead-eliminating-daily-s",
          "brandId": "brand-neutrogena",
          "brandName": "Neutrogena",
          "name": "Deep Clean Blackhead Eliminating Daily Scrub",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Dermatological Hydrating Complex Clinical Neutrogena Formula",
          "price": 11,
          "originalPrice": 13,
          "discount": "15% OFF",
          "rating": 4.2,
          "reviewsCount": 2680,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Oily",
                "Combination",
                "Normal"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/neutrogena/deep-clean-blackhead-eliminating-daily-scr.jpg",
          "gallery": [
                "assets/images/products/brands/neutrogena/deep-clean-blackhead-eliminating-daily-scr.jpg"
          ],
          "description": "Authentic Neutrogena Deep Clean Blackhead Eliminating Daily Scrub crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Oily, Combination, Normal complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Oily, Combination, Normal skin types",
                "Dermatologist-tested authentic Neutrogena packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-neutrogena-hydro-boost-hyaluronic-acid-nourishing-c",
          "brandId": "brand-neutrogena",
          "brandName": "Neutrogena",
          "name": "Hydro Boost Hyaluronic Acid Nourishing Cream With Ceramides For Dry Skin",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Hyaluronic Acid + Essential Ceramides Clinical Neutrogena Formula",
          "price": 29,
          "originalPrice": null,
          "discount": "",
          "rating": 4.6,
          "reviewsCount": 310,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Sensitive",
                "Dry",
                "Normal",
                "Combination"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Hyaluronic Acid",
                "Essential Ceramides"
          ],
          "badge": "",
          "image": "assets/images/products/brands/neutrogena/hydro-boost-hyaluronic-acid-nourishing-cre.jpg",
          "gallery": [
                "assets/images/products/brands/neutrogena/hydro-boost-hyaluronic-acid-nourishing-cre.jpg"
          ],
          "description": "Authentic Neutrogena Hydro Boost Hyaluronic Acid Nourishing Cream With Ceramides For Dry Skin crafted with Hyaluronic Acid, Essential Ceramides to support balanced, healthy skin across Sensitive, Dry, Normal complexions.",
          "benefits": [
                "Formulated with Hyaluronic Acid for targeted daily care",
                "Suitable for Sensitive, Dry, Normal skin types",
                "Dermatologist-tested authentic Neutrogena packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Hyaluronic Acid",
                "Essential Ceramides",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": false,
          "stock": 0,
          "availabilityStatus": "Out of Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-kama-ayurveda-rose-soothing-floral-water",
          "brandId": "brand-kama-ayurveda",
          "brandName": "Kama Ayurveda",
          "name": "Rose Soothing Floral Water",
          "category": "Toners & Mists",
          "subcategory": "Toners & Mists",
          "productType": "Toners & Mist",
          "subtitle": "Damask Rose Distillate Clinical Kama Ayurveda Formula",
          "price": 41,
          "originalPrice": 71,
          "discount": "42% OFF",
          "rating": 4.9,
          "reviewsCount": 2140,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Sensitive",
                "Dry",
                "Normal",
                "Combination"
          ],
          "concerns": [
                "Redness & Sensitivity"
          ],
          "actives": [
                "Damask Rose Distillate"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/kama-ayurveda/rose-soothing-floral-water.jpg",
          "gallery": [
                "assets/images/products/brands/kama-ayurveda/rose-soothing-floral-water.jpg"
          ],
          "description": "Authentic Kama Ayurveda Rose Soothing Floral Water crafted with Damask Rose Distillate to support balanced, healthy skin across Sensitive, Dry, Normal complexions.",
          "benefits": [
                "Formulated with Damask Rose Distillate for targeted daily care",
                "Suitable for Sensitive, Dry, Normal skin types",
                "Dermatologist-tested authentic Kama Ayurveda packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Damask Rose Distillate",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Toners & Mists",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-kama-ayurveda-kumkumadi-youth-illuminating-silky-se",
          "brandId": "brand-kama-ayurveda",
          "brandName": "Kama Ayurveda",
          "name": "Kumkumadi Youth-Illuminating Silky Serum",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Saffron & Ayurvedic Botanicals Clinical Kama Ayurveda Formula",
          "price": 48,
          "originalPrice": 80,
          "discount": "40% OFF",
          "rating": 4.7,
          "reviewsCount": 1480,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Saffron & Ayurvedic Botanicals"
          ],
          "badge": "",
          "image": "assets/images/products/brands/kama-ayurveda/kumkumadi-youth-illuminating-silky-serum.jpg",
          "gallery": [
                "assets/images/products/brands/kama-ayurveda/kumkumadi-youth-illuminating-silky-serum.jpg"
          ],
          "description": "Authentic Kama Ayurveda Kumkumadi Youth-Illuminating Silky Serum crafted with Saffron & Ayurvedic Botanicals to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Saffron & Ayurvedic Botanicals for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Kama Ayurveda packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Saffron & Ayurvedic Botanicals",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-kama-ayurveda-bringaras-invigorating-scalp-hair-oil",
          "brandId": "brand-kama-ayurveda",
          "brandName": "Kama Ayurveda",
          "name": "Bringaras Invigorating Scalp & Hair Oil",
          "category": "Haircare",
          "subcategory": "Haircare",
          "productType": "Haircare",
          "subtitle": "Dermatological Hydrating Complex Clinical Kama Ayurveda Formula",
          "price": 41,
          "originalPrice": 62,
          "discount": "34% OFF",
          "rating": 4.5,
          "reviewsCount": 960,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/kama-ayurveda/bringaras-invigorating-scalp-hair-oil.jpg",
          "gallery": [
                "assets/images/products/brands/kama-ayurveda/bringaras-invigorating-scalp-hair-oil.jpg"
          ],
          "description": "Authentic Kama Ayurveda Bringaras Invigorating Scalp & Hair Oil crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic Kama Ayurveda packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Haircare",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-kama-ayurveda-bringadi-intensive-hair-treatment-oil",
          "brandId": "brand-kama-ayurveda",
          "brandName": "Kama Ayurveda",
          "name": "Bringadi Intensive Hair Treatment Oil",
          "category": "Haircare",
          "subcategory": "Haircare",
          "productType": "Haircare",
          "subtitle": "Dermatological Hydrating Complex Clinical Kama Ayurveda Formula",
          "price": 40,
          "originalPrice": 57,
          "discount": "30% OFF",
          "rating": 4.9,
          "reviewsCount": 1820,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/kama-ayurveda/bringadi-intensive-hair-treatment-oil.jpg",
          "gallery": [
                "assets/images/products/brands/kama-ayurveda/bringadi-intensive-hair-treatment-oil.jpg"
          ],
          "description": "Authentic Kama Ayurveda Bringadi Intensive Hair Treatment Oil crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic Kama Ayurveda packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Haircare",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": false
    },
    {
          "id": "prod-kama-ayurveda-kumkumadi-youth-revitalising-facial-o",
          "brandId": "brand-kama-ayurveda",
          "brandName": "Kama Ayurveda",
          "name": "Kumkumadi Youth-Revitalising Facial Oil",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Saffron & Ayurvedic Botanicals Clinical Kama Ayurveda Formula",
          "price": 42,
          "originalPrice": 55,
          "discount": "24% OFF",
          "rating": 4.3,
          "reviewsCount": 620,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Saffron & Ayurvedic Botanicals"
          ],
          "badge": "",
          "image": "assets/images/products/brands/kama-ayurveda/kumkumadi-youth-revitalising-facial-oil.jpg",
          "gallery": [
                "assets/images/products/brands/kama-ayurveda/kumkumadi-youth-revitalising-facial-oil.jpg"
          ],
          "description": "Authentic Kama Ayurveda Kumkumadi Youth-Revitalising Facial Oil crafted with Saffron & Ayurvedic Botanicals to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Saffron & Ayurvedic Botanicals for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic Kama Ayurveda packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Saffron & Ayurvedic Botanicals",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-kama-ayurveda-bringaras-balancing-shampoo-for-scalp",
          "brandId": "brand-kama-ayurveda",
          "brandName": "Kama Ayurveda",
          "name": "Bringaras Balancing Shampoo for Scalp Detox Volumised hair Silky Soft",
          "category": "Haircare",
          "subcategory": "Haircare",
          "productType": "Haircare",
          "subtitle": "Dermatological Hydrating Complex Clinical Kama Ayurveda Formula",
          "price": 42,
          "originalPrice": 53,
          "discount": "21% OFF",
          "rating": 4.6,
          "reviewsCount": 1190,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/kama-ayurveda/bringaras-balancing-shampoo-for-scalp-deto.jpg",
          "gallery": [
                "assets/images/products/brands/kama-ayurveda/bringaras-balancing-shampoo-for-scalp-deto.jpg"
          ],
          "description": "Authentic Kama Ayurveda Bringaras Balancing Shampoo for Scalp Detox Volumised hair Silky Soft crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Kama Ayurveda packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Haircare",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-kama-ayurveda-kumkumadi-youth-clarifying-mask-scrub",
          "brandId": "brand-kama-ayurveda",
          "brandName": "Kama Ayurveda",
          "name": "Kumkumadi Youth-Clarifying Mask-Scrub",
          "category": "Face Masks",
          "subcategory": "Face Masks",
          "productType": "Face Mask",
          "subtitle": "Saffron & Ayurvedic Botanicals Clinical Kama Ayurveda Formula",
          "price": 48,
          "originalPrice": 56,
          "discount": "14% OFF",
          "rating": 3.8,
          "reviewsCount": 215,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Saffron & Ayurvedic Botanicals"
          ],
          "badge": "",
          "image": "assets/images/products/brands/kama-ayurveda/kumkumadi-youth-clarifying-mask-scrub.jpg",
          "gallery": [
                "assets/images/products/brands/kama-ayurveda/kumkumadi-youth-clarifying-mask-scrub.jpg"
          ],
          "description": "Authentic Kama Ayurveda Kumkumadi Youth-Clarifying Mask-Scrub crafted with Saffron & Ayurvedic Botanicals to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Saffron & Ayurvedic Botanicals for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Kama Ayurveda packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Saffron & Ayurvedic Botanicals",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Masks",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-kama-ayurveda-eladi-hydrating-light-cream",
          "brandId": "brand-kama-ayurveda",
          "brandName": "Kama Ayurveda",
          "name": "Eladi Hydrating Light Cream",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical Kama Ayurveda Formula",
          "price": 42,
          "originalPrice": 48,
          "discount": "13% OFF",
          "rating": 4.4,
          "reviewsCount": 740,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/kama-ayurveda/eladi-hydrating-light-cream.jpg",
          "gallery": [
                "assets/images/products/brands/kama-ayurveda/eladi-hydrating-light-cream.jpg"
          ],
          "description": "Authentic Kama Ayurveda Eladi Hydrating Light Cream crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic Kama Ayurveda packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": true,
          "stock": 32,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-kama-ayurveda-rose-and-jasmine-hair-cleanser",
          "brandId": "brand-kama-ayurveda",
          "brandName": "Kama Ayurveda",
          "name": "Rose And Jasmine Hair Cleanser",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Damask Rose Distillate Clinical Kama Ayurveda Formula",
          "price": 39,
          "originalPrice": null,
          "discount": "",
          "rating": 4.9,
          "reviewsCount": 2680,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Redness & Sensitivity"
          ],
          "actives": [
                "Damask Rose Distillate"
          ],
          "badge": "BESTSELLER",
          "image": "assets/images/products/brands/kama-ayurveda/rose-and-jasmine-hair-cleanser.jpg",
          "gallery": [
                "assets/images/products/brands/kama-ayurveda/rose-and-jasmine-hair-cleanser.jpg"
          ],
          "description": "Authentic Kama Ayurveda Rose And Jasmine Hair Cleanser crafted with Damask Rose Distillate to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Damask Rose Distillate for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Kama Ayurveda packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Damask Rose Distillate",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 39,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": true
    },
    {
          "id": "prod-kama-ayurveda-rose-jasmine-face-cleanser",
          "brandId": "brand-kama-ayurveda",
          "brandName": "Kama Ayurveda",
          "name": "Rose Jasmine Face Cleanser",
          "category": "Face Cleansers",
          "subcategory": "Face Cleansers",
          "productType": "Face Cleanser",
          "subtitle": "Damask Rose Distillate Clinical Kama Ayurveda Formula",
          "price": 18,
          "originalPrice": null,
          "discount": "",
          "rating": 3.9,
          "reviewsCount": 310,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Redness & Sensitivity"
          ],
          "actives": [
                "Damask Rose Distillate"
          ],
          "badge": "NEW",
          "image": "assets/images/products/brands/kama-ayurveda/rose-jasmine-face-cleanser.jpg",
          "gallery": [
                "assets/images/products/brands/kama-ayurveda/rose-jasmine-face-cleanser.jpg"
          ],
          "description": "Authentic Kama Ayurveda Rose Jasmine Face Cleanser crafted with Damask Rose Distillate to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Damask Rose Distillate for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Kama Ayurveda packaging"
          ],
          "howToUse": "Massage onto damp skin for 30 seconds and rinse thoroughly with lukewarm water.",
          "fullIngredients": [
                "Damask Rose Distillate",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Face Cleansers",
          "inStock": true,
          "stock": 46,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": true
    },
    {
          "id": "prod-kama-ayurveda-extra-virgin-organic-coconut-oil",
          "brandId": "brand-kama-ayurveda",
          "brandName": "Kama Ayurveda",
          "name": "Extra Virgin Organic Coconut Oil",
          "category": "Haircare",
          "subcategory": "Haircare",
          "productType": "Haircare",
          "subtitle": "Dermatological Hydrating Complex Clinical Kama Ayurveda Formula",
          "price": 24,
          "originalPrice": 31,
          "discount": "23% OFF",
          "rating": 4.7,
          "reviewsCount": 890,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Daily Barrier Protection"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/kama-ayurveda/extra-virgin-organic-coconut-oil.jpg",
          "gallery": [
                "assets/images/products/brands/kama-ayurveda/extra-virgin-organic-coconut-oil.jpg"
          ],
          "description": "Authentic Kama Ayurveda Extra Virgin Organic Coconut Oil crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic Kama Ayurveda packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Haircare",
          "inStock": true,
          "stock": 18,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-kama-ayurveda-kumkumadi-youth-recovering-night-balm",
          "brandId": "brand-kama-ayurveda",
          "brandName": "Kama Ayurveda",
          "name": "Kumkumadi Youth-Recovering Night Balm",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serums & Essence",
          "subtitle": "Saffron & Ayurvedic Botanicals Clinical Kama Ayurveda Formula",
          "price": 48,
          "originalPrice": 56,
          "discount": "14% OFF",
          "rating": 4.2,
          "reviewsCount": 530,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Dry"
          ],
          "concerns": [
                "Pigmentation & Dark Spots"
          ],
          "actives": [
                "Saffron & Ayurvedic Botanicals"
          ],
          "badge": "",
          "image": "assets/images/products/brands/kama-ayurveda/kumkumadi-youth-recovering-night-balm.jpg",
          "gallery": [
                "assets/images/products/brands/kama-ayurveda/kumkumadi-youth-recovering-night-balm.jpg"
          ],
          "description": "Authentic Kama Ayurveda Kumkumadi Youth-Recovering Night Balm crafted with Saffron & Ayurvedic Botanicals to support balanced, healthy skin across Normal, Combination, Dry complexions.",
          "benefits": [
                "Formulated with Saffron & Ayurvedic Botanicals for targeted daily care",
                "Suitable for Normal, Combination, Dry skin types",
                "Dermatologist-tested authentic Kama Ayurveda packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Saffron & Ayurvedic Botanicals",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Serums & Essences",
          "inStock": true,
          "stock": 25,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-kama-ayurveda-amarrupa-wrinkle-correcting-facial-oi",
          "brandId": "brand-kama-ayurveda",
          "brandName": "Kama Ayurveda",
          "name": "Amarrupa Wrinkle-Correcting Facial Oil",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Dermatological Hydrating Complex Clinical Kama Ayurveda Formula",
          "price": 48,
          "originalPrice": null,
          "discount": "",
          "rating": 4.6,
          "reviewsCount": 410,
          "sizes": [
                "50ml",
                "100ml"
          ],
          "selectedSize": "100ml",
          "skinTypes": [
                "Dry",
                "Normal",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration"
          ],
          "actives": [
                "Dermatological Hydrating Complex"
          ],
          "badge": "",
          "image": "assets/images/products/brands/kama-ayurveda/amarrupa-wrinkle-correcting-facial-oil.jpg",
          "gallery": [
                "assets/images/products/brands/kama-ayurveda/amarrupa-wrinkle-correcting-facial-oil.jpg"
          ],
          "description": "Authentic Kama Ayurveda Amarrupa Wrinkle-Correcting Facial Oil crafted with Dermatological Hydrating Complex to support balanced, healthy skin across Dry, Normal, Sensitive complexions.",
          "benefits": [
                "Formulated with Dermatological Hydrating Complex for targeted daily care",
                "Suitable for Dry, Normal, Sensitive skin types",
                "Dermatologist-tested authentic Kama Ayurveda packaging"
          ],
          "howToUse": "Apply evenly onto clean skin as directed in your AM or PM skincare routine.",
          "fullIngredients": [
                "Dermatological Hydrating Complex",
                "Aqua",
                "Glycerin",
                "Panthenol"
          ],
          "collection": [
        "daily-skincare-essentials"
      ],
          "routineStep": "Moisturizers",
          "inStock": false,
          "stock": 0,
          "availabilityStatus": "Out of Stock",
          "isBestseller": false,
          "isNew": false
    },
    {
          "id": "prod-neutrogena-hydro-boost-water-gel",
          "brandId": "brand-neutrogena",
          "brandName": "Neutrogena",
          "name": "Hydro Boost Water Gel",
          "category": "Moisturizers",
          "subcategory": "Moisturizers",
          "productType": "Moisturizer",
          "subtitle": "Oil-Free Hyaluronic Acid Weightless Gel Hydration",
          "price": 22,
          "originalPrice": 26,
          "discount": "15% OFF",
          "rating": 4.88,
          "reviewsCount": 4120,
          "sizes": [
                "50g",
                "100g"
          ],
          "selectedSize": "50g",
          "skinTypes": [
                "Normal",
                "Combination",
                "Oily",
                "Dehydrated"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Dullness & Lack of Glow"
          ],
          "actives": [
                "Hyaluronic Acid",
                "Glycerin",
                "Electrolyte Complex"
          ],
          "badge": "Hydration Hero",
          "image": "assets/images/products/brands/neutrogena/hydro-boost-water-gel.jpg",
          "gallery": [
                "assets/images/products/brands/neutrogena/hydro-boost-water-gel.jpg"
          ],
          "description": "An award-winning oil-free, non-comedogenic water gel moisturizer powered by purified Hyaluronic Acid that instantly quenches parched skin and locks in smooth, supple hydration all day.",
          "benefits": [
                "Clinically proven to boost skin hydration for 48 hours",
                "Weightless cooling gel texture absorbs immediately with zero grease",
                "Dermatologist-tested, oil-free, and non-comedogenic",
                "Preps skin cleanly beneath SPF and makeup"
          ],
          "howToUse": "Apply evenly onto cleansed face and neck morning and evening until thoroughly absorbed.",
          "fullIngredients": [
                "Aqua",
                "Dimethicone",
                "Glycerin",
                "Sodium Hyaluronate",
                "Cetearyl Olivate",
                "Sorbitan Olivate",
                "Trehalose"
          ],
          "collection": [
                "daily-skincare-essentials",
                "skincare-starter-kit",
                "hydration-essentials"
          ],
          "routineStep": "Moisturizer",
          "inStock": true,
          "stock": 34,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": true
    },
    {
          "id": "prod-loreal-revitalift-crystal-essence",
          "brandId": "brand-loreal",
          "brandName": "L'Oréal Paris",
          "name": "Revitalift Crystal Micro-Essence",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Essence",
          "subtitle": "Micro-Essence with Salicylic Acid & Centella Asiatica for Crystal Clear Skin",
          "price": 24,
          "originalPrice": 29,
          "discount": "17% OFF",
          "rating": 4.82,
          "reviewsCount": 2340,
          "sizes": [
                "65ml",
                "130ml"
          ],
          "selectedSize": "130ml",
          "skinTypes": [
                "Normal",
                "Combination",
                "Oily",
                "Dull"
          ],
          "concerns": [
                "Dullness & Lack of Glow",
                "Uneven Skin Tone",
                "Pores & Texture"
          ],
          "actives": [
                "Salicylic Acid",
                "Centella Asiatica",
                "Micronized Actives"
          ],
          "badge": "Crystal Glow",
          "image": "assets/images/products/brands/loreal-paris/revitalift-crystal-micro-essence.png",
          "gallery": [
                "assets/images/products/brands/loreal-paris/revitalift-crystal-micro-essence.png"
          ],
          "description": "An ultra-light watery micro-essence infused with mild exfoliating Salicylic Acid and Centella Asiatica that penetrates up to 10 skin layers to refine pore texture and impart translucent glass-skin radiance.",
          "benefits": [
                "Visibly refines texture and minimizes enlarged pores",
                "Boosts skin brightness and luminous clarity without heaviness",
                "Refreshing watery finish layers effortlessly under serums and cream",
                "Dermatologist-tested Parisian formulation"
          ],
          "howToUse": "Pour 3-4 drops into clean palms morning and night after cleansing and gently pat onto face until absorbed.",
          "fullIngredients": [
                "Aqua / Water",
                "Butylene Glycol",
                "Alcohol",
                "Salicylic Acid",
                "Centella Asiatica Extract",
                "Tocopherol"
          ],
          "collection": [
                "daily-skincare-essentials",
                "skincare-starter-kit"
          ],
          "routineStep": "Essence",
          "inStock": true,
          "stock": 29,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": true
    },
    {
          "id": "prod-laneige-water-bank-serum",
          "brandId": "brand-laneige",
          "brandName": "Laneige",
          "name": "Water Bank Blue Hyaluronic Serum",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serum",
          "subtitle": "Intensive Barrier Plumping Serum with Micro-Sized Blue Hyaluronic Acid",
          "price": 45,
          "originalPrice": 52,
          "discount": "13% OFF",
          "rating": 4.91,
          "reviewsCount": 1640,
          "sizes": [
                "50ml"
          ],
          "selectedSize": "50ml",
          "skinTypes": [
                "Normal",
                "Dry",
                "Sensitive",
                "Dehydrated"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Fine Lines & Firmness",
                "Dullness & Lack of Glow"
          ],
          "actives": [
                "Blue Hyaluronic Acid",
                "Peptides",
                "Squalane"
          ],
          "badge": "K-Beauty Icon",
          "image": "assets/images/products/brands/laneige/water-bank-blue-hyaluronic-serum.jpg",
          "gallery": [
                "assets/images/products/brands/laneige/water-bank-blue-hyaluronic-serum.jpg"
          ],
          "description": "A fast-absorbing concentrated hydration serum powered by bio-fermented Blue Hyaluronic Acid and firming Peptides that instantly replenishes deep skin moisture and strengthens barrier elasticity.",
          "benefits": [
                "Clinically increases skin moisture content immediately upon application",
                "Enhances firmness and smooths dehydration fine lines",
                "Lightweight milky-gel texture layers cleanly under moisturizer",
                "Dermatologist-tested hypoallergenic formula"
          ],
          "howToUse": "After cleansing and toning, dispense 2 pumps and smooth gently across face and neck morning and night.",
          "fullIngredients": [
                "Water / Aqua",
                "Butylene Glycol",
                "Glycerin",
                "Squalane",
                "Hydrolyzed Hyaluronic Acid",
                "Panthenol",
                "Tocopherol"
          ],
          "collection": [
                "korean-skincare",
                "hydration-essentials",
                "daily-skincare-essentials"
          ],
          "routineStep": "Serum",
          "inStock": true,
          "stock": 26,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": true
    },
    {
          "id": "prod-neutrogena-hydro-boost-serum",
          "brandId": "brand-neutrogena",
          "brandName": "Neutrogena",
          "name": "Hydro Boost Hyaluronic Acid Serum",
          "category": "Serums & Essences",
          "subcategory": "Serums & Essences",
          "productType": "Serum",
          "subtitle": "Concentrated Dual-Molecular Weight Hyaluronic Acid Moisture Booster",
          "price": 25,
          "originalPrice": 30,
          "discount": "17% OFF",
          "rating": 4.84,
          "reviewsCount": 1890,
          "sizes": [
                "30ml"
          ],
          "selectedSize": "30ml",
          "skinTypes": [
                "Normal",
                "Dry",
                "Combination",
                "Sensitive"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Dullness & Lack of Glow"
          ],
          "actives": [
                "Dual Hyaluronic Acid",
                "Pro-Vitamin B5",
                "Glycerin"
          ],
          "badge": "Dewy Plump",
          "image": "assets/images/products/brands/neutrogena/hydro-boost-hyaluronic-acid-serum.jpg",
          "gallery": [
                "assets/images/products/brands/neutrogena/hydro-boost-hyaluronic-acid-serum.jpg"
          ],
          "description": "A silky, dermatologist-recommended concentrated serum crafted with two molecular weights of Hyaluronic Acid and Pro-Vitamin B5 to deeply hydrate skin layers and deliver instant bouncy suppleness.",
          "benefits": [
                "Contains high and low molecular weight hyaluronic acid for surface and deep plumping",
                "Pro-Vitamin B5 conditions and supports healthy moisture barriers",
                "Alcohol-free, oil-free, non-comedogenic daily booster",
                "Pairs ideally beneath Hydro Boost Water Gel"
          ],
          "howToUse": "Apply 4-5 drops to damp or dry cleansed skin morning and evening before Hydro Boost moisturizer.",
          "fullIngredients": [
                "Aqua",
                "Glycerin",
                "Hydrolyzed Hyaluronic Acid",
                "Sodium Hyaluronate",
                "Panthenol",
                "Pentylene Glycol"
          ],
          "collection": [
                "hydration-essentials",
                "daily-skincare-essentials"
          ],
          "routineStep": "Serum",
          "inStock": true,
          "stock": 31,
          "availabilityStatus": "In Stock",
          "isBestseller": false,
          "isNew": true
    },
    {
          "id": "prod-laneige-water-sleeping-mask",
          "brandId": "brand-laneige",
          "brandName": "Laneige",
          "name": "Water Sleeping Mask",
          "category": "Face Masks",
          "subcategory": "Face Masks",
          "productType": "Overnight Mask",
          "subtitle": "Probiotic-Derived Overnight Gel Sleeping Mask for Dewy Morning Glow",
          "price": 32,
          "originalPrice": 36,
          "discount": "11% OFF",
          "rating": 4.93,
          "reviewsCount": 5480,
          "sizes": [
                "70ml"
          ],
          "selectedSize": "70ml",
          "skinTypes": [
                "Normal",
                "Dry",
                "Combination",
                "Dehydrated"
          ],
          "concerns": [
                "Dryness & Dehydration",
                "Dullness & Lack of Glow"
          ],
          "actives": [
                "Probiotic Complex",
                "Squalane",
                "Hyaluronic Acid"
          ],
          "badge": "Cult Classic",
          "image": "assets/images/products/brands/laneige/water-sleeping-mask.jpg",
          "gallery": [
                "assets/images/products/brands/laneige/water-sleeping-mask.jpg"
          ],
          "description": "The global K-beauty overnight sleeping mask infused with Sleeping Micro Biome and Hydrating Squalane to recharge fatigued skin while you sleep for brighter, intensely hydrated morning radiance.",
          "benefits": [
                "Locks in overnight hydration without feeling sticky on pillows",
                "Supports skin microbiome recovery and morning brightness",
                "Cooling gel cushion calms thirsty, stressed skin overnight",
                "Tested non-comedogenic gentle nightly mask"
          ],
          "howToUse": "As the final step of your evening routine, smooth evenly over face 2-3 times weekly and rinse cleanly the next morning.",
          "fullIngredients": [
                "Water / Aqua",
                "Butylene Glycol",
                "Glycerin",
                "Trehalose",
                "Squalane",
                "Lactobacillus Ferment Lysate",
                "Beta-Glucan"
          ],
          "collection": [
                "korean-skincare",
                "hydration-essentials",
                "daily-skincare-essentials"
          ],
          "routineStep": "Sleeping Mask",
          "inStock": true,
          "stock": 38,
          "availabilityStatus": "In Stock",
          "isBestseller": true,
          "isNew": true
    }
  ],

  // Canonical Navigation Categories for Collections Mega Menu & Single Collections View
  collectionCatalogCategories: [
    {
      slug: "makeup",
      name: "Makeup",
      tagline: "LUMINOUS COMPLEXION & COLOR",
      description: "Discover your perfect beauty essentials.",
      bannerImg: "assets/images/spotlight-brands/products/tirtir-hero.png",
      accent: "#F3DDE0",
      subcategories: ["Face Makeup", "Lip Makeup", "Eye Makeup", "Highlighter, Blush & Contour", "Palettes & Setting Products"]
    },
    {
      slug: "skin",
      name: "Skin",
      tagline: "CLINICAL & K-BEAUTY FORMULARY",
      description: "Skin – Find skincare that understands your skin.",
      bannerImg: "assets/images/new-arrivals/cosrx-clouds.jpg",
      accent: "#F6D8C8",
      subcategories: ["Face Wash & Cleansers", "Serums & Essences", "Moisturizers", "Sunscreen", "Toners", "Face Masks", "Exfoliators", "Eye Care", "Acne Care", "Lip Care"]
    },
    {
      slug: "fragrance",
      name: "Fragrance",
      tagline: "SIGNATURE HAUTE SCENTS",
      description: "Fragrance – Explore scents that define your personality.",
      bannerImg: "assets/images/luxury-brands/clean-chanel.png",
      accent: "#EDE2D6",
      subcategories: ["Women's Perfumes", "Men's Perfumes", "Unisex Fragrances", "Eau de Parfum", "Eau de Toilette", "Body Mists"]
    },
    {
      slug: "body-bath",
      name: "Body & Bath",
      tagline: "BOTANICAL BODY RITUALS",
      description: "Body & Bath – Everyday essentials for head-to-toe care.",
      bannerImg: "assets/images/collections/body-bath-wash.jpg",
      accent: "#FFF9F2",
      subcategories: ["Body Wash", "Body Lotions", "Body Butters", "Body Scrubs", "Hand Care", "Body Mists"]
    },
    {
      slug: "hair",
      name: "Hair",
      tagline: "SALON REPAIR & SCALP SCIENCE",
      description: "Hair – Everything your hair needs to look its best.",
      bannerImg: "assets/images/spotlight-brands/products/biolage-hero.png",
      accent: "#F6D8C8",
      subcategories: ["Shampoos", "Conditioners", "Hair Oils", "Hair Serums", "Hair Treatments"]
    },
    {
      slug: "mens-grooming",
      name: "Men's Grooming",
      tagline: "DAILY DEFENSE & POST-SHAVE CARE",
      description: "Men's Grooming – Balanced cleansers, soothing balms, and effortless care.",
      bannerImg: "assets/images/collections/mens-grooming-gel.jpg",
      accent: "#EDE2D6",
      subcategories: ["Face Wash", "Beard Care", "Shaving Essentials", "Men's Skincare", "Hair Care", "Men's Fragrances"]
    },
    {
      slug: "nails",
      name: "Nails",
      tagline: "BREATHABLE LACQUER & CUTICLE CARE",
      description: "Nails – High-shine clean lacquers and nourishing manicure rituals.",
      bannerImg: "assets/images/collections/nails-gel-polish.jpg",
      accent: "#F3DDE0",
      subcategories: ["Nail Polishes", "Gel Nail Colors", "Nail Treatments", "Nail Care"]
    },
    {
      slug: "tools-accessories",
      name: "Tools & Accessories",
      tagline: "SCULPTING CRYSTALS & PRO BRUSHES",
      description: "Tools & Accessories – Elevated facial tools, vegan brushes, and precision blenders.",
      bannerImg: "assets/images/collections/tools-facial-kit.jpg",
      accent: "#EDE2D6",
      subcategories: ["Makeup Brushes", "Beauty Sponges", "Facial Tools", "Hair Styling Tools", "Cleansing Devices", "Beauty Accessories"]
    },
    {
      slug: "gift-sets",
      name: "Gift Sets",
      tagline: "CURATED COFFRETS & DISCOVERY BOXES",
      description: "Gift Sets – Signature luxury skincare, fragrance, and beauty sets ready to delight.",
      bannerImg: "assets/images/collections/gift-set-hamper.jpg",
      accent: "#F3DDE0",
      subcategories: ["Skincare Gift Sets", "Makeup Gift Sets", "Fragrance Gift Sets", "Body Care Sets", "Luxury Gift Boxes", "Miniature Collections"]
    },
    {
      slug: "lip-care",
      name: "Lip Care",
      tagline: "BARRIER BALMS & SLEEP MASKS",
      description: "Lip Care – Overnight moisture wraps and cushioning treatments for plush lips.",
      bannerImg: "assets/images/products/lip-care/laneige-lip-mask.jpg",
      accent: "#F3DDE0",
      isMoreGroup: true,
      subcategories: ["Lip Balms", "Tinted Lip Balms", "SPF Lip Care", "Overnight Lip Care", "Lip Treatments"]
    },
    {
      slug: "eye-care",
      name: "Eye Care",
      tagline: "TARGETED RETINAL & PEPTIDE FIRMING",
      description: "Eye Care – Gentle eye serums and cushioning creams for delicate orbital skin.",
      bannerImg: "assets/images/products/eye-care/boj-revive-eye.webp",
      accent: "#F6D8C8",
      isMoreGroup: true,
      subcategories: ["Eye Creams", "Eye Serums", "Under-Eye Treatments", "Dark Circle Care", "Puffiness Treatments"]
    },
    {
      slug: "natural-organic",
      name: "Natural & Organic",
      tagline: "CLEAN BOTANICAL & VEGAN FORMULAS",
      description: "Natural & Organic – Plant-powered, clean-certified skincare and botanical beauty.",
      bannerImg: "assets/images/collections/body-bath-wash.jpg",
      accent: "#FFF9F2",
      isMoreGroup: true,
      subcategories: ["Natural Skincare", "Organic Face Care", "Herbal Hair Care", "Natural Body Care", "Essential Oils"]
    }
  ],

  // Promotional Campaign Banners for Collections Page (Main + 12 Category Variations)
  collectionPromoBanners: {
    all: {
      slug: "all",
      exactBannerImg: "assets/images/collections/Beauty%20Collections_%20Discover%20Your%20Favourites.png",
      exactBannerAlt: "Best of Beauty — Beauty Collections. Discover Your Favourites. Shop Now.",
      exactWidth: 2103,
      exactHeight: 748,
      smallHeading: "BEST OF BEAUTY",
      mainHeading: "BEAUTY COLLECTIONS",
      highlight: "EXPLORE EXCLUSIVE DEALS",
      supportingText: "DISCOVER YOUR FAVOURITES",
      ctaText: "SHOP NOW",
      themeClass: "promo-theme-all"
    },
    makeup: {
      slug: "makeup",
      heroPromoVariant: "hero-promo-makeup",
      smallHeading: "BEST SELLING OFFERS ON",
      mainHeading: "MAKEUP",
      highlight: "UP TO 32%",
      supportingText: "YOUR BEAUTY, YOUR WAY",
      ctaText: "SHOP NOW"
    },
    skin: {
      slug: "skin",
      exactBannerImg: "assets/images/campaign/skincare-hero-banner.jpg",
      exactBannerAlt: "SKINCARE — Healthy Skin, Happier You. Cleanse, Treat, Hydrate, Glow. Shop Skincare.",
      exactWidth: 1024,
      exactHeight: 399,
      smallHeading: "SKINCARE",
      mainHeading: "HEALTHY SKIN, HAPPIER YOU",
      highlight: "SKINCARE ONLY",
      supportingText: "CLEANSE • TREAT • HYDRATE • GLOW",
      ctaText: "SHOP SKINCARE"
    },
    fragrance: {
      slug: "fragrance",
      heroPromoVariant: "hero-promo-makeup",
      smallHeading: "BEST SELLING OFFERS ON",
      mainHeading: "FRAGRANCE",
      highlight: "UP TO 32%",
      supportingText: "YOUR BEAUTY, YOUR WAY",
      ctaText: "SHOP NOW"
    },
    "body-bath": {
      slug: "body-bath",
      heroPromoVariant: "hero-promo-makeup",
      smallHeading: "BEST SELLING OFFERS ON",
      mainHeading: "BODY & BATH",
      highlight: "UP TO 32%",
      supportingText: "YOUR BEAUTY, YOUR WAY",
      ctaText: "SHOP NOW"
    },
    hair: {
      slug: "hair",
      heroPromoVariant: "hero-promo-makeup",
      smallHeading: "BEST SELLING OFFERS ON",
      mainHeading: "HAIR CARE",
      highlight: "UP TO 32%",
      supportingText: "YOUR BEAUTY, YOUR WAY",
      ctaText: "SHOP NOW"
    },
    "mens-grooming": {
      slug: "mens-grooming",
      heroPromoVariant: "hero-promo-makeup",
      smallHeading: "BEST SELLING OFFERS ON",
      mainHeading: "MEN'S GROOMING",
      highlight: "UP TO 32%",
      supportingText: "YOUR BEAUTY, YOUR WAY",
      ctaText: "SHOP NOW"
    },
    nails: {
      slug: "nails",
      heroPromoVariant: "hero-promo-makeup",
      smallHeading: "BEST SELLING OFFERS ON",
      mainHeading: "NAILS",
      highlight: "UP TO 32%",
      supportingText: "YOUR BEAUTY, YOUR WAY",
      ctaText: "SHOP NOW"
    },
    "tools-accessories": {
      slug: "tools-accessories",
      heroPromoVariant: "hero-promo-makeup",
      smallHeading: "BEST SELLING OFFERS ON",
      mainHeading: "BEAUTY TOOLS",
      highlight: "UP TO 32%",
      supportingText: "YOUR BEAUTY, YOUR WAY",
      ctaText: "SHOP NOW"
    },
    "gift-sets": {
      slug: "gift-sets",
      heroPromoVariant: "hero-promo-makeup",
      smallHeading: "BEST SELLING OFFERS ON",
      mainHeading: "GIFT SETS",
      highlight: "UP TO 32%",
      supportingText: "YOUR BEAUTY, YOUR WAY",
      ctaText: "SHOP NOW"
    },
    "lip-care": {
      slug: "lip-care",
      heroPromoVariant: "hero-promo-makeup",
      smallHeading: "BEST SELLING OFFERS ON",
      mainHeading: "LIP CARE",
      highlight: "UP TO 32%",
      supportingText: "YOUR BEAUTY, YOUR WAY",
      ctaText: "SHOP NOW"
    },
    "eye-care": {
      slug: "eye-care",
      heroPromoVariant: "hero-promo-makeup",
      smallHeading: "BEST SELLING OFFERS ON",
      mainHeading: "EYE CARE",
      highlight: "UP TO 32%",
      supportingText: "YOUR BEAUTY, YOUR WAY",
      ctaText: "SHOP NOW"
    },
    "natural-organic": {
      slug: "natural-organic",
      heroPromoVariant: "hero-promo-makeup",
      smallHeading: "BEST SELLING OFFERS ON",
      mainHeading: "NATURAL BEAUTY",
      highlight: "UP TO 32%",
      supportingText: "YOUR BEAUTY, YOUR WAY",
      ctaText: "SHOP NOW"
    }
  },

  // Mock Orders for My Skincare Dashboard
  mockOrders: [
    {
      id: "GW-98421",
      date: "Nov 14, 2026",
      status: "Delivered",
      total: 58.00,
      items: [
        { name: "COSRX Snail 96 Mucin Essence", brand: "COSRX", price: 24, qty: 1, img: "assets/images/new-arrivals/cosrx-clouds.jpg" },
        { name: "Water Bank Blue Hyaluronic Cream", brand: "Laneige", price: 40, qty: 1, img: "assets/images/new-arrivals/laneige-floral.jpg" }
      ],
      trackingNumber: "FEDEX-8921-GLOW",
      shippingAddress: "452 MG Road, Indiranagar, Bengaluru, KA 560038"
    },
    {
      id: "GW-87140",
      date: "Oct 22, 2026",
      status: "Delivered",
      total: 35.00,
      items: [
        { name: "Skin Perfecting 2% BHA Liquid", brand: "Paula's Choice", price: 35, qty: 1, img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80" }
      ],
      trackingNumber: "DHL-4412-GLOW",
      shippingAddress: "452 MG Road, Indiranagar, Bengaluru, KA 560038"
    }
  ],

  // Mock User Reviews for My Skincare Dashboard
  mockUserReviews: [
    {
      id: "rev-1",
      productName: "Advanced Snail 96 Mucin Power Essence",
      brandName: "COSRX",
      rating: 5,
      date: "Nov 18, 2026",
      title: "My holy grail for bouncy glass skin!",
      comment: "This transformed my dehydrated cheeks in less than a week. No stinging, pure hydration that lasts all day.",
      verified: true
    },
    {
      id: "rev-2",
      productName: "Relief Sun: Rice + Probiotics SPF 50+",
      brandName: "Beauty of Joseon",
      rating: 5,
      date: "Oct 30, 2026",
      title: "Zero white cast, feels like a luxury moisturizer",
      comment: "Best sunscreen I've ever owned. Doesn't pill under makeup and leaves a gorgeous dewy glow.",
      verified: true
    }
  ],

  // Editorial Beauty Edits
  beautyEdits: [
    {
      id: "edit-1",
      title: "The Glass Skin Masterclass: 5-Step Korean Formulary Routine",
      tagline: "K-Beauty Deep Dive",
      readTime: "4 Min Read",
      img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "edit-2",
      title: "Deciphering Active Acids: When to Choose BHA vs AHA vs PHA",
      tagline: "Dermatological Science",
      readTime: "6 Min Read",
      img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "edit-3",
      title: "The Ceramide Shield: How to Repair a Compromised Moisture Mantle",
      tagline: "Barrier Rehabilitation",
      readTime: "5 Min Read",
      img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80"
    }
  ],

  // Customer Testimonials
  customerReviews: [
    {
      quote: "Dear Skin's routine builder prevented me from clashing my active retinol with BHA. My skin has never looked calmer.",
      author: "Priya Sharma",
      skinType: "Sensitive Combination",
      location: "Bengaluru, India"
    },
    {
      quote: "The brand authenticity verification gives me total confidence. The COSRX snail mucin and BoJ sunscreen are 100% genuine.",
      author: "Meera Nair",
      skinType: "Dehydrated Dry",
      location: "Mumbai, India"
    },
    {
      quote: "The personalized dossier matched my exact barrier needs. I saw a marked reduction in dark spots within three weeks.",
      author: "Ananya Roy",
      skinType: "Acne-Prone Oily",
      location: "New Delhi, India"
    }
  ],

  // Journal Articles
  journalArticles: [
    {
      id: "art-1",
      title: "The Molecular Weight Guide to Skincare Layering",
      date: "November 2026",
      category: "Derm Science",
      summary: "Why viscosity matters: applying low-molecular weight essences before high-lipid occlusive moisturizers prevents pilling."
    },
    {
      id: "art-2",
      title: "Centella Asiatica vs Mugwort: Which Herb Wins for Redness?",
      date: "October 2026",
      category: "Hanbang Botanicals",
      summary: "A clinical comparison of madecassoside in tiger grass and artemisia in traditional Korean soothing rituals."
    }
  ],

  // Milestone 3: Verified Ingredient Compatibility Reference Dataset
  ingredientCatalog: [
    {
      id: "retinol",
      name: "Retinol / Retinal (Vitamin A)",
      shortName: "Retinol",
      category: "Cellular Turnover",
      aliases: ["retinol", "retinal", "retinoid", "vitamin a", "bakuchiol"],
      bestTime: "Evening (PM)",
      benefit: "Supports fine line smoothing, texture refinement, and pore renewal.",
      precaution: "May cause dryness or photosensitivity initially; start 2–3 nights weekly and pair with AM SPF 50+."
    },
    {
      id: "bha",
      name: "Salicylic Acid (BHA 2%)",
      shortName: "Salicylic Acid (BHA)",
      category: "Oil-Soluble Exfoliant",
      aliases: ["salicylic", "bha", "beta hydroxy"],
      bestTime: "Morning or Alternate Evening",
      benefit: "Decongests oil-filled pores and reduces blackheads and breakouts.",
      precaution: "Low-pH exfoliant (~3.5); overuse alongside other strong acids or retinoids can compromise your barrier."
    },
    {
      id: "aha",
      name: "Glycolic / Lactic Acid (AHA)",
      shortName: "Glycolic / Lactic (AHA)",
      category: "Water-Soluble Exfoliant",
      aliases: ["glycolic", "lactic", "mandelic", "aha", "alpha hydroxy"],
      bestTime: "Evening (2–3x / week)",
      benefit: "Smooths surface dullness, uneven tone, and flaky texture.",
      precaution: "Increases sun sensitivity; avoid stacking with BHA or retinoids on the same night if reactive."
    },
    {
      id: "vitc",
      name: "L-Ascorbic Acid (Vitamin C)",
      shortName: "Vitamin C (L-Ascorbic)",
      category: "Antioxidant & Brightening",
      aliases: ["vitamin c", "l-ascorbic", "ascorbic acid", "ethyl ascorbic"],
      bestTime: "Morning (AM under SPF)",
      benefit: "Neutralizes free radicals, brightens dullness, and targets dark spots.",
      precaution: "Low-pH formulas can tingle on sensitized barriers; separate from benzoyl peroxide and high-strength acids."
    },
    {
      id: "niacinamide",
      name: "Niacinamide (Vitamin B3)",
      shortName: "Niacinamide",
      category: "Sebum & Barrier Balance",
      aliases: ["niacinamide", "vitamin b3", "zinc"],
      bestTime: "AM & PM",
      benefit: "Balances visible oil, refines pore appearance, and supports ceramide production.",
      precaution: "Well-tolerated for most skin types; very high percentages (>10%) may occasionally cause warmth in sensitive skin."
    },
    {
      id: "benzoyl-peroxide",
      name: "Benzoyl Peroxide (BPO)",
      shortName: "Benzoyl Peroxide",
      category: "Acne Targeted Care",
      aliases: ["benzoyl peroxide", "bpo", "acne spot"],
      bestTime: "Morning (Cleanse / Spot)",
      benefit: "Reduces acne-causing surface bacteria and active blemishes.",
      precaution: "Strong oxidizing agent; can bleach fabrics and degrade unencapsulated retinol or L-ascorbic acid when layered."
    },
    {
      id: "azelaic",
      name: "Azelaic Acid",
      shortName: "Azelaic Acid",
      category: "Tone & Redness Care",
      aliases: ["azelaic", "rosacea", "post acne"],
      bestTime: "AM or PM",
      benefit: "Calms visible redness, clarifies congested pores, and fades post-blemish marks.",
      precaution: "Mild itch/tingle can occur on damp skin; apply after cleansing once skin is fully dry."
    },
    {
      id: "hyaluronic",
      name: "Hyaluronic Acid (Multi-Molecular)",
      shortName: "Hyaluronic Acid",
      category: "Humectant Hydration",
      aliases: ["hyaluronic", "sodium hyaluronate", "blue hyaluronic", "humectant"],
      bestTime: "AM & PM (on damp skin)",
      benefit: "Binds surface water to plump dehydration lines and soften tightness.",
      precaution: "Seal with an emollient moisturizer in dry climates so moisture stays locked in."
    },
    {
      id: "ceramides",
      name: "Ceramides Complex (NP, AP, EOP)",
      shortName: "Ceramides",
      category: "Barrier Lipid Restorer",
      aliases: ["ceramide", "ceramides", "cholesterol", "barrier lipids"],
      bestTime: "AM & PM",
      benefit: "Replenishes intercellular skin lipids to mend weakened moisture barriers.",
      precaution: "Universally compatible across skincare routines; an ideal buffer with retinoids and exfoliants."
    },
    {
      id: "centella",
      name: "Centella Asiatica (Cica)",
      shortName: "Centella Asiatica",
      category: "Soothing Botanical",
      aliases: ["centella", "cica", "madecassoside", "tiger grass"],
      bestTime: "AM & PM",
      benefit: "Calms reactive redness, heat, and post-exfoliation irritation.",
      precaution: "Gentle botanical suitable for sensitive skin; always patch-test if allergic to plant extracts."
    },
    {
      id: "peptides",
      name: "Signal & Copper Peptides",
      shortName: "Peptides",
      category: "Firmness & Elasticity",
      aliases: ["peptide", "peptides", "copper peptide", "matrixyl"],
      bestTime: "AM or PM",
      benefit: "Supports skin bounce, smoothness, and hydration signaling.",
      precaution: "Strong direct acids and pure low-pH L-ascorbic acid may reduce peptide stability (especially copper peptides) if layered immediately."
    },
    {
      id: "snail",
      name: "Snail Secretion Filtrate",
      shortName: "Snail Mucin",
      category: "Reparative Essence",
      aliases: ["snail", "snail mucin", "secretion filtrate"],
      bestTime: "AM & PM",
      benefit: "Delivers cushioned slip, deep bounce hydration, and recovery comfort.",
      precaution: "Layers cleanly under almost all actives; individuals with dust-mite/shellfish cross-allergies should patch-test first."
    }
  ],

  compatibilityRules: [
    {
      pair: ["retinol", "bha"],
      level: "caution",
      label: "Alternate Usage Recommended",
      summary: "Combining retinoids with leave-on Salicylic Acid (BHA) in one routine elevates dryness and over-exfoliation risk.",
      guidance: "Alternate evenings (e.g., BHA Mon/Thu, Retinoid Tue/Fri) or apply BHA in the AM and retinoid at night with barrier ceramides."
    },
    {
      pair: ["retinol", "aha"],
      level: "caution",
      label: "Alternate Usage Recommended",
      summary: "Stacking direct AHAs (Glycolic/Lactic) with Vitamin A retinoids increases stinging, flaking, and moisture barrier stress.",
      guidance: "Use AHAs and retinoids on separate nights rather than the same session, and prioritize daily broad-spectrum SPF."
    },
    {
      pair: ["retinol", "benzoyl-peroxide"],
      level: "caution",
      label: "Separate AM & PM",
      summary: "Benzoyl Peroxide can oxidize standard retinol on contact, decreasing potency while compounding dryness.",
      guidance: "Keep Benzoyl Peroxide in your morning wash or spot care and apply Retinol exclusively in the evening."
    },
    {
      pair: ["retinol", "vitc"],
      level: "caution",
      label: "Best Split AM / PM",
      summary: "Low-pH pure L-Ascorbic Acid and Retinol operate at different pH optima and may irritate sensitive skin when layered together.",
      guidance: "Apply Vitamin C in the morning underneath sunscreen for antioxidant defense, and save Retinol for nighttime repair."
    },
    {
      pair: ["bha", "aha"],
      level: "caution",
      label: "Risk of Over-Exfoliation",
      summary: "Layering separate high-strength BHA and AHA formulas in one routine can strip surface lipids unless pre-blended in one tested product.",
      guidance: "Alternate days between BHA and AHA treatments and monitor for tightness or redness."
    },
    {
      pair: ["bha", "vitc"],
      level: "caution",
      label: "Acid Sensitivity Caution",
      summary: "Combining low-pH L-Ascorbic Acid and 2% Salicylic Acid together increases total acidity on the stratum corneum.",
      guidance: "Apply Vitamin C in the AM and BHA in the PM to get both benefits comfortably."
    },
    {
      pair: ["aha", "vitc"],
      level: "caution",
      label: "Acid Sensitivity Caution",
      summary: "Multiple low-pH acids in one step can trigger stinging on dry or reactive skin barriers.",
      guidance: "Split Vitamin C to AM and AHA exfoliants to alternate PM evenings."
    },
    {
      pair: ["benzoyl-peroxide", "vitc"],
      level: "caution",
      label: "Avoid Layering Together",
      summary: "As an oxidizing agent, Benzoyl Peroxide destabilizes L-Ascorbic Acid when applied simultaneously, diminishing Vitamin C benefits.",
      guidance: "Use Benzoyl Peroxide on alternate days or separate washes so Vitamin C stays potent."
    },
    {
      pair: ["peptides", "aha"],
      level: "caution",
      label: "Lower pH Reduces Peptide Stability",
      summary: "Direct acidic exfoliants (AHA) can interfere with delicate peptide bonds—particularly copper peptides—if applied immediately together.",
      guidance: "Use peptides in the AM (or alternate nights) and keep direct AHAs in separate evening sessions."
    },
    {
      pair: ["peptides", "bha"],
      level: "caution",
      label: "Wait Between Layers or Split Time",
      summary: "Low-pH Salicylic Acid may lower peptide efficiency if applied back-to-back on bare skin.",
      guidance: "Use BHA in alternate routines or wait 15–20 minutes after exfoliation before applying peptide serums."
    },
    {
      pair: ["peptides", "vitc"],
      level: "caution",
      label: "Mind pH for Copper Peptides",
      summary: "Pure low-pH L-Ascorbic Acid can oxidize or destabilize copper-based peptides when mixed on the skin.",
      guidance: "Apply Vitamin C in the morning and peptide formulations in the evening (non-copper signal peptides may be better tolerated if spaced 10–15 mins apart)."
    },
    {
      pair: ["vitc", "niacinamide"],
      level: "note",
      label: "Generally Compatible (Wait Note)",
      summary: "Modern stabilized formulations work well together, though layering pure low-pH Vitamin C directly under high-strength Niacinamide can cause brief warmth/flushing in reactive skin.",
      guidance: "Allow Vitamin C to absorb for 1–2 minutes before Niacinamide, or use Niacinamide in your PM routine if redness appears."
    },
    {
      pair: ["benzoyl-peroxide", "bha"],
      level: "caution",
      label: "Dryness Caution",
      summary: "Both actives reduce oil and exfoliate/dry blemishes; using leave-on layers of both together increases peeling risk.",
      guidance: "Use only one acne active per session unless specifically directed otherwise, and buffer with non-comedogenic ceramides."
    }
  ],

  layeringGuide: {
    am: [
      { order: 1, role: "Cleanser", texture: "Water / Gel", tip: "Start with a lukewarm 30–60s cleanse to refresh overnight oils without stripping." },
      { order: 2, role: "Toner / Essence", texture: "Liquid Hydration", tip: "Press onto slightly damp skin to rebalance pH and prime absorption." },
      { order: 3, role: "Targeted Serum", texture: "Light Water / Antioxidant", tip: "Layer water-based Vitamin C or Niacinamide from thinnest to thickest." },
      { order: 4, role: "Eye & Moisturizing Seal", texture: "Lotion / Cream", tip: "Tap eye cream gently, then seal active serums with a barrier moisturizer." },
      { order: 5, role: "Sunscreen (SPF)", texture: "UV Shield (Final Step)", tip: "Always finish your AM routine with a 2-finger length of broad-spectrum SPF 50+." }
    ],
    pm: [
      { order: 1, role: "Cleanser", texture: "Oil / Milk / Gentle Gel", tip: "Melt sunscreen, pollution, and excess sebum thoroughly for 60–90 seconds." },
      { order: 2, role: "Toner / Exfoliant", texture: "Watery Treatment", tip: "Apply exfoliating toners (BHA/AHA) sparingly on dry skin 2–3x weekly; soothing toners daily." },
      { order: 3, role: "Active Serum", texture: "Concentrated Emulsion", tip: "Target overnight repair with Snail Mucin, Viniferine, Niacinamide, or gentle Retinoids." },
      { order: 4, role: "Barrier Moisturizer", texture: "Rich Cream", tip: "Lock in hydration and buffer active treatments with multi-ceramides." },
      { order: 5, role: "Eye & Lip Recovery", texture: "Targeted Balm", tip: "Finish with peptide eye cream and an overnight lip mask to seal moisture." }
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = GLOWORA_DATA;
}
