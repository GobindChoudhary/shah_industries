import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import { connectDB, createProduct, getProducts, deleteProduct } from './dataStore.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');

const sampleProducts = [
  {
    name: "Kashmiri Gold Teak Veneer",
    sku: "SH-VEN-TK01",
    category: "Veneers",
    description: "Handcrafted using the finest Teak logs harvested sustainably from the lower Himalayan foothills. Every veneer sheet is sliced to perfection, offering a warm golden grain pattern that symbolizes sheer luxury and heritage craftsmanship. Designed for high-end residential paneling and premium furniture.",
    thickness: ["3.5mm", "4mm", "6mm"],
    sizes: ["8x4 ft", "10x4 ft"],
    features: [
      "Naturally durable wood grain",
      "Authentic natural wood scent & feel",
      "Termite resistant outer sapwood",
      "Splice-free seamless sheets"
    ],
    advantages: [
      "Stunning high-end luxury appeal",
      "Easy polishing with polyurethane or melamine",
      "Uniform moisture distribution prevents warping",
      "Increases structural rigidity of underlying boards"
    ],
    applications: [
      "Luxury Wall Panels",
      "Premium Living Room Credenzas",
      "Executive Office Desks",
      "Main Entrance Doors"
    ],
    images: {
      board: "https://images.unsplash.com/photo-1541123437800-1bb1317babca?auto=format&fit=crop&w=800&q=80", // Raw wood stack
      texture: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80", // Teak grain close up
      livingRoom: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80", // Living room paneling
      bedroom: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80", // Bedroom headboard
      kitchen: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80", // Kitchen luxury cabinets
      wardrobe: "https://images.unsplash.com/photo-1558882224-cca166733360?auto=format&fit=crop&w=800&q=80", // Wardrobe walkin
      office: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80" // Boardroom table
    },
    specifications: new Map([
      ["Species Type", "Tectona Grandis"],
      ["Origin Country", "India (Kashmir Region)"],
      ["Moisture Content", "8% - 11%"],
      ["Formaldehyde Emission", "E1 Grade (Eco-friendly)"]
    ]),
    isFeatured: true
  },
  {
    name: "Royal Crown Walnut Veneer",
    sku: "SH-VEN-WN02",
    category: "Veneers",
    description: "Deep, chocolatey, and beautifully complex. Our Royal Crown Walnut Veneer captures the dark, dramatic aesthetics preferred by contemporary luxury architects. Crafted from select timber, it features elegant crown cathedral grain patterns that make a bold statement in living spaces.",
    thickness: ["4mm", "6mm"],
    sizes: ["8x4 ft"],
    features: [
      "Rich natural chocolate hues",
      "High density grain structure",
      "Eco-sourced wood species",
      "Excellent paint & stain intake"
    ],
    advantages: [
      "Ideal for premium dark-themed layouts",
      "Scratch-resistant natural structure",
      "Provides unmatched character with open grain matte finishes"
    ],
    applications: [
      "Master Bedroom Bed Backdrops",
      "TV Consoles & Accent Units",
      "Fine Dining Table Surfaces",
      "Five-star Hotel Lobbies"
    ],
    images: {
      board: "https://images.unsplash.com/photo-1507908708918-778587c9e563?auto=format&fit=crop&w=800&q=80",
      texture: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
      livingRoom: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
      bedroom: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
      kitchen: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
      wardrobe: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
      office: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80"
    },
    specifications: new Map([
      ["Species Type", "Juglans Regia"],
      ["Origin Country", "India"],
      ["Moisture Content", "9% - 12%"],
      ["Slicing Type", "Crown Cut"]
    ]),
    isFeatured: true
  },
  {
    name: "Titan Shield Marine Plywood (IS:710)",
    sku: "SH-PLY-MR710",
    category: "Plywood",
    description: "Built to survive the toughest elements. Titan Shield Marine Plywood is fully calibrated, boiling-water-proof (BWP) and infused with heavy-duty phenol-formaldehyde resin. Tested under extreme hydro-pressure, it is immune to marine borers, termites, and dry rot, making it the perfect foundation for kitchens and wet environments.",
    thickness: ["6mm", "9mm", "12mm", "16mm", "19mm"],
    sizes: ["8x4 ft", "7x4 ft", "8x3 ft"],
    features: [
      "100% Selected Hardwood Core",
      "Preservative treated under vacuum pressure",
      "Triple heat-press bonding technology",
      "Zero core gaps or overlaps"
    ],
    advantages: [
      "Stands up to 72 hours of continuous boiling water",
      "Structurally rigid with high load bearing indices",
      "Guarantees seamless screw holding capability",
      "Lifetime replacement warranty"
    ],
    applications: [
      "Premium Modular Kitchen Carcasses",
      "Bathroom Vanity Units",
      "Luxury Yacht & Boat Cabins",
      "Outdoor Deck Sub-floors"
    ],
    images: {
      board: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80", // Raw board layout
      texture: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80", // Close plywood veneers
      livingRoom: "https://images.unsplash.com/photo-1618221381711-42ca8ab6e908?auto=format&fit=crop&w=800&q=80",
      bedroom: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=800&q=80",
      kitchen: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
      wardrobe: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80",
      office: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
    },
    specifications: new Map([
      ["Grade Standard", "IS 710 (Marine Quality)"],
      ["Glue Shear Strength", "> 1350 N"],
      ["Specific Gravity", "0.75 to 0.82"],
      ["Preservative Loading", "> 12 kg/m3"]
    ]),
    isFeatured: true
  },
  {
    name: "Bianco Statuario Marble Laminate",
    sku: "SH-LAM-MS03",
    category: "Laminates",
    description: "A gorgeous, high-gloss high-pressure laminate (HPL) displaying the stunning, majestic gray veins of classic Italian Statuario marble. Designed to offer the majestic aesthetics of natural stone without the cold, brittle fragility or high maintenance of real marble.",
    thickness: ["1.0mm", "1.2mm"],
    sizes: ["8x4 ft"],
    features: [
      "Hyper-realistic 4K print resolution",
      "Scratch & impact resistant surface coat",
      "Anti-fingerprint, matte-touch options",
      "Color-fast UV protection"
    ],
    advantages: [
      "Stunning aesthetic upgrade for luxury countertops and backsplashes",
      "Fraction of the price & weight of solid marble slabs",
      "Zero porosity - will not stain from turmeric, red wine, or coffee",
      "Wipes clean in seconds"
    ],
    applications: [
      "Kitchen Island Countertops & Panels",
      "Dining Table Liners",
      "TV Feature Walls",
      "Showroom Accent Countertops"
    ],
    images: {
      board: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
      texture: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=80", // Marble vein close up
      livingRoom: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=800&q=80", // Marble living room
      bedroom: "https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=800&q=80",
      kitchen: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=800&q=80", // Marble kitchen island
      wardrobe: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
      office: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80"
    },
    specifications: new Map([
      ["Material Composition", "Kraft Paper with Melamine Resin"],
      ["Finish Type", "High Gloss & Matte Texture"],
      ["Bending Radius", "Post-forming up to 8mm"],
      ["Stain Resistance", "Excellent (Grade 5)"]
    ]),
    isFeatured: true
  },
  {
    name: "Carbon Ash Super-Matte Laminate",
    sku: "SH-LAM-CA04",
    category: "Laminates",
    description: "An elegant, velvet-touch, deep charcoal grey laminate that absorbs light and completely prevents fingerprints. This premium finish brings sophisticated minimalism to wardrobe doors, modern office partitions, and kitchen cabinetry, blending beautifully with metallic accents.",
    thickness: ["1.0mm"],
    sizes: ["8x4 ft"],
    features: [
      "Zero-reflectance ultra-matte technology",
      "Thermal self-healing for minor micro-scratches",
      "Anti-bacterial hygienic treatment",
      "Soft-touch velvet finish"
    ],
    advantages: [
      "Absolutely no fingerprints, even with dirty hands",
      "Luxurious premium matte tactile experience",
      "Resistant to high dry heat (up to 180°C)"
    ],
    applications: [
      "Contemporary Kitchen Cabinets",
      "Full-height Wardrobe Shutters",
      "Corporate Office Cubicle Partitions",
      "Bespoke Writing Desks"
    ],
    images: {
      board: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=800&q=80",
      texture: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
      livingRoom: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      bedroom: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80",
      kitchen: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80",
      wardrobe: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80",
      office: "https://images.unsplash.com/photo-1497215842964-222b430db094?auto=format&fit=crop&w=800&q=80"
    },
    specifications: new Map([
      ["Material Standard", "EN 438 Compliant"],
      ["Light Fastness", "Xenon Arc Test > 6"],
      ["Scratch Resistance", "4N force rating"],
      ["Antistatic Property", "Yes"]
    ]),
    isFeatured: false
  },
  {
    name: "HDMR Ultra-Pro Density Board",
    sku: "SH-HDM-UP18",
    category: "HDMR",
    description: "Designed for heavy-duty structural interiors, our High-Density High-Moisture Resistance (HDMR) boards represent the next generation of wood alternatives. Created with selected hardwood fibers compressed under immense pressure with specific waterproof glue, it outclasses traditional plywood in routing capability and MDF in water resistance.",
    thickness: ["12mm", "16mm", "18mm"],
    sizes: ["8x4 ft"],
    features: [
      "Ultra-high density (> 850 kg/m3)",
      "High moisture resistance with low swell rate",
      "Exceptional route-ability (ideal for CNC work)",
      "100% Eco-friendly agricultural wood fibers"
    ],
    advantages: [
      "Performs flawlessly in highly humid areas like Kashmir",
      "No cracking, chipping, or splitting during complex router cutting",
      "Completely flat surface ensures seamless laminate application",
      "Borer and termite proof"
    ],
    applications: [
      "CNC Jali Work & Partition Screens",
      "Kitchen Carcasses & Shutters",
      "Decorative Wall Panels & Pillars",
      "Wardrobe Box Frames"
    ],
    images: {
      board: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80",
      texture: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80",
      livingRoom: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
      bedroom: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80",
      kitchen: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      wardrobe: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
      office: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
    },
    specifications: new Map([
      ["Board Density", "870 kg/m3"],
      ["Thickness Swelling (24hr)", "< 5%"],
      ["Internal Bond Strength", "1.2 N/mm2"],
      ["Modulus of Rupture", "38 N/mm2"]
    ]),
    isFeatured: true
  },
  {
    name: "Architectural Exterior MDF Board",
    sku: "SH-MDF-EX12",
    category: "MDF",
    description: "A premium Medium Density Fiberboard engineered specifically for CNC milling, architectural screens, and internal doors. Features a perfectly homogenous density gradient, ensuring that both the core and surfaces behave uniformly under paint, lacquer, or laminate overlay.",
    thickness: ["8mm", "11mm", "12mm", "15mm", "17mm", "18mm", "25mm"],
    sizes: ["8x4 ft", "8x6 ft"],
    features: [
      "Super-fine fiber structure",
      "Ultra-flat polished surfaces",
      "Very low formaldehyde emission",
      "Optimized for high-speed CNC router speeds"
    ],
    advantages: [
      "Requires minimal sanding before lacquer application",
      "Uniform swelling behavior across length and breadth",
      "Excellent screw-holding capacity on edges and faces"
    ],
    applications: [
      "Intricately Routed CNC Panels & Screens",
      "Internal Flush Doors",
      "Commercial Shelving & Displays",
      "Exhibition Booth Backdrops"
    ],
    images: {
      board: "https://images.unsplash.com/photo-1507908708918-778587c9e563?auto=format&fit=crop&w=800&q=80",
      texture: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
      livingRoom: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
      bedroom: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
      kitchen: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
      wardrobe: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
      office: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80"
    },
    specifications: new Map([
      ["Density Range", "720 - 750 kg/m3"],
      ["Standard Code", "IS 12406 Certified"],
      ["Bending Strength", "30 N/mm2"],
      ["Moisture Expansion", "0.2% max"]
    ]),
    isFeatured: false
  },
  {
    name: "Eco-Shield PVC Foam Board",
    sku: "SH-PVC-FB15",
    category: "PVC Boards",
    description: "100% waterproof, lead-free, and corrosion-resistant. Eco-Shield PVC Foam Boards are highly recommended for applications prone to permanent moisture or chemical exposure. With a hard, glossy surface, they do not require laminates or paint to look professional.",
    thickness: ["12mm", "15mm", "18mm", "20mm"],
    sizes: ["8x4 ft"],
    features: [
      "Zero wood content (100% PVC polymer)",
      "Naturally immune to moisture, rot, and fungi",
      "Fire-retardant self-extinguishing properties",
      "Acid and alkali corrosion resistant"
    ],
    advantages: [
      "Will never swell, warp, or split even when fully submerged in water",
      "Eco-friendly, recyclable, non-toxic formulation",
      "Extremely lightweight compared to wood, reducing cabinet weights",
      "Can be nailed, sawed, drilled, and glued just like wood"
    ],
    applications: [
      "Wet Kitchen Sink Under-Cabinets",
      "Bathroom Vanity Structures",
      "Outdoor Signboards & Exhibition Displays",
      "Chemical Lab Cabinetry"
    ],
    images: {
      board: "https://images.unsplash.com/photo-1541123437800-1bb1317babca?auto=format&fit=crop&w=800&q=80",
      texture: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80",
      livingRoom: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
      bedroom: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80",
      kitchen: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80",
      wardrobe: "https://images.unsplash.com/photo-1558882224-cca166733360?auto=format&fit=crop&w=800&q=80",
      office: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
    },
    specifications: new Map([
      ["Material Standard", "Lead-Free PVC Celuka Board"],
      ["Density Rating", "550 - 600 kg/m3"],
      ["Hardness", "D70 Durometer"],
      ["Water Absorption", "0.5% max"]
    ]),
    isFeatured: false
  }
];

const seedData = async () => {
  try {
    // Connect to database
    console.log('Seeding Database...');
    await connectDB(process.env.MONGODB_URI);

    // If MongoDB connected, we clear Mongoose collections. If not, JSON files are cleared.
    if (mongoose.connection.readyState === 1) {
      console.log('Clearing MongoDB products collection...');
      await mongoose.connection.db.dropCollection('products').catch(() => console.log('Products collection empty.'));
    } else {
      console.log('Clearing local JSON products database...');
      fs.writeFileSync(PRODUCTS_FILE, JSON.stringify([], null, 2), 'utf-8');
    }

    // Insert new products
    for (const p of sampleProducts) {
      // Map to object format since Mongoose Map specs can be stored as normal object in JSON
      const formattedSpecs = {};
      p.specifications.forEach((value, key) => {
        formattedSpecs[key] = value;
      });

      const productToInsert = {
        ...p,
        specifications: formattedSpecs
      };

      await createProduct(productToInsert);
      console.log(`✅ Seeded product: ${p.name}`);
    }

    console.log('🎉 Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedData();
