import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'lumera-elixir-supreme',
    name: 'L’Élixir Céleste Multi-Active Serum',
    frenchTitle: 'Sérum Régénérant aux Cellules Souches d’Edelweiss',
    category: 'Serums',
    price: 138,
    originalPrice: 165,
    rating: 4.95,
    reviewCount: 428,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1608248597359-3329007f3c19?auto=format&fit=crop&w=1000&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1608248597359-3329007f3c19?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=85'
    ],
    badge: 'Bestseller',
    shortDescription: 'Potent cellular rejuvenating concentrate infused with Alpine Edelweiss stem cells and triple-molecular hyaluronic acid.',
    fullDescription: 'Our signature masterpiece. L’Élixir Céleste combines ultra-purified bio-fermented marine polysaccharides with hand-harvested Swiss Alpine Edelweiss stem cells. Formulated to penetrate multi-depth epidermal layers, it visibly firms contours, restores cellular elasticity, and imparts an ethereal, lit-from-within Parisian glow within 14 days.',
    ritualStep: 'Step 3: Core Correction (Morning & Evening)',
    skinType: 'All Skin Types',
    texture: 'Featherlight Cashmere Serum',
    volume: '30ml / 1.0 fl oz',
    sizes: [
      { label: 'Travel Size', volume: '15ml', priceMultiplier: 0.6 },
      { label: 'Standard Ritual', volume: '30ml', priceMultiplier: 1.0 },
      { label: 'Grand Atelier Refill', volume: '50ml', priceMultiplier: 1.55 }
    ],
    keyBenefits: [
      'Increases collagen synthesis by up to 218% in clinical vitro tests',
      'Visibly reduces fine lines, dehydration creases, and tonal unevenness',
      'Multi-depth hydration matrix locks moisture for 72 continuous hours',
      'Bio-shield defends against environmental blue light and micro-particulates'
    ],
    ingredients: [
      { name: 'Alpine Edelweiss Stem Cells', source: 'Valais Alps, Switzerland', benefit: 'Neutralizes free radicals and restores skin architecture.' },
      { name: 'Triple-Weight Hyaluronic Acid', source: 'Bio-Fermentation', benefit: 'Deep cellular hydration across all dermal strata.' },
      { name: 'Niacinamide (5% Ultra-Pure)', source: 'Plant-Derived Matrix', benefit: 'Refines pore geometry and unifies complexion tone.' },
      { name: 'Damask Rose Hydrosol', source: 'Grasse, France', benefit: 'Soothes micro-inflammation with delicate aromatic serenity.' }
    ],
    fullIngredientsList: 'Rosa Damascena Flower Water*, Aqua (Water), Glycerin, Leontopodium Alpinum (Edelweiss) Meristem Cell Culture, Niacinamide, Sodium Hyaluronate (Multi-Molecular Weight), Hydrolyzed Marine Collagen, Squalane, Camellia Sinensis (White Tea) Leaf Extract*, Bakuchiol, Tocopherol (Vitamin E), Xanthan Gum, Pelargonium Graveolens Flower Oil, Phenethyl Alcohol. *Certified Organic French Farming.',
    howToUse: 'Dispense 3–4 drops onto freshly misted skin using the precision gold pipette. Gently press between warmed palms and sweep upwards along jawline, cheekbones, and décolletage in circular lymphatic motions.',
    clinicalResults: [
      { metric: '98%', description: 'Reported immediate luminous radiance and deep hydration surge' },
      { metric: '94%', description: 'Observed noticeable improvement in skin firmness and fine line smoothing in 14 days' },
      { metric: '100%', description: 'Experienced zero sensitivity or redness on delicate skin barriers' }
    ],
    isFeatured: true,
    inStock: true
  },
  {
    id: 'lumera-creme-de-soie',
    name: 'Crème de Soie Radiance Moisturizer',
    frenchTitle: 'Soin Hydratant Velouté aux Peptides Végétaux',
    category: 'Moisturizers',
    price: 145,
    originalPrice: 175,
    rating: 4.98,
    reviewCount: 389,
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85'
    ],
    badge: 'Award Winner',
    shortDescription: 'Sumptuous lipid-restorative botanical cream that seals vital moisture and confers a dewy satin finish.',
    fullDescription: 'Sculpted like liquid silk, Crème de Soie is an opulent emulsion engineered with five essential botanical ceramides, cold-pressed French olive squalane, and white truffle extract. It re-densifies depleted skin barriers while providing an invisible cushion of protection against dry indoor air and weather extremes.',
    ritualStep: 'Step 4: Moisture Seal & Barrier Defense',
    skinType: 'Dry & Sensitive',
    texture: 'Decadent Whipped Satin Emulsion',
    volume: '50ml / 1.7 fl oz',
    sizes: [
      { label: 'Standard Pot', volume: '50ml', priceMultiplier: 1.0 },
      { label: 'Grand Salon Luxury', volume: '100ml', priceMultiplier: 1.75 }
    ],
    keyBenefits: [
      'Fortifies moisture barrier lipids by 89% in under 3 hours',
      'Instantly relieves tightness, flaking, and environmental stress',
      'Creates a flawless, non-greasy canvas for radiant makeup application',
      'Enriched with potent bio-mimetic peptides for natural elasticity'
    ],
    ingredients: [
      { name: 'Alba White Truffle Extract', source: 'Piedmont & Provence', benefit: 'Rare bio-enzymes accelerate overnight skin renewal.' },
      { name: 'Cold-Pressed Botanical Ceramides (1, 3, 6-II)', source: 'Bio-Lipids', benefit: 'Reconstructs cellular mortar and shields against moisture evaporation.' },
      { name: 'Pure French Squalane', source: 'Provence Olives', benefit: 'Mimics natural sebum for instant, weightless absorption.' },
      { name: 'Centella Asiatica (Cica) Ferment', source: 'Organic Harvest', benefit: 'Calms redness and accelerates tissue regeneration.' }
    ],
    fullIngredientsList: 'Aqua, Butyrospermum Parkii (Shea) Butter*, Squalane (Olive Derived), Caprylic/Capric Triglyceride, Tuber Magnatum (White Truffle) Extract, Ceramide NP, Ceramide AP, Ceramide EOP, Phytosphingosine, Cholesterol, Centella Asiatica Leaf Ferment Filtrate, Simmondsia Chinensis (Jojoba) Seed Oil*, Cetearyl Olivate, Sorbitan Olivate, Sodium Hyaluronate, Frankincense Resin Oil. *Organic Cultivation.',
    howToUse: 'Warm a pearl-sized amount between fingertips to activate botanical lipids. Gently massage upward from collarbone to forehead using sculpted upward strokes.',
    clinicalResults: [
      { metric: '99%', description: 'Noticed immediate comfort and long-lasting non-greasy velvety hydration' },
      { metric: '96%', description: 'Saw significant reduction in dryness and irritation within 7 days' },
      { metric: '92%', description: 'Reported firmer, visibly plumped and glowing skin texture' }
    ],
    isFeatured: true,
    inStock: true
  },
  {
    id: 'lumera-purifying-cleanser',
    name: 'Nectar de Rose Gentle Melting Cleanser',
    frenchTitle: 'Huile Nettoyante Fondante à la Rose de Mai',
    category: 'Cleansers',
    price: 68,
    originalPrice: 82,
    rating: 4.91,
    reviewCount: 265,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1000&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=85'
    ],
    badge: 'Organic Alchemy',
    shortDescription: 'Gel-to-milk luxurious purifying cleanser that gently dissolves waterproof makeup and impurities without stripping.',
    fullDescription: 'Infused with thousands of hand-picked May Rose petals distilled in Grasse, this sensorial gel oil melts upon contact with skin. As water is introduced, it transforms into an ethereal milky emulsion, effortlessly lifting away stubborn sunscreen, pollution, and urban impurities while leaving the lipid barrier supple, balanced, and petal-soft.',
    ritualStep: 'Step 1: Botanical Cleansing Purification',
    skinType: 'All Skin Types',
    texture: 'Silken Gel-to-Milk Nectar',
    volume: '150ml / 5.1 fl oz',
    sizes: [
      { label: 'Travel Flacon', volume: '75ml', priceMultiplier: 0.65 },
      { label: 'Full Size Flacon', volume: '150ml', priceMultiplier: 1.0 },
      { label: 'Duo Atelier Set', volume: '300ml', priceMultiplier: 1.75 }
    ],
    keyBenefits: [
      'Dissolves 99.8% of daily pollution particles and waterproof cosmetics',
      'Maintains natural skin microbiome and pH 5.5 acidic mantle balance',
      'Leaves zero greasy residue, only a soft, glowing canvas',
      'Sensorial natural aromatherapeutic May Rose and Roman Chamomile essence'
    ],
    ingredients: [
      { name: 'Rose de Mai Infusion', source: 'Grasse, Côte d’Azur', benefit: 'Clarifies skin tone and imparts natural anti-inflammatory radiance.' },
      { name: 'Golden Jojoba Cold-Pressed Oil', source: 'Organic Arid Groves', benefit: 'Dissolves sebum buildup while nurturing delicate pores.' },
      { name: 'Fermented Oat Beta-Glucan', source: 'Bio-Culture', benefit: 'Hydrates and calms skin during cleansing.' }
    ],
    fullIngredientsList: 'Helianthus Annuus Seed Oil*, Polyglyceryl-4 Oleate, Rosa Centifolia (Rose de Mai) Flower Extract*, Simmondsia Chinensis Seed Oil*, Camellia Oleifera Seed Oil*, Tocopherol, Bisabolol, Anthemis Nobilis (Chamomile) Flower Oil. *Certified Biodynamic.',
    howToUse: 'Massage 2–3 pumps onto dry face with slow, sweeping circles. Splash with lukewarm water to create a soothing milk, then rinse with the complimentary organic linen cloth.',
    clinicalResults: [
      { metric: '100%', description: 'Agreed makeup and impurities were thoroughly removed in one step' },
      { metric: '97%', description: 'Reported skin felt immediately softer, hydrated, and calm' }
    ],
    isFeatured: true,
    inStock: true
  },
  {
    id: 'lumera-bakuchiol-botanical-infusion',
    name: 'Huile Divine Youth Recovery Oil',
    frenchTitle: 'Huile Précieuse de Nuit au Bakuchiol & Rose Musquée',
    category: 'Face Care',
    price: 124,
    originalPrice: 150,
    rating: 4.97,
    reviewCount: 312,
    image: 'https://images.unsplash.com/photo-1608248597359-3329007f3c19?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1000&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1608248597359-3329007f3c19?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=85'
    ],
    badge: 'New',
    shortDescription: 'Golden nocturnal elixir with 2% natural plant-derived Bakuchiol, cold-pressed Chilean Rosehip, and Blue Tansy.',
    fullDescription: 'A pure nocturnal transformation. Huile Divine harness the miraculous powers of Ayurvedic Babchi seeds (natural Bakuchiol) to match retinol efficacy without irritation or photosensitivity. Combined with Moroccan Argan and Blue Tansy, this fast-absorbing golden oil regenerates skin matrix overnight, ensuring you wake to luminous, rested, and replenished perfection.',
    ritualStep: 'Step 5: Evening Alchemy & Cellular Nourishment',
    skinType: 'Mature & Dull',
    texture: 'Dry Golden Radiance Oil',
    volume: '30ml / 1.0 fl oz',
    sizes: [
      { label: 'Standard Flacon', volume: '30ml', priceMultiplier: 1.0 },
      { label: 'Deluxe Flacon', volume: '50ml', priceMultiplier: 1.5 }
    ],
    keyBenefits: [
      'Boosts cellular renewal speed equivalent to traditional retinol',
      'Zero redness, peeling, dryness, or sun sensitivity',
      'Deeply nourishes with rare Omega 3, 6, 7 & 9 fatty acids',
      'Infused with calming Moroccan Blue Tansy for midnight serenity'
    ],
    ingredients: [
      { name: 'Pure Bakuchiol (2% Clinical Grade)', source: 'Babchi Seeds', benefit: 'Smooths wrinkles and firms matrix without retinol redness.' },
      { name: 'Chilean Wild Rosehip Seed Oil', source: 'Andes Mountains', benefit: 'Packed with trans-retinoic acid and bright Vitamin C.' },
      { name: 'Moroccan Blue Tansy', source: 'Atlas Mountains', benefit: 'Potent chamazulene calms inflammation and redness.' }
    ],
    fullIngredientsList: 'Rosa Canina (Rosehip) Seed Oil*, Squalane, Bakuchiol, Argania Spinosa Kernel Oil*, Tanacetum Annuum (Blue Tansy) Flower Oil, Helichrysum Italicum (Immortelle) Extract, Tocopherol, Frankincense Essential Oil. *Cold Pressed Organic.',
    howToUse: 'Warm 2–3 golden drops in hands. Breathe in the calming notes of blue tansy and immortelle. Press into face, neck, and chest as the final step of your night-time ritual.',
    clinicalResults: [
      { metric: '96%', description: 'Awoke with visibly brighter, luminous and rested skin after night one' },
      { metric: '91%', description: 'Observed noticeable wrinkle depth reduction in 4 weeks' }
    ],
    isFeatured: true,
    inStock: true
  },
  {
    id: 'lumera-radiance-eye-contour',
    name: 'Sérum Regard Éclat Eye Contour Matrix',
    frenchTitle: 'Soin Jeunesse Regard aux Peptides et Caféine Verte',
    category: 'Face Care',
    price: 96,
    originalPrice: 115,
    rating: 4.88,
    reviewCount: 194,
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=85'
    ],
    badge: 'Award Winner',
    shortDescription: 'Illuminating, cooling eye cream with green coffee bean caffeine, hexapeptides, and crushed natural mica pearls.',
    fullDescription: 'Awaken the delicate eye area with our targeted bio-peptide contour treatment. Formulated with supercritical extracted Ethiopian green coffee beans, hesperidin bioflavonoids, and light-refracting minerals, it instantly diminishes under-eye puffiness, shadows, and crow’s feet for a lifted, refreshed expression.',
    ritualStep: 'Step 2: Eye Contour Awakening',
    skinType: 'All Skin Types',
    texture: 'Cooling Silk Gel-Cream',
    volume: '15ml / 0.5 fl oz',
    sizes: [
      { label: 'Precision Tube', volume: '15ml', priceMultiplier: 1.0 },
      { label: 'Duo Collector Box', volume: '30ml (2x 15ml)', priceMultiplier: 1.8 }
    ],
    keyBenefits: [
      'Clinically drains stagnant fluid to de-puff eyes within 15 minutes',
      'Brightens dark vascular shadows with bioflavonoids',
      'Firms crepiness and smooths fine expression lines',
      'Cooling ceramic applicator tip delivers gentle lymphatic micro-massage'
    ],
    ingredients: [
      { name: 'Green Coffee Supercritical Caffeine', source: 'Bio-Extracted', benefit: 'Stimulates microcirculation to banish puffiness.' },
      { name: 'Hexapeptide-8 (Argireline)', source: 'Bio-Synthesis', benefit: 'Relaxes micro-contractions that cause crow’s feet.' },
      { name: 'Cornflower Hydrosol', source: 'French Countryside', benefit: 'Celebrated historic remedy for tired, delicate eyes.' }
    ],
    fullIngredientsList: 'Centaurea Cyanus (Cornflower) Water*, Aqua, Squalane, Caffeine, Acetyl Hexapeptide-8, Palmitoyl Tripeptide-5, Escin, Hesperidin Methyl Chalcone, Sodium Hyaluronate, Mica, Titanium Dioxide, Phenoxyethanol (Clean Preservative System). *Organic.',
    howToUse: 'Glide the cooling ceramic tip gently from the inner under-eye corner outwards toward temples. Lightly tap remaining essence with ring finger until absorbed.',
    clinicalResults: [
      { metric: '95%', description: 'Showed measured decrease in under-eye puffiness in 20 minutes' },
      { metric: '93%', description: 'Noticed brighter, well-rested eye contour in 10 days' }
    ],
    isFeatured: false,
    inStock: true
  },
  {
    id: 'lumera-botanical-essence-toner',
    name: 'Eau Botanique Cellular Treatment Mist',
    frenchTitle: 'Lotion Infusée aux Extraits de Pivoine et Nénuphar',
    category: 'Face Care',
    price: 76,
    originalPrice: 90,
    rating: 4.93,
    reviewCount: 240,
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=85'
    ],
    badge: 'Limited Edition',
    shortDescription: 'Cell-energizing micro-fine mist saturated with white peony, water lily, and thermal spring minerals.',
    fullDescription: 'A breath of botanical vitality. Eau Botanique combines ancient volcanic thermal spring water from Auvergne with organic white peony extracts and prebiotic ferment. It immediately primes skin to absorb subsequent serums 300% more effectively while shielding against urban smog.',
    ritualStep: 'Step 2: Hydration Prep & Cellular Priming',
    skinType: 'All Skin Types',
    texture: 'Micro-Fine Luminous Veil Mist',
    volume: '100ml / 3.4 fl oz',
    sizes: [
      { label: 'Travel Atomizer', volume: '50ml', priceMultiplier: 0.65 },
      { label: 'Standard Miron Bottle', volume: '100ml', priceMultiplier: 1.0 },
      { label: 'Refill Carafe', volume: '200ml', priceMultiplier: 1.7 }
    ],
    keyBenefits: [
      'Enhances serum absorption depth by up to 3x',
      'Restores skin surface pH back to optimum 5.5 in seconds',
      'Prebiotic lactobacillus ferment fortifies barrier flora',
      'Can be misted over makeup throughout the day for an instant glass-skin refresh'
    ],
    ingredients: [
      { name: 'White Peony Root Extract', source: 'Loire Valley, France', benefit: 'Clarifies skin and inhibits melanin overproduction.' },
      { name: 'Auvergne Thermal Minerals', source: 'Volcanic Springs', benefit: 'Delivers 15 essential trace elements for cellular strength.' },
      { name: 'French Water Lily Ferment', source: 'Bio-Cultivated', benefit: 'Soothes stress hormones in epidermal nerve endings.' }
    ],
    fullIngredientsList: 'Thermal Aqua, Paeonia Lactiflora (Peony) Root Extract*, Nymphaea Alba (Water Lily) Flower Extract, Lactobacillus Ferment, Glycerin, Sodium PCA, Gluconolactone, Rosa Damascena Extract. *Biodynamic Certification.',
    howToUse: 'Close eyes and hold 20cm from face. Mist 3 generous sweeps across face, neck, and décolleté. Lightly press palms into cheeks to seal hydration.',
    clinicalResults: [
      { metric: '99%', description: 'Experienced instant refreshing moisture and comfort' },
      { metric: '95%', description: 'Noticed improved skin texture and glow throughout the day' }
    ],
    isFeatured: false,
    inStock: true
  },
  {
    id: 'lumera-clarifying-clay-masque',
    name: 'Masque Purifiant Éclat White Truffle Mud',
    frenchTitle: 'Masque Détoxifiant à l’Argile Blanche et Truffe Pure',
    category: 'Cleansers',
    price: 92,
    originalPrice: 110,
    rating: 4.89,
    reviewCount: 178,
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=85'
    ],
    badge: 'Organic Alchemy',
    shortDescription: 'Non-drying French kaolin clay masque enriched with glycolic fruit acids and white truffle enzymes.',
    fullDescription: 'Unlike traditional drying clay masks, Masque Purifiant Éclat delivers non-stripping detoxification. Ultra-pure French white kaolin clay draws out deep follicular impurities while hibiscus-derived AHA fruit acids gently polish dull dead cells, revealing a clarified, porcelain-smooth complexion in 10 blissful minutes.',
    ritualStep: 'Weekly Detox Ritual (1–2 times per week)',
    skinType: 'Combination to Oily',
    texture: 'Creamy Velvety Whipped Clay',
    volume: '75ml / 2.5 fl oz',
    sizes: [
      { label: 'Standard Porcelain Jar', volume: '75ml', priceMultiplier: 1.0 },
      { label: 'Grand Spa Jar', volume: '150ml', priceMultiplier: 1.7 }
    ],
    keyBenefits: [
      'Unclogs and tightens enlarged pores without cracking or drying',
      'Smooths textured skin and fades post-blemish shadows',
      'Soothes active breakouts with wild thyme and lavender',
      'Includes complimentary cruelty-free artisan application brush'
    ],
    ingredients: [
      { name: 'French Kaolin Clay', source: 'Brittany Coast', benefit: 'Absorbs excess sebum and binds heavy urban metals.' },
      { name: 'Hibiscus Flower AHA Acids', source: 'Bio-Organic', benefit: 'Gently exfoliates surface cells without mechanical abrasion.' },
      { name: 'Organic Lavender Oil', source: 'High Provence', benefit: 'Purifies pores and instills profound emotional calm.' }
    ],
    fullIngredientsList: 'Kaolin, Aqua, Glycerin, Butyrospermum Parkii Butter*, Hibiscus Sabdariffa Flower Extract, Tuber Magnatum Extract, Lavandula Angustifolia Oil*, Thymus Vulgaris Leaf Extract, Zinc PCA, Cetearyl Alcohol. *Organic.',
    howToUse: 'Apply a generous, opaque layer to clean skin using the brush. Relax for 10–12 minutes. Moisten with warm water and gently rinse away in circular motions.',
    clinicalResults: [
      { metric: '97%', description: 'Saw visibly clearer pores and refined skin grain after one application' },
      { metric: '94%', description: 'Confirmed skin remained soft, hydrated, and never tight or stripped' }
    ],
    isFeatured: false,
    inStock: true
  },
  {
    id: 'lumera-resurfacing-glycolic-peel',
    name: 'Sérum Renaissance 10% AHA + BHA Glow',
    frenchTitle: 'Peeling Botanique Rénovateur aux Acides de Fruits',
    category: 'Serums',
    price: 118,
    originalPrice: 140,
    rating: 4.96,
    reviewCount: 350,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1608248597359-3329007f3c19?auto=format&fit=crop&w=1000&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1608248597359-3329007f3c19?auto=format&fit=crop&w=1000&q=85'
    ],
    badge: 'Bestseller',
    shortDescription: 'Gentle night-time exfoliating serum with sugar maple AHA, willow bark BHA, and Tasmanian mountain pepper.',
    fullDescription: 'Engineered for those seeking glassy, photo-ready skin without aggressive downtime. Sérum Renaissance combines natural glycolic, lactic, and tartaric fruit acids with liposomal salicylic acid. It dissolves stubborn keratin plugs, dissolves hyperpigmentation, and refines texture while Tasmanian pepper berry soothes any potential tingling.',
    ritualStep: 'Evening Exfoliation (2–3 nights weekly)',
    skinType: 'All Skin Types',
    texture: 'Silken Micro-Gel Fluid',
    volume: '30ml / 1.0 fl oz',
    sizes: [
      { label: 'Standard Bottle', volume: '30ml', priceMultiplier: 1.0 },
      { label: 'Salon Pro Size', volume: '50ml', priceMultiplier: 1.6 }
    ],
    keyBenefits: [
      'Eliminates dullness to unveil luminous baby-soft skin texture',
      'Fades dark spots, sun discoloration, and post-acne marks',
      'Refines congested pores and prevents future breakouts',
      'Buffered with hyaluronic acid to preserve critical skin hydration'
    ],
    ingredients: [
      { name: 'Sugar Maple & Bilberry AHA (8%)', source: 'Organic Harvest', benefit: 'Dissolves dull surface glue and accelerates renewal.' },
      { name: 'White Willow Bark BHA (2%)', source: 'Natural Salicin', benefit: 'Penetrates deep into pores to clear sebum congestion.' },
      { name: 'Tasmanian Pepper Berry', source: 'Alpine Australia', benefit: 'Inhibits inflammatory triggers by 70% during exfoliation.' }
    ],
    fullIngredientsList: 'Aqua, Vaccinium Myrtillus Fruit Extract, Saccharum Officinarum Extract, Citrus Aurantium Dulcis Fruit Extract, Salix Alba Bark Extract, Tasmannia Lanceolata Fruit Extract, Sodium Hyaluronate, Panthenol (Vitamin B5), Allantoin. Clean Chemistry.',
    howToUse: 'Apply 3 drops to clean dry skin at night. Allow to sink in for 2 minutes before following with Crème de Soie or Huile Divine. Always wear SPF during the day.',
    clinicalResults: [
      { metric: '98%', description: 'Noticed significantly smoother, glassy radiance within 3 days' },
      { metric: '92%', description: 'Observed visible fading of stubborn pigmentation spots over 28 days' }
    ],
    isFeatured: true,
    inStock: true
  }
];
