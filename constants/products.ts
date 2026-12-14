export interface Product {
  id: string;
  category: string;
  name: string;
  image: string;
  description: string;
  specs: { [key: string]: string };
  industries: string[];
  badge: string;
  badgeColor: string;
  longDescription?: string;
  price?: string;
  images?: string[];
  features?: string[];
}

export const products: Product[] = [
  {
    id: "filling-1",
    category: "filling",
    name: "Automatic Liquid Filling Machine",
    image: "/im-products/im-2855545201373-1.png",
    images: ["/im-products/im-2855545201373-1.png", "/real-filling-machine.jpeg", "/im-products/im-2855711244488-1.jpg"],
    description: "High-precision fully automatic liquid filling machine with servo-driven piston system. Designed for water, juice, edible oil, chemicals, and pharmaceutical liquids with ±0.5% accuracy.",
    longDescription: "Our Automatic Liquid Filling Machine is engineered for high-speed, high-accuracy liquid packaging operations. Built with a robust SS 304/316 stainless steel frame and servo-driven piston filling mechanism, it delivers consistent fill volumes across every cycle. The machine is PLC-controlled with an HMI touchscreen interface for easy parameter setting and monitoring. Suitable for free-flowing liquids including water, carbonated drinks, juice, cold drinks, edible oil, lubricants, chemicals, disinfectants, and pharmaceutical syrups. It features a no-bottle-no-fill sensor, drip-free nozzle design, and tool-less changeover for quick product switchover. Ideal for small, medium, and large-scale production lines.",
    specs: {
      "Production Capacity": "500 – 5000 BPH",
      "Filling Range": "50 ml – 5000 ml",
      "Filling Accuracy": "±0.5%",
      "No. of Nozzles": "4 / 6 / 8 / 12 / 16 / 24",
      "Power Consumption": "2.2 kW",
      "Body Material": "SS 304 / SS 316",
      "Contact Parts": "SS 316L",
      "Drive System": "Servo Motor + PLC",
      "Air Pressure Required": "4–6 Bar",
      "Machine Dimensions": "1800 × 1200 × 1800 mm (approx.)"
    },
    industries: ["Beverages", "Pharmaceuticals", "Chemicals", "Food & FMCG", "Edible Oil", "Cosmetics"],
    badge: "Best Seller",
    badgeColor: "var(--secondary)",
    features: [
      "Servo-driven piston system for ±0.5% fill accuracy",
      "SS 316L food-grade contact parts",
      "PLC control panel with HMI touchscreen",
      "No bottle – no fill safety sensor",
      "Anti-drip / drip-free filling nozzles",
      "Tool-less changeover for different bottle sizes",
      "Adjustable filling speed and volume",
      "Compact design with easy maintenance access",
      "Compatible with glass, PET, HDPE bottles"
    ]
  },
  {
    id: "filling-2",
    category: "filling",
    name: "Volumetric Piston Filling Machine",
    image: "/im-products/im-2855711244048-1.jpg",
    images: ["/im-products/im-2855711244048-1.jpg", "/real-machine1.jpeg"],
    description: "Robust volumetric piston filling machine built for thick liquids, pastes, creams, sauces, and honey. Delivers precise dose filling with easy volume adjustment and full SS 316 construction.",
    longDescription: "The Volumetric Piston Filling Machine from Shree Ganesh Engimach is specially designed for viscous and semi-viscous products that cannot be handled by gravity or flow-meter fillers. Using a positive displacement piston cylinder mechanism, it accurately measures and dispenses thick products like tomato ketchup, mayonnaise, shampoo, hand sanitizer, ghee, paste, and thick syrups. The machine features adjustable piston stroke for volume control, heated hopper option for temperature-sensitive products, and is available in semi-automatic and fully automatic configurations. Constructed entirely in SS 316 for corrosion resistance and hygiene compliance.",
    specs: {
      "Production Capacity": "200 – 2000 BPH",
      "Filling Range": "20 ml – 2000 ml",
      "Filling Accuracy": "±1%",
      "No. of Heads": "2 / 4 / 6 / 8 / 12 / 16",
      "Power Consumption": "1.5 kW",
      "Body Material": "SS 316",
      "Contact Parts": "SS 316L",
      "Hopper Capacity": "50 – 200 litres (customizable)",
      "Product Viscosity": "Up to 1,00,000 cP",
      "Operation": "Semi-Auto / Fully Automatic"
    },
    industries: ["Food & Condiments", "Cosmetics & Personal Care", "FMCG", "Ayurveda & Herbal", "Dairy"],
    badge: "Heavy Duty",
    badgeColor: "#0891b2",
    features: [
      "Positive displacement piston for thick & viscous liquids",
      "Adjustable fill volume via mechanical stroke adjustment",
      "Wide viscosity range — pastes, creams, gels, sauces",
      "Optional heated jacketed hopper for warm products",
      "Drip-free ball valve nozzle",
      "Quick-release cylinder for easy cleaning",
      "CIP (Clean-in-Place) compatible design",
      "Available in semi-auto and fully automatic configurations"
    ]
  },
  {
    id: "capping-1",
    category: "capping",
    name: "Rotary ROPP Capping Machine",
    image: "/im-products/im-2855711243673-1.jpeg",
    images: ["/im-products/im-2855711243673-1.jpeg", "/im-products/im-2855711241397-2.png", "/im-products/im-2855711240573-1.jpg"],
    description: "Fully automatic rotary ROPP (Roll-On Pilfer Proof) capping machine. Ideal for aluminium screw caps on glass and PET bottles used in liquor, pharma, and beverages industry.",
    longDescription: "The Rotary ROPP Capping Machine is the industry standard for sealing bottles with aluminium roll-on pilfer-proof caps. This machine uses multiple capping heads mounted on a rotating turntable to apply and thread aluminium caps simultaneously at high speed. The pilfer-proof ring formed during capping provides tamper-evidence and consumer safety. Widely used in the liquor (whisky, vodka, rum), wine, mineral water, and pharmaceutical bottle packaging industries. The torque is fully adjustable to suit different cap diameters and materials. Built with heavy-duty SS 304 frame and precision engineering for long service life and minimal maintenance.",
    specs: {
      "Production Capacity": "1000 – 6000 BPH",
      "Cap Type": "ROPP Aluminium Caps",
      "No. of Capping Heads": "3 / 6 / 8",
      "Cap Diameter Range": "18 mm – 38 mm",
      "Torque Control": "Fully Adjustable",
      "Power Consumption": "1.5 kW",
      "Body Material": "SS 304",
      "Drive": "Geared Motor with Variable Speed",
      "Bottle Diameter": "25 – 120 mm",
      "Machine Height": "Adjustable per bottle"
    },
    industries: ["Liquor & Spirits", "Pharmaceuticals", "Beverages", "Mineral Water", "Wine"],
    badge: "Most Popular",
    badgeColor: "var(--primary)",
    features: [
      "High-speed rotary turntable design",
      "ROPP aluminium cap application with pilfer-proof ring",
      "Adjustable torque for consistent seal quality",
      "Multiple head options: 3, 6, 8 heads",
      "Suitable for glass and PET bottles",
      "Variable speed drive for production flexibility",
      "Heavy-duty SS 304 construction",
      "Minimal maintenance with long service life",
      "Tamper-evident seal compliance"
    ]
  },
  {
    id: "capping-2",
    category: "capping",
    name: "Screw Cap Closing Machine",
    image: "/im-products/im-2855711241762-1.jpg",
    images: ["/im-products/im-2855711241762-1.jpg", "/im-products/im-2855711244862-1.jpg"],
    description: "Automatic screw cap closing machine for plastic and metal screw caps on PET, HDPE, and glass bottles. Features torque control, auto-cap feeding hopper, and adjustable chuck system.",
    longDescription: "The Screw Cap Closing Machine is a versatile and reliable solution for applying threaded plastic or metal screw caps to bottles of various sizes. Equipped with an automatic cap sorting and feeding hopper, the machine picks, orients, and applies caps consistently at high speed without manual intervention. The motorized torque-controlled chuck system ensures each cap is applied with the correct tightening force — preventing over-tightening (which can deform the cap) or under-tightening (which causes leakage). Suitable for mineral water, cold drink, ink, engine oil, chemical, edible oil, and FMCG packaging lines.",
    specs: {
      "Production Capacity": "500 – 4000 BPH",
      "Cap Types": "Plastic Screw / Metal Screw",
      "Cap Diameter Range": "20 mm – 100 mm",
      "Torque Control": "Motorized, Adjustable",
      "Power Consumption": "2.2 kW",
      "Body Material": "MS Powder Coated / SS 304",
      "Hopper": "Auto-sort cap feeder",
      "Drive": "Variable Speed Drive (VFD)",
      "Bottle Compatibility": "PET / HDPE / Glass",
      "Operation": "Fully Automatic"
    },
    industries: ["Beverages", "Chemicals", "Edible Oil", "FMCG", "Lubricants", "Personal Care"],
    badge: "Versatile",
    badgeColor: "#059669",
    features: [
      "Auto cap sorting and feeding hopper",
      "Motorized torque-controlled chuck for consistent sealing",
      "Wide cap size range: 20mm to 100mm",
      "Variable speed drive for flexible throughput",
      "Works with plastic and metal screw caps",
      "Compatible with PET, HDPE, and glass bottles",
      "Electronic torque monitoring system",
      "Quick chuck changeover for different cap sizes",
      "Suitable for round, square, and oval bottles"
    ]
  },
  {
    id: "capping-3",
    category: "capping",
    name: "Automatic Single Head Inline Capping Machine",
    image: "/real-machine2.jpeg",
    images: ["/real-machine2.jpeg", "/im-products/im-2855711241762-1.jpg"],
    description: "Fully automatic single head inline capping machine with vibratory bowl cap feeder and conveyor. Applies plastic screw caps on PET and HDPE bottles with consistent torque — ideal for mid-speed production lines.",
    longDescription: "The Automatic Single Head Inline Capping Machine is a compact yet powerful solution for mid-speed bottle capping operations. It comes equipped with a vibratory bowl cap feeder that automatically sorts, orients, and delivers caps to the capping head in a continuous flow. Bottles are conveyed on an inline conveyor and held in position by a star wheel or guide rail while the single motorized capping head applies and tightens the plastic screw cap to the correct torque. The machine is built on a heavy-duty SS 304 frame and can handle round, square, and oval bottles of various sizes with simple changeover. Widely used in mineral water, edible oil, pharma, cosmetics, and FMCG packaging lines where consistent, reliable capping at moderate speeds is required.",
    specs: {
      "Production Capacity": "500 – 2500 BPH",
      "Cap Types": "Plastic Screw Caps (PP / PE)",
      "Cap Diameter Range": "18 mm – 80 mm",
      "Cap Feeder": "Vibratory Bowl Auto-Sorter",
      "Torque Control": "Motorized, Adjustable",
      "Power Consumption": "1.5 kW",
      "Body Material": "SS 304 / MS Powder Coated",
      "Drive": "Variable Speed Drive (VFD)",
      "Bottle Shape": "Round / Square / Oval",
      "Conveyor": "Inline flat belt conveyor"
    },
    industries: ["Mineral Water", "Beverages", "Edible Oil", "Pharmaceuticals", "Cosmetics", "FMCG"],
    badge: "Inline Model",
    badgeColor: "#d97706",
    features: [
      "Vibratory bowl auto-sorter for continuous cap feeding",
      "Single motorized capping head with torque control",
      "Inline flat belt conveyor for smooth bottle flow",
      "Star wheel bottle guide for precise cap placement",
      "Compatible with PP and PE plastic screw caps",
      "Works on round, square, and oval bottles",
      "VFD-controlled variable speed for production flexibility",
      "Compact footprint — ideal for small production spaces",
      "Easy height and torque adjustment for quick changeover"
    ]
  },
  {
    id: "sealing-1",
    category: "sealing",
    name: "Induction Cap Sealing Machine",
    image: "/im-products/im-2855711243862-1.jpg",
    images: ["/im-products/im-2855711243862-1.jpg", "/im-products/im-2855711243862-2.jpg"],
    description: "Electromagnetic induction cap sealing machine for tamper-evident, leak-proof packaging. Seals aluminium foil liner inside capped bottles without contact — for pharma, food, oil, and chemicals.",
    longDescription: "The Induction Cap Sealing Machine uses electromagnetic induction heating technology to bond the aluminium foil liner inside a plastic or metal cap to the bottle mouth — without any physical contact. This creates a hermetic, tamper-evident seal that prevents leakage, contamination, and adulteration. The bottle simply passes through or under the induction coil head after capping, and the foil is sealed instantly. Available in conveyor-type (in-line) and hand-held models. Widely used in pharmaceutical, nutraceutical, edible oil, pesticide, beverages, and FMCG packaging. The seal also extends product shelf life significantly.",
    specs: {
      "Sealing Speed": "50 – 300 bottles/min",
      "Power Output": "700W / 1KW / 2KW / 3KW / 5KW",
      "Induction Head Gap": "0 – 50 mm (adjustable)",
      "Cap / Foil Diameter": "15 mm – 120 mm",
      "Control System": "Digital microprocessor",
      "Cooling": "Water-cooled / Air-cooled",
      "Power Supply": "220V / 440V, 50 Hz",
      "Body Material": "SS 304 / Mild Steel",
      "Type": "Conveyor Inline / Handheld",
      "Seal Type": "Aluminium foil induction seal"
    },
    industries: ["Pharmaceuticals", "Nutraceuticals", "Food & Beverages", "Edible Oil", "Agro Chemicals", "FMCG"],
    badge: "Tamper-Proof",
    badgeColor: "#7c3aed",
    features: [
      "Non-contact electromagnetic induction sealing",
      "Hermetic, tamper-evident aluminium foil seal",
      "Works on all plastic and metal caps with foil liner",
      "Adjustable induction power for different foil sizes",
      "Digital microprocessor control for precise power setting",
      "Water-cooled induction head for continuous operation",
      "Available in inline conveyor and handheld models",
      "Extends product shelf life and prevents contamination",
      "No heat damage to bottle or product"
    ]
  },
  {
    id: "washing-1",
    category: "washing",
    name: "Rotary Bottle Washing & Rinsing Machine",
    image: "/im-products/im-2855586136288-1.jpeg",
    images: ["/im-products/im-2855586136288-1.jpeg", "/im-products/im-2855711244355-1.jpg"],
    description: "Fully automatic rotary bottle washing and rinsing machine. Inverts, rinses, and air-dries bottles before filling using high-pressure water jets or ionized air for spotless, contamination-free bottles.",
    longDescription: "The Rotary Bottle Washing and Rinsing Machine is an essential pre-filling machine that ensures every bottle entering the filling line is clean, dust-free, and contamination-free. The machine grips each bottle, inverts it 180 degrees, rinses the interior using high-pressure fresh water, sterile water, or ionized compressed air jets, and then re-inverts it upright for the next stage. It is suitable for PET, glass, HDPE, and PP bottles of various shapes. Built with SS 316L food-grade stainless steel for hygienic operation. Available in linear and rotary configurations depending on production speed requirements.",
    specs: {
      "Production Capacity": "1000 – 12000 BPH",
      "Rinsing Media": "Fresh Water / RO Water / Ionized Air / Chemical",
      "Body Material": "SS 316L",
      "Contact Parts": "SS 316L",
      "Power Consumption": "1.1 – 2.2 kW",
      "Nozzle Type": "Multi-jet high-pressure nozzles",
      "Bottle Inversion": "180 degree invert & re-invert",
      "Bottle Compatibility": "PET / Glass / HDPE / PP",
      "Drive": "Geared Motor",
      "Type": "Rotary / Linear"
    },
    industries: ["Beverages & Cold Drinks", "Mineral Water", "Food & Sauces", "Pharmaceuticals", "Dairy", "Chemicals"],
    badge: "Pre-Filling Essential",
    badgeColor: "#0e7490",
    features: [
      "360 degree bottle inversion for thorough internal rinsing",
      "High-pressure multi-jet nozzle rinsing system",
      "Works with water, ionized air, or chemical rinse",
      "SS 316L food-grade construction throughout",
      "Suitable for PET, glass, HDPE, and PP bottles",
      "Adjustable grippers for different bottle neck sizes",
      "Low water consumption with recycling option",
      "Synchronized with filling line conveyor speed",
      "Easy access panels for cleaning and maintenance"
    ]
  },
  {
    id: "labeling-1",
    category: "labeling",
    name: "Wrap-Around Labeling Machine",
    image: "/im-products/im-2855586156597-2.png",
    images: ["/im-products/im-2855586156597-2.png", "/im-products/im-2855586156597-1.png"],
    description: "Servo-driven automatic wrap-around labeling machine for self-adhesive labels on cylindrical PET, glass, and HDPE bottles. High-speed precision label application with ±1mm accuracy.",
    longDescription: "The Wrap-Around Labeling Machine is designed for applying self-adhesive (pressure-sensitive) labels around the full circumference of round and cylindrical bottles. Using a precision servo motor drive with a label registration sensor, the machine peels the label from the liner and wraps it smoothly and evenly around the bottle, eliminating bubbles and misalignment. The label start and stop position is precisely controlled via a photocell and encoder system. Used extensively in the mineral water, cold drink, pharma syrup, oil, dairy, and FMCG industries. Available with date/batch coder and hot stamp coder integration.",
    specs: {
      "Labeling Speed": "100 – 3000 Bottles/Hour",
      "Label Type": "Self-Adhesive (PSL) Wrap-Around",
      "Label Width": "20 mm – 200 mm",
      "Label Length": "30 mm – 600 mm",
      "Accuracy": "±1 mm",
      "Drive": "Servo Motor",
      "Bottle Diameter": "20 mm – 120 mm",
      "Power Consumption": "0.5 kW",
      "Body Material": "SS 304 / MS Powder Coated",
      "Label Roll O.D.": "Max 300 mm"
    },
    industries: ["Mineral Water", "Beverages", "Pharmaceuticals", "Dairy", "Edible Oil", "FMCG & Personal Care"],
    badge: "High Accuracy",
    badgeColor: "#0891b2",
    features: [
      "Servo motor drive for ±1mm label placement accuracy",
      "Photocell + encoder label registration system",
      "Bubble-free smooth label application roller",
      "Adjustable for various bottle diameters and heights",
      "Compatible with all self-adhesive label materials",
      "Optional hot stamp / inkjet date coder integration",
      "Automatic label length detection",
      "No bottle no label sensor",
      "Easy reel loading and threading system"
    ]
  },
  {
    id: "labeling-2",
    category: "labeling",
    name: "Front & Back Labeling Machine",
    image: "/im-products/im-2855711243973-1.jpg",
    images: ["/im-products/im-2855711243973-1.jpg", "/im-products/im-2855711243973-2.jpg"],
    description: "Automatic front and back labeling machine that simultaneously applies two self-adhesive labels on flat, oval, or square bottles. Servo-driven with ±0.5mm registration accuracy.",
    longDescription: "The Front and Back Labeling Machine is engineered to apply two separate self-adhesive labels — one on the front and one on the back — simultaneously in a single pass. This eliminates the need for two separate labeling stations and greatly increases line efficiency. Each label head has its own independent servo motor drive and tension control system, allowing different label sizes on front and back. Ideal for pharma syrups, health drinks, ketchup, honey, edible oil, shampoo, and any product requiring two-sided labeling. The machine includes a flat bottle guide system and precision hold-down belt for stable label application.",
    specs: {
      "Labeling Speed": "60 – 2000 Bottles/Hour",
      "Labels Applied": "Front + Back (simultaneously)",
      "Label Type": "Self-Adhesive (PSL)",
      "Label Accuracy": "±0.5 mm",
      "Drive": "Dual Independent Servo Motor",
      "Bottle Shape": "Flat / Square / Oval / Rectangular",
      "Bottle Height": "50 mm – 300 mm",
      "Power Consumption": "0.75 kW",
      "Body Material": "SS 304",
      "Sensor": "Photocell with Encoder"
    },
    industries: ["Food & Condiments", "Pharmaceuticals", "Cosmetics", "Chemicals", "Herbal & Ayurveda", "Personal Care"],
    badge: "Dual Label",
    badgeColor: "#7c3aed",
    features: [
      "Simultaneous front and back label application in one pass",
      "Dual independent servo motor heads",
      "±0.5mm label registration accuracy",
      "Suitable for flat, square, oval, and rectangular bottles",
      "Independent label tension control per head",
      "Photocell sensor for automatic label edge detection",
      "Flat bottle guide belt for stable handling",
      "Compatible with different label sizes on front and back",
      "Optional UV coder / hot stamp / inkjet integration"
    ]
  },
  {
    id: "spare-2",
    category: "spare-parts",
    name: "Precision Star Wheel Set",
    image: "/im-products/im-2855598349873-1.png",
    images: ["/im-products/im-2855598349873-1.png", "/real-star-plate.jpeg"],
    description: "Custom-profile Star Wheels for stable bottle handling.",
    specs: { "Material": "Nylon / SS 304", "Customizable": "Yes" },
    industries: ["Beverage", "Pharma"],
    badge: "CNC Precision",
    badgeColor: "#475569"
  },
  {
    id: "spare-3",
    category: "spare-parts",
    name: "Hardened ROPP Capping Head",
    image: "/im-products/im-2855598387955-1.png",
    images: ["/im-products/im-2855598387955-1.png", "/real-ropp-capping.jpeg", "/New 1jpeg.jpeg"],
    description: "Superior Ra value ROPP capping head.",
    specs: { "Material": "Hardened Tool Steel", "Compatibility": "22-38mm" },
    industries: ["Liquor", "Food"],
    badge: "Bestseller",
    badgeColor: "var(--secondary)"
  },
  {
    id: "spare-4",
    category: "spare-parts",
    name: "Integrated Spindle Unit",
    image: "/New2.jpeg",
    images: ["/New2.jpeg", "/real-capping-assembly.jpeg"],
    description: "Integrated spindle and head assembly.",
    specs: { "Material": "AISI 304", "Torque": "Adjustable" },
    industries: ["Oils", "Chemicals"],
    badge: "Durable",
    badgeColor: "#7c3aed"
  },
  {
    "id": "im-2855711244862",
    "category": "capping",
    "name": "Source Capping Head For Beverage Capping Machine",
    "image": "/im-products/im-2855711244862-1.jpg",
    "images": [
      "/im-products/im-2855711244862-1.jpg"
    ],
    "price": "₹ 2,50,000 / Piece",
    "description": "Source Capping Head For Beverage Capping Machine manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Production Capacity: 30 BPM, Automation Grade: Automatic, Country of Origin: Made in India.",
    "specs": {
      "Price": "₹ 2,50,000 / Piece",
      "Production Capacity": "30 BPM",
      "Automation Grade": "Automatic",
      "Power Consumption": "AS PER STANDARD",
      "Phase": "AS PER STANDARD",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Liquor & Spirits",
      "Cosmetics",
      "FMCG"
    ],
    "badge": "Capping Line",
    "badgeColor": "#1e7145",
    "features": [
      "Production Capacity: 30 BPM",
      "Automation Grade: Automatic",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2858871136473",
    "category": "capping",
    "name": "Automatic Capping Machine",
    "image": "/im-products/im-2858871136473-1.jpg",
    "images": [
      "/im-products/im-2858871136473-1.jpg"
    ],
    "price": "₹ 28,000 / Piece",
    "description": "An Automatic Capping Machine is used to automatically place and tighten caps on bottles and containers with high speed and accuracy. It ensures uniform sealing, reduces manual effort, and improves production efficiency. Made with durable components, it is widely used in pharmaceutical, food, beverage, and cosmetic industries for reliable and continuous packaging operations.",
    "specs": {
      "Price": "₹ 28,000 / Piece"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Liquor & Spirits",
      "Cosmetics",
      "FMCG"
    ],
    "badge": "Capping Line",
    "badgeColor": "#1e7145",
    "features": [
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711243973",
    "category": "labeling",
    "name": "Double Sided Labelling Machine",
    "image": "/im-products/im-2855711243973-1.jpg",
    "images": [
      "/im-products/im-2855711243973-1.jpg",
      "/im-products/im-2855711243973-2.jpg"
    ],
    "price": "₹ 5,00,000 / Piece",
    "description": "Double Sided Labelling Machine manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Automation Grade: Semi-Automatic, Usage/Application: Labeling, Bottle Type: PET.",
    "specs": {
      "Price": "₹ 5,00,000 / Piece",
      "Automation Grade": "Semi-Automatic",
      "Usage/Application": "Labeling",
      "Bottle Type": "PET",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Pharmaceuticals",
      "Cosmetics",
      "Food & Condiments",
      "Beverages",
      "FMCG"
    ],
    "badge": "Labeling Line",
    "badgeColor": "#1e7145",
    "features": [
      "Automation Grade: Semi-Automatic",
      "Usage/Application: Labeling",
      "Bottle Type: PET",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711240748",
    "category": "spare-parts",
    "name": "Volumetric Liquid Fillings Syringes",
    "image": "/im-products/im-2855711240748-1.jpeg",
    "images": [
      "/im-products/im-2855711240748-1.jpeg",
      "/im-products/im-2855711240748-2.jpg",
      "/im-products/im-2855711240748-3.jpg"
    ],
    "price": "₹ 20,000 / Piece",
    "description": "Volumetric Liquid Fillings Syringes manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Automation Grade: Semi-Automatic, Capacity: 1000 pouch/hour, Driven Type: Hydraulic.",
    "specs": {
      "Price": "₹ 20,000 / Piece",
      "Automation Grade": "Semi-Automatic",
      "Capacity": "1000 pouch/hour",
      "Driven Type": "Hydraulic",
      "Power": "AS PER STANDARD",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Packaging Machinery",
      "Pharmaceuticals",
      "Beverages",
      "Bottling Lines"
    ],
    "badge": "OEM Spare",
    "badgeColor": "#0b1712",
    "features": [
      "Automation Grade: Semi-Automatic",
      "Capacity: 1000 pouch/hour",
      "Driven Type: Hydraulic",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855545201373",
    "category": "filling",
    "name": "40 BPM Automatic Servo Filling Machine",
    "image": "/im-products/im-2855545201373-1.png",
    "images": [
      "/im-products/im-2855545201373-1.png",
      "/im-products/im-2855545201373-2.jpeg"
    ],
    "price": "₹ 6,50,000 / Piece",
    "description": "40 BPM Automatic Servo Filling Machine manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Capacity: 40 BPM, Warranty: 1 year, Driven Type: Electric.",
    "specs": {
      "Price": "₹ 6,50,000 / Piece",
      "Capacity": "40 BPM",
      "Warranty": "1 year",
      "Driven Type": "Electric",
      "Voltage": "440V",
      "Automation Grade": "Automatic",
      "Usage": "Liquid Filling"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Food & FMCG",
      "Edible Oil",
      "Chemicals"
    ],
    "badge": "Filling Line",
    "badgeColor": "#1e7145",
    "features": [
      "Capacity: 40 BPM",
      "Warranty: 1 year",
      "Driven Type: Electric",
      "Voltage: 440V",
      "Automation Grade: Automatic",
      "Usage: Liquid Filling",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711240573",
    "category": "capping",
    "name": "Semi Automatic Single Head Ropp Bottle Cap Sealing Machine",
    "image": "/im-products/im-2855711240573-1.jpg",
    "images": [
      "/im-products/im-2855711240573-1.jpg"
    ],
    "price": "₹ 1,20,000 / Piece",
    "description": "Semi Automatic Single Head Ropp Bottle Cap Sealing Machine manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Capacity: 40 BPM, Country of Origin: Made in India.",
    "specs": {
      "Price": "₹ 1,20,000 / Piece",
      "Capacity": "40 BPM",
      "Size/Dimension": "AS PER STANDARD",
      "Cap Size": "AS PER STANDARD",
      "Direction Of Movement": "AS PER STANDARD",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Liquor & Spirits",
      "Cosmetics",
      "FMCG"
    ],
    "badge": "Capping Line",
    "badgeColor": "#1e7145",
    "features": [
      "Capacity: 40 BPM",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-bottle-sticker-labelling-machine-single",
    "category": "labeling",
    "name": "Fully Automatic Flat Bottle Sticker Labelling Machine",
    "image": "/im-products/im-2855598267697-1.jpeg",
    "images": [
      "/im-products/im-2855598267697-1.jpeg"
    ],
    "price": "₹ 2,20,000 / Piece",
    "description": "Fully Automatic Flat Bottle Sticker Labelling Machine manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Machine Type: Double Side, Country of Origin: Made in India.",
    "specs": {
      "Price": "₹ 2,20,000 / Piece",
      "Machine Type": "Double Side",
      "Frequency": "AS PER STANDARD",
      "Voltage": "AS PER STANDARD",
      "Production Capacity": "AS PER STANDARD",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Pharmaceuticals",
      "Cosmetics",
      "Food & Condiments",
      "Beverages",
      "FMCG"
    ],
    "badge": "Labeling Line",
    "badgeColor": "#1e7145",
    "features": [
      "Machine Type: Double Side",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855586136288",
    "category": "washing",
    "name": "Glass Bottle Washing Machine",
    "image": "/im-products/im-2855586136288-1.jpeg",
    "images": [
      "/im-products/im-2855586136288-1.jpeg",
      "/im-products/im-2855586136288-2.jpg",
      "/im-products/im-2855586136288-3.jpg"
    ],
    "price": "₹ 2,60,000 / Piece",
    "description": "Glass Bottle Washing Machine manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Production Capacity: 100 BPM, Automation Grade: Automatic, Container Type: Bottle.",
    "specs": {
      "Price": "₹ 2,60,000 / Piece",
      "Production Capacity": "100 BPM",
      "Automation Grade": "Automatic",
      "Container Type": "Bottle",
      "Warranty": "1 year",
      "Material": "Stainless Steel"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Mineral Water",
      "Liquor & Spirits"
    ],
    "badge": "Washing Line",
    "badgeColor": "#0369a1",
    "features": [
      "Production Capacity: 100 BPM",
      "Automation Grade: Automatic",
      "Container Type: Bottle",
      "Warranty: 1 year",
      "Material: Stainless Steel",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711244355",
    "category": "washing",
    "name": "Semi Automatic Rotary Rinsing Bottle Washing Machine",
    "image": "/im-products/im-2855711244355-1.jpg",
    "images": [
      "/im-products/im-2855711244355-1.jpg",
      "/im-products/im-2855711244355-2.jpg"
    ],
    "price": "₹ 2,50,000 / Piece",
    "description": "Semi Automatic Rotary Rinsing Bottle Washing Machine manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Production Capacity: 100 BPM, Automation Grade: Automatic, Container Type: Bottle.",
    "specs": {
      "Price": "₹ 2,50,000 / Piece",
      "Production Capacity": "100 BPM",
      "Automation Grade": "Automatic",
      "Container Type": "Bottle",
      "Container Size": "100 ml, 1 ltr, 10 ml, 200 ml, 500 ml, 50 ml, 2 ml",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Mineral Water",
      "Liquor & Spirits"
    ],
    "badge": "Washing Line",
    "badgeColor": "#0369a1",
    "features": [
      "Production Capacity: 100 BPM",
      "Automation Grade: Automatic",
      "Container Type: Bottle",
      "Container Size: 100 ml, 1 ltr, 10 ml, 200 ml, 500 ml, 50 ml, 2 ml",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855598349873",
    "category": "spare-parts",
    "name": "Star Plate Assembly",
    "image": "/im-products/im-2855598349873-1.png",
    "images": [
      "/im-products/im-2855598349873-1.png"
    ],
    "price": "₹ 8,500 / Piece",
    "description": "Star Plate Assembly manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Part Type: Head, Shape: Hexagonal, Material: Teflon.",
    "specs": {
      "Price": "₹ 8,500 / Piece",
      "Part Type": "Head",
      "Shape": "Hexagonal",
      "Material": "Teflon",
      "Material Grade": "SS304",
      "Usage": "Capping Machine",
      "Surface Finish": "Matt Finish",
      "Color": "White",
      "Thickness": "5mm"
    },
    "industries": [
      "Packaging Machinery",
      "Pharmaceuticals",
      "Beverages",
      "Bottling Lines"
    ],
    "badge": "OEM Spare",
    "badgeColor": "#0b1712",
    "features": [
      "Part Type: Head",
      "Shape: Hexagonal",
      "Material: Teflon",
      "Material Grade: SS304",
      "Usage: Capping Machine",
      "Surface Finish: Matt Finish",
      "Color: White",
      "Thickness: 5mm",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711243573",
    "category": "material-handling",
    "name": "Bottle Cap Elevator Conveyor (20 ft Heavy Duty)",
    "image": "/im-products/im-2855711243573-1.jpg",
    "images": [
      "/im-products/im-2855711243573-1.jpg"
    ],
    "price": "₹ 1,20,000 / Piece",
    "description": "Bottle Cap Elevator Conveyor (20 ft Heavy Duty) manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Conveyor Type: Belt, Capacity: 100 Kg/Feet, Speed: 120 m/min.",
    "specs": {
      "Price": "₹ 1,20,000 / Piece",
      "Conveyor Type": "Belt",
      "Capacity": "100 Kg/Feet",
      "Speed": "120 m/min",
      "Length": "20 feet",
      "Application/Usage": "Industries",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Food & FMCG",
      "Bottling Lines"
    ],
    "badge": "Line Handling",
    "badgeColor": "#7a6026",
    "features": [
      "Conveyor Type: Belt",
      "Capacity: 100 Kg/Feet",
      "Speed: 120 m/min",
      "Length: 20 feet",
      "Application/Usage: Industries",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711241397",
    "category": "spare-parts",
    "name": "Single Head Capping Ensemble Part",
    "image": "/im-products/im-2855711241397-1.jpeg",
    "images": [
      "/im-products/im-2855711241397-1.jpeg",
      "/im-products/im-2855711241397-2.png"
    ],
    "price": "₹ 2,50,000 / Piece",
    "description": "Single Head Capping Ensemble Part manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Automation Grade: Semi Automatic, Capacity: 2000 BPH, Packaging Material: Plastic.",
    "specs": {
      "Price": "₹ 2,50,000 / Piece",
      "Automation Grade": "Semi Automatic",
      "Capacity": "2000 BPH",
      "Packaging Material": "Plastic",
      "Height Of Conveyor": "AS PER STANDARD",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Packaging Machinery",
      "Pharmaceuticals",
      "Beverages",
      "Bottling Lines"
    ],
    "badge": "OEM Spare",
    "badgeColor": "#0b1712",
    "features": [
      "Automation Grade: Semi Automatic",
      "Capacity: 2000 BPH",
      "Packaging Material: Plastic",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855598193155",
    "category": "spare-parts",
    "name": "Capping Head Screw",
    "image": "/im-products/im-2855598193155-1.jpg",
    "images": [
      "/im-products/im-2855598193155-1.jpg",
      "/im-products/im-2855598193155-2.jpg",
      "/im-products/im-2855598193155-3.jpg",
      "/im-products/im-2855598193155-4.jpg",
      "/im-products/im-2855598193155-5.jpg",
      "/im-products/im-2855598193155-6.jpg"
    ],
    "price": "₹ 800 / Piece",
    "description": "Capping Head Screw manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Material: SS 304 & PU Rubber, Usage: Capping Machine, Color: Silver & Green.",
    "specs": {
      "Price": "₹ 800 / Piece",
      "Material": "SS 304 & PU Rubber",
      "Usage": "Capping Machine",
      "Color": "Silver & Green",
      "Shape": "Round",
      "Surface Finish": "Polished"
    },
    "industries": [
      "Packaging Machinery",
      "Pharmaceuticals",
      "Beverages",
      "Bottling Lines"
    ],
    "badge": "OEM Spare",
    "badgeColor": "#0b1712",
    "features": [
      "Material: SS 304 & PU Rubber",
      "Usage: Capping Machine",
      "Color: Silver & Green",
      "Shape: Round",
      "Surface Finish: Polished",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711240397",
    "category": "capping",
    "name": "Fully Automatic Single Head ROPP & Screw Bottle Cap Sealing Machine",
    "image": "/im-products/im-2855711240573-1.jpg",
    "images": [
      "/im-products/im-2855711240573-1.jpg"
    ],
    "price": "₹ 2,20,000 / Piece",
    "description": "Fully Automatic Single Head ROPP & Screw Bottle Cap Sealing Machine manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Capacity: 40 BPM, Country of Origin: Made in India.",
    "specs": {
      "Price": "₹ 2,20,000 / Piece",
      "Capacity": "40 BPM",
      "Cap Size": "AS PER STANDARD",
      "Direction Of Movement": "AS PER STANDARD",
      "Motor": "AS PER STANDARD",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Liquor & Spirits",
      "Cosmetics",
      "FMCG"
    ],
    "badge": "Capping Line",
    "badgeColor": "#1e7145",
    "features": [
      "Capacity: 40 BPM",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711244591",
    "category": "spare-parts",
    "name": "Magnetic Capping Head",
    "image": "/im-products/im-2855711244591-1.jpg",
    "images": [
      "/im-products/im-2855711244591-1.jpg",
      "/im-products/im-2855711244591-2.jpg",
      "/im-products/im-2855711244591-3.jpg"
    ],
    "price": "₹ 25,000 / Piece",
    "description": "Magnetic Capping Head manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Automation Grade: Automatic, Capacity: 2000 BPH, Packaging Material: Plastic.",
    "specs": {
      "Price": "₹ 25,000 / Piece",
      "Automation Grade": "Automatic",
      "Capacity": "2000 BPH",
      "Packaging Material": "Plastic",
      "Height Of Conveyor": "AS PER STANDARD",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Packaging Machinery",
      "Pharmaceuticals",
      "Beverages",
      "Bottling Lines"
    ],
    "badge": "OEM Spare",
    "badgeColor": "#0b1712",
    "features": [
      "Automation Grade: Automatic",
      "Capacity: 2000 BPH",
      "Packaging Material: Plastic",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711243262",
    "category": "spare-parts",
    "name": "Bottle Star Wheel Plate & Guide (Pharmaceutical Machine)",
    "image": "/im-products/im-2855711243262-1.jpeg",
    "images": [
      "/im-products/im-2855711243262-1.jpeg",
      "/im-products/im-2855711243262-2.jpeg"
    ],
    "price": "₹ 15,000 / Piece",
    "description": "Bottle Star Wheel Plate & Guide (Pharmaceutical Machine) manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Material: Mild Steel, Automation Grade: Automatic, Country of Origin: Made in India.",
    "specs": {
      "Price": "₹ 15,000 / Piece",
      "Material": "Mild Steel",
      "Automation Grade": "Automatic",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Packaging Machinery",
      "Pharmaceuticals",
      "Beverages",
      "Bottling Lines"
    ],
    "badge": "OEM Spare",
    "badgeColor": "#0b1712",
    "features": [
      "Material: Mild Steel",
      "Automation Grade: Automatic",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2857150650691",
    "category": "spare-parts",
    "name": "Soda Machine Capping Head",
    "image": "/im-products/im-2857150650691-1.jpeg",
    "images": [
      "/im-products/im-2857150650691-1.jpeg",
      "/im-products/im-2857150650691-2.jpeg",
      "/im-products/im-2857150650691-3.jpeg",
      "/im-products/im-2857150650691-4.jpeg"
    ],
    "price": "₹ 8,000 / Piece",
    "description": "A soda machine's capping head is the component responsible for sealing bottles with caps after they have been filled. It typically consists of a capping mold or head that is customized to the cap and bottle type. The head applies the cap, often using a press-on or crimping mechanism, and may include features like \"no bottle, no cap\" sensors and adjustable torque settings for precise sealing.",
    "specs": {
      "Price": "₹ 8,000 / Piece",
      "Output Speed": "depends on machine",
      "Cap Type": "Screw Cap",
      "Operation": "Semi Automatic"
    },
    "industries": [
      "Packaging Machinery",
      "Pharmaceuticals",
      "Beverages",
      "Bottling Lines"
    ],
    "badge": "OEM Spare",
    "badgeColor": "#0b1712",
    "features": [
      "Output Speed: depends on machine",
      "Cap Type: Screw Cap",
      "Operation: Semi Automatic",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711242888",
    "category": "filling",
    "name": "Digital Liquid Filling Machine",
    "image": "/im-products/im-2855711242888-1.jpg",
    "images": [
      "/im-products/im-2855711242888-1.jpg",
      "/im-products/im-2855711242888-2.jpg"
    ],
    "price": "₹ 90,000 / Piece",
    "description": "Digital Liquid Filling Machine manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Capacity: 30 BPM, Driven Type: Hydraulic, Country of Origin: Made in India.",
    "specs": {
      "Price": "₹ 90,000 / Piece",
      "Capacity": "30 BPM",
      "Fill Size": "AS PER STANDARD",
      "Voltage": "AS PER STANDARD",
      "Driven Type": "Hydraulic",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Food & FMCG",
      "Edible Oil",
      "Chemicals"
    ],
    "badge": "Filling Line",
    "badgeColor": "#1e7145",
    "features": [
      "Capacity: 30 BPM",
      "Driven Type: Hydraulic",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711243673",
    "category": "capping",
    "name": "Automatic Four Head Ropp Cap Bottle Sealing Machine",
    "image": "/im-products/im-2855711243673-1.jpeg",
    "images": [
      "/im-products/im-2855711243673-1.jpeg"
    ],
    "price": "₹ 4,50,000 / Piece",
    "description": "Automatic Four Head Ropp Cap Bottle Sealing Machine manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Capacity: 40 BPM, Country of Origin: Made in India.",
    "specs": {
      "Price": "₹ 4,50,000 / Piece",
      "Capacity": "40 BPM",
      "Size/Dimension": "AS PER STANDARD",
      "Cap Size": "AS PER STANDARD",
      "Direction Of Movement": "AS PER STANDARD",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Liquor & Spirits",
      "Cosmetics",
      "FMCG"
    ],
    "badge": "Capping Line",
    "badgeColor": "#1e7145",
    "features": [
      "Capacity: 40 BPM",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855598267697",
    "category": "spare-parts",
    "name": "Single Head Capping Assembly",
    "image": "/im-products/im-2855598267697-1.jpeg",
    "images": [
      "/im-products/im-2855598267697-1.jpeg",
      "/im-products/im-2855598267697-2.png",
      "/im-products/im-2855598267697-3.jpeg"
    ],
    "price": "₹ 26,000 / Piece",
    "description": "Single Head Capping Assembly manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Material: Mild Steel, Usage/Application: Capping Machine, Weight: 500gm.",
    "specs": {
      "Price": "₹ 26,000 / Piece",
      "Material": "Mild Steel",
      "Usage/Application": "Capping Machine",
      "Weight": "500gm",
      "Color": "Silver",
      "Surface Finish": "Polished"
    },
    "industries": [
      "Packaging Machinery",
      "Pharmaceuticals",
      "Beverages",
      "Bottling Lines"
    ],
    "badge": "OEM Spare",
    "badgeColor": "#0b1712",
    "features": [
      "Material: Mild Steel",
      "Usage/Application: Capping Machine",
      "Weight: 500gm",
      "Color: Silver",
      "Surface Finish: Polished",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855598397812",
    "category": "spare-parts",
    "name": "Screw Capping Head",
    "image": "/im-products/im-2855598397812-1.jpeg",
    "images": [
      "/im-products/im-2855598397812-1.jpeg",
      "/im-products/im-2855598397812-2.jpeg",
      "/im-products/im-2855598397812-3.jpeg"
    ],
    "price": "₹ 8,000 / Piece",
    "description": "Screw Capping Head manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Color: Silver, Material: Stainless Steel, Surface Finishing: Polished.",
    "specs": {
      "Price": "₹ 8,000 / Piece",
      "Color": "Silver",
      "Material": "Stainless Steel",
      "Surface Finishing": "Polished",
      "Head Shape": "Round",
      "Usage": "Capping Machine"
    },
    "industries": [
      "Packaging Machinery",
      "Pharmaceuticals",
      "Beverages",
      "Bottling Lines"
    ],
    "badge": "OEM Spare",
    "badgeColor": "#0b1712",
    "features": [
      "Color: Silver",
      "Material: Stainless Steel",
      "Surface Finishing: Polished",
      "Head Shape: Round",
      "Usage: Capping Machine",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855598387955",
    "category": "spare-parts",
    "name": "ROPP Capping Head",
    "image": "/im-products/im-2855598387955-1.png",
    "images": [
      "/im-products/im-2855598387955-1.png",
      "/im-products/im-2855598387955-2.png",
      "/im-products/im-2855598387955-3.png"
    ],
    "price": "₹ 8,000 / Piece",
    "description": "ROPP Capping Head manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Material: Stainless Steel, Usage: Bottle Packing, Color: Silver.",
    "specs": {
      "Price": "₹ 8,000 / Piece",
      "Material": "Stainless Steel",
      "Usage": "Bottle Packing",
      "Color": "Silver",
      "Surface Finish": "Polished",
      "SS Grade": "SS 304"
    },
    "industries": [
      "Packaging Machinery",
      "Pharmaceuticals",
      "Beverages",
      "Bottling Lines"
    ],
    "badge": "OEM Spare",
    "badgeColor": "#0b1712",
    "features": [
      "Material: Stainless Steel",
      "Usage: Bottle Packing",
      "Color: Silver",
      "Surface Finish: Polished",
      "SS Grade: SS 304",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855645384397",
    "category": "spare-parts",
    "name": "Syringe Volumetric Pump",
    "image": "/im-products/im-2855645384397-1.jpeg",
    "images": [
      "/im-products/im-2855645384397-1.jpeg",
      "/im-products/im-2855645384397-2.jpg"
    ],
    "price": "₹ 17,000 / Piece",
    "description": "Syringe Volumetric Pump manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Color: Silver, Material: Stainless Steel, Surface Finishing: Polished.",
    "specs": {
      "Price": "₹ 17,000 / Piece",
      "Color": "Silver",
      "Material": "Stainless Steel",
      "Surface Finishing": "Polished",
      "Shape": "Round",
      "Usage": "Filling Machine"
    },
    "industries": [
      "Packaging Machinery",
      "Pharmaceuticals",
      "Beverages",
      "Bottling Lines"
    ],
    "badge": "OEM Spare",
    "badgeColor": "#0b1712",
    "features": [
      "Color: Silver",
      "Material: Stainless Steel",
      "Surface Finishing: Polished",
      "Shape: Round",
      "Usage: Filling Machine",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855598363148",
    "category": "spare-parts",
    "name": "Geneva Mechanism Assembly",
    "image": "/im-products/im-2855598363148-1.jpeg",
    "images": [
      "/im-products/im-2855598363148-1.jpeg"
    ],
    "price": "₹ 9,000 / Piece",
    "description": "Geneva Mechanism Assembly manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Assembly Type: Giniva, Material: Mild Steel, Process: Machined.",
    "specs": {
      "Price": "₹ 9,000 / Piece",
      "Assembly Type": "Giniva",
      "Material": "Mild Steel",
      "Process": "Machined",
      "Industry": "Pharma",
      "Surface Finish": "Zinc Plated",
      "Assembly Method": "Automatic",
      "Testing Performed": "Run Test",
      "Supply Condition": "Fully Assembled",
      "Usage": "Single Head Capping Machine"
    },
    "industries": [
      "Packaging Machinery",
      "Pharmaceuticals",
      "Beverages",
      "Bottling Lines"
    ],
    "badge": "OEM Spare",
    "badgeColor": "#0b1712",
    "features": [
      "Assembly Type: Giniva",
      "Material: Mild Steel",
      "Process: Machined",
      "Industry: Pharma",
      "Surface Finish: Zinc Plated",
      "Assembly Method: Automatic",
      "Testing Performed: Run Test",
      "Supply Condition: Fully Assembled",
      "Usage: Single Head Capping Machine",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855598339391",
    "category": "spare-parts",
    "name": "Pillar Set Assembly",
    "image": "/im-products/im-2855598339391-1.jpeg",
    "images": [
      "/im-products/im-2855598339391-1.jpeg"
    ],
    "price": "₹ 10,000 / Piece",
    "description": "Pillar Set Assembly manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Part Type: Assembly, Shape: Cylindrical, Rolled Shape: Round Bar.",
    "specs": {
      "Price": "₹ 10,000 / Piece",
      "Part Type": "Assembly",
      "Shape": "Cylindrical",
      "Rolled Shape": "Round Bar",
      "Material": "Mild Steel",
      "Automation Grade": "Manual",
      "Size": "72 mm",
      "Material Grade": "MS",
      "Color": "Silver",
      "Finishing": "Polished",
      "Usage": "Capping Machine"
    },
    "industries": [
      "Packaging Machinery",
      "Pharmaceuticals",
      "Beverages",
      "Bottling Lines"
    ],
    "badge": "OEM Spare",
    "badgeColor": "#0b1712",
    "features": [
      "Part Type: Assembly",
      "Shape: Cylindrical",
      "Rolled Shape: Round Bar",
      "Material: Mild Steel",
      "Automation Grade: Manual",
      "Size: 72 mm",
      "Material Grade: MS",
      "Color: Silver",
      "Finishing: Polished",
      "Usage: Capping Machine",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855598416188",
    "category": "spare-parts",
    "name": "Zigma Sealing Heads",
    "image": "/im-products/im-2855598416188-1.jpeg",
    "images": [
      "/im-products/im-2855598416188-1.jpeg",
      "/im-products/im-2855598416188-2.jpeg",
      "/im-products/im-2855598416188-3.jpeg",
      "/im-products/im-2855598416188-4.jpeg"
    ],
    "price": "₹ 12,000 / Piece",
    "description": "Zigma Sealing Heads manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Usage: Capping Machine, Material: Stainless Steel, Color: Silver.",
    "specs": {
      "Price": "₹ 12,000 / Piece",
      "Usage": "Capping Machine",
      "Material": "Stainless Steel",
      "Color": "Silver",
      "Surface Finish": "Polished",
      "SS Grade": "SS 304"
    },
    "industries": [
      "Packaging Machinery",
      "Pharmaceuticals",
      "Beverages",
      "Bottling Lines"
    ],
    "badge": "OEM Spare",
    "badgeColor": "#0b1712",
    "features": [
      "Usage: Capping Machine",
      "Material: Stainless Steel",
      "Color: Silver",
      "Surface Finish: Polished",
      "SS Grade: SS 304",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855586136191",
    "category": "filling",
    "name": "100 BPM Bottle Filling Machine",
    "image": "/im-products/im-2855586136191-1.png",
    "images": [
      "/im-products/im-2855586136191-1.png",
      "/im-products/im-2855586136191-2.png",
      "/im-products/im-2855586136191-3.png"
    ],
    "price": "₹ 4,10,000 / Piece",
    "description": "100 BPM Bottle Filling Machine manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Production Capacity: 100 BPM, Power Consumption: 2 HP, Material: Stainless Steel.",
    "specs": {
      "Price": "₹ 4,10,000 / Piece",
      "Production Capacity": "100 BPM",
      "Power Consumption": "2 HP",
      "Material": "Stainless Steel",
      "Driven Type": "Electric",
      "Automation Grade": "Automatic"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Food & FMCG",
      "Edible Oil",
      "Chemicals"
    ],
    "badge": "Filling Line",
    "badgeColor": "#1e7145",
    "features": [
      "Production Capacity: 100 BPM",
      "Power Consumption: 2 HP",
      "Material: Stainless Steel",
      "Driven Type: Electric",
      "Automation Grade: Automatic",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711243862",
    "category": "sealing",
    "name": "Automatic Induction Sealing Machine",
    "image": "/im-products/im-2855711243862-1.jpg",
    "images": [
      "/im-products/im-2855711243862-1.jpg",
      "/im-products/im-2855711243862-2.jpg"
    ],
    "price": "₹ 4,00,000 / Piece",
    "description": "Automatic Induction Sealing Machine manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Capacity: 500 pouch/hour, Automation Grade: Automatic, Country of Origin: Made in India.",
    "specs": {
      "Price": "₹ 4,00,000 / Piece",
      "Capacity": "500 pouch/hour",
      "Voltage": "AS PER STANDARD",
      "Power": "AS PER STANDARD",
      "Automation Grade": "Automatic",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Pharmaceuticals",
      "Nutraceuticals",
      "Edible Oil",
      "Agro Chemicals",
      "FMCG"
    ],
    "badge": "Sealing Line",
    "badgeColor": "#0f766e",
    "features": [
      "Capacity: 500 pouch/hour",
      "Automation Grade: Automatic",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711240888",
    "category": "material-handling",
    "name": "Stainless Steel Visual Inspection Table",
    "image": "/im-products/im-2855711240888-1.jpg",
    "images": [
      "/im-products/im-2855711240888-1.jpg",
      "/im-products/im-2855711240888-2.jpg",
      "/im-products/im-2855711240888-3.png",
      "/im-products/im-2855711240888-4.jpg"
    ],
    "price": "₹ 2,20,000 / Piece",
    "description": "Stainless Steel Visual Inspection Table manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Color: White, Country of Origin: Made in India.",
    "specs": {
      "Price": "₹ 2,20,000 / Piece",
      "Frequency": "AS PER STANDARD",
      "Conveyor Length": "AS PER STANDARD",
      "Color": "White",
      "Size": "AS PER STANDARD",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Food & FMCG",
      "Bottling Lines"
    ],
    "badge": "Line Handling",
    "badgeColor": "#7a6026",
    "features": [
      "Color: White",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855586156597",
    "category": "labeling",
    "name": "Automatic Sticker Labelling Machine",
    "image": "/im-products/im-2855586156597-1.png",
    "images": [
      "/im-products/im-2855586156597-1.png",
      "/im-products/im-2855586156597-2.png",
      "/im-products/im-2855586156597-3.png"
    ],
    "price": "₹ 2,80,000 / Piece",
    "description": "Automatic Sticker Labelling Machine manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Machine Type: Double Side, Voltage: 240V, Production Capacity: 400/hr.",
    "specs": {
      "Price": "₹ 2,80,000 / Piece",
      "Machine Type": "Double Side",
      "Voltage": "240V",
      "Production Capacity": "400/hr",
      "Motor Power": "1 HP",
      "Body Material": "Stainless Steel",
      "Automation Grade": "Semi-Automatic",
      "Labeling Speed": "80 BPM",
      "Capacity": "AS PER STANDARD",
      "Usage/Application": "Labeling",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Pharmaceuticals",
      "Cosmetics",
      "Food & Condiments",
      "Beverages",
      "FMCG"
    ],
    "badge": "Labeling Line",
    "badgeColor": "#1e7145",
    "features": [
      "Machine Type: Double Side",
      "Voltage: 240V",
      "Production Capacity: 400/hr",
      "Motor Power: 1 HP",
      "Body Material: Stainless Steel",
      "Automation Grade: Semi-Automatic",
      "Labeling Speed: 80 BPM",
      "Usage/Application: Labeling",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711244488",
    "category": "filling",
    "name": "Fully Automatic Four Head Volumetric Liquid Filling Machine",
    "image": "/im-products/im-2855711244488-1.jpg",
    "images": [
      "/im-products/im-2855711244488-1.jpg"
    ],
    "price": "₹ 3,50,000 / Piece",
    "description": "Fully Automatic Four Head Volumetric Liquid Filling Machine manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Capacity: 1000 pouch/hour, Country of Origin: Made in India.",
    "specs": {
      "Price": "₹ 3,50,000 / Piece",
      "Capacity": "1000 pouch/hour",
      "Bottle Size": "AS PER STANDARD",
      "Pouch Length": "AS PER STANDARD",
      "Body Material": "AS PER STANDARD",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Food & FMCG",
      "Edible Oil",
      "Chemicals"
    ],
    "badge": "Filling Line",
    "badgeColor": "#1e7145",
    "features": [
      "Capacity: 1000 pouch/hour",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711243748",
    "category": "filling",
    "name": "Automatic Servo Base Liquid Filling Machine",
    "image": "/im-products/im-2855711243748-1.jpg",
    "images": [
      "/im-products/im-2855711243748-1.jpg"
    ],
    "price": "₹ 6,00,000 / Piece",
    "description": "Automatic Servo Base Liquid Filling Machine manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Capacity: 40 BPM, Driven Type: Hydraulic.",
    "specs": {
      "Price": "₹ 6,00,000 / Piece",
      "Capacity": "40 BPM",
      "Driven Type": "Hydraulic",
      "Voltage": "AS PER STANDARD"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Food & FMCG",
      "Edible Oil",
      "Chemicals"
    ],
    "badge": "Filling Line",
    "badgeColor": "#1e7145",
    "features": [
      "Capacity: 40 BPM",
      "Driven Type: Hydraulic",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711243412",
    "category": "material-handling",
    "name": "Bottle Cap Elevator Conveyor (10 ft Compact)",
    "image": "/im-products/im-2855711243412-1.jpg",
    "images": [
      "/im-products/im-2855711243412-1.jpg",
      "/im-products/im-2855711243412-2.png",
      "/im-products/im-2855711243412-3.jpeg"
    ],
    "price": "₹ 80,000 / Piece",
    "description": "Bottle Cap Elevator Conveyor (10 ft Compact) manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Conveyor Type: Belt, Capacity: 50 Kg/Feet, Speed: 60 m/min.",
    "specs": {
      "Price": "₹ 80,000 / Piece",
      "Conveyor Type": "Belt",
      "Capacity": "50 Kg/Feet",
      "Speed": "60 m/min",
      "Length": "10 feet",
      "Application/Usage": "Industries",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Food & FMCG",
      "Bottling Lines"
    ],
    "badge": "Line Handling",
    "badgeColor": "#7a6026",
    "features": [
      "Conveyor Type: Belt",
      "Capacity: 50 Kg/Feet",
      "Speed: 60 m/min",
      "Length: 10 feet",
      "Application/Usage: Industries",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711241555",
    "category": "spare-parts",
    "name": "Bottle Star Plate Assembly Part",
    "image": "/im-products/im-2855711241555-1.jpg",
    "images": [
      "/im-products/im-2855711241555-1.jpg"
    ],
    "price": "₹ 10,000 / Piece",
    "description": "Bottle Star Plate Assembly Part manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Material: Stainless Steel, Automation Grade: Automatic, Country of Origin: Made in India.",
    "specs": {
      "Price": "₹ 10,000 / Piece",
      "Material": "Stainless Steel",
      "Automation Grade": "Automatic",
      "Finishing Type": "AS PER STANDARD",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Packaging Machinery",
      "Pharmaceuticals",
      "Beverages",
      "Bottling Lines"
    ],
    "badge": "OEM Spare",
    "badgeColor": "#0b1712",
    "features": [
      "Material: Stainless Steel",
      "Automation Grade: Automatic",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711244048",
    "category": "filling",
    "name": "Semi Automatic Piston Filling Machine",
    "image": "/im-products/im-2855711244048-1.jpg",
    "images": [
      "/im-products/im-2855711244048-1.jpg",
      "/im-products/im-2855711244048-2.jpg",
      "/im-products/im-2855711244048-3.jpg"
    ],
    "price": "₹ 2,00,000 / Piece",
    "description": "Semi Automatic Piston Filling Machine manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Filling Range (ml): 1000ml, Country of Origin: Made in India, Machine Type: Semi-Automatic.",
    "specs": {
      "Price": "₹ 2,00,000 / Piece",
      "Filling Range (ml)": "1000ml",
      "Packaging Material": "AS PER STANDARD",
      "Body Material": "AS PER STANDARD",
      "Country of Origin": "Made in India",
      "Machine Type": "Semi-Automatic"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Food & FMCG",
      "Edible Oil",
      "Chemicals"
    ],
    "badge": "Filling Line",
    "badgeColor": "#1e7145",
    "features": [
      "Filling Range (ml): 1000ml",
      "Country of Origin: Made in India",
      "Machine Type: Semi-Automatic",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711242991",
    "category": "filling",
    "name": "Semi Automatic Dry Powder Auger Filling Machine",
    "image": "/im-products/im-2855711242991-1.jpg",
    "images": [
      "/im-products/im-2855711242991-1.jpg",
      "/im-products/im-2855711242991-2.jpeg"
    ],
    "price": "₹ 3,50,000 / Piece",
    "description": "Semi Automatic Dry Powder Auger Filling Machine manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Pouch Capacity: 500 g, Material: Mild Steel, Phase: Three Phase.",
    "specs": {
      "Price": "₹ 3,50,000 / Piece",
      "Pouch Capacity": "500 g",
      "Material": "Mild Steel",
      "Phase": "Three Phase",
      "Packaging Type": "Bottles /Jars",
      "Country of Origin": "Made in India",
      "Automation Grade": "Semi Automatic"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Food & FMCG",
      "Edible Oil",
      "Chemicals"
    ],
    "badge": "Filling Line",
    "badgeColor": "#1e7145",
    "features": [
      "Pouch Capacity: 500 g",
      "Material: Mild Steel",
      "Phase: Three Phase",
      "Packaging Type: Bottles /Jars",
      "Country of Origin: Made in India",
      "Automation Grade: Semi Automatic",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711241762",
    "category": "capping",
    "name": "Screw Head Capping Machine",
    "image": "/im-products/im-2855711241762-1.jpg",
    "images": [
      "/im-products/im-2855711241762-1.jpg"
    ],
    "price": "₹ 2,40,000 / Piece",
    "description": "Screw Head Capping Machine manufactured and supplied by Shree Ganesh Engimach in Ahmedabad, Gujarat. Built with precision components for durable, continuous industrial packaging performance. Key highlights: Automation Grade: Semi Automatic, Capacity: 2000 BPH, Packaging Material: Plastic.",
    "specs": {
      "Price": "₹ 2,40,000 / Piece",
      "Automation Grade": "Semi Automatic",
      "Capacity": "2000 BPH",
      "Packaging Material": "Plastic",
      "Height Of Conveyor": "AS PER STANDARD",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Liquor & Spirits",
      "Cosmetics",
      "FMCG"
    ],
    "badge": "Capping Line",
    "badgeColor": "#1e7145",
    "features": [
      "Automation Grade: Semi Automatic",
      "Capacity: 2000 BPH",
      "Packaging Material: Plastic",
      "Country of Origin: Made in India",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2858871125648",
    "category": "spare-parts",
    "name": "Screw Capping Machine Head Assembly",
    "image": "/im-products/im-2858871125648-1.jpeg",
    "images": [
      "/im-products/im-2858871125648-1.jpeg"
    ],
    "price": "₹ 28,000 / Piece",
    "description": "The Screw Capping Machine Head Assembly is a precision-engineered unit designed to securely tighten screw caps on bottles and containers. It ensures accurate torque control, consistent sealing, and smooth operation in high-speed production lines. Made from durable and corrosion-resistant materials, it is suitable for pharmaceutical, food, beverage, and cosmetic packaging applications. The assembly provides reliable performance, easy maintenance, and long service life.",
    "specs": {
      "Price": "₹ 28,000 / Piece",
      "Operation": "Automatic",
      "Output Speed": "Depends on machine",
      "Cap Size Range": "50-75 mm",
      "No Of Heads": "Single Head",
      "Torque Control": "Mechanical"
    },
    "industries": [
      "Packaging Machinery",
      "Pharmaceuticals",
      "Beverages",
      "Bottling Lines"
    ],
    "badge": "OEM Spare",
    "badgeColor": "#0b1712",
    "features": [
      "Operation: Automatic",
      "Output Speed: Depends on machine",
      "Cap Size Range: 50-75 mm",
      "No Of Heads: Single Head",
      "Torque Control: Mechanical",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711242048",
    "category": "sealing",
    "name": "ROPP Capper With Zigma Sealing Heads",
    "image": "/im-products/im-2855711242048-1.jpg",
    "images": [
      "/im-products/im-2855711242048-1.jpg"
    ],
    "description": "ROPP Capper with Zigma Sealing Heads manufactured by Shree Ganesh Engimach in Ahmedabad, Gujarat. Precision-machined sealing head assembly engineered for reliable tamper-evident aluminium cap sealing on pharmaceutical, liquor, and beverage bottles.",
    "specs": {
      "Head Type": "Zigma Sealing Heads",
      "Application": "ROPP Aluminium Caps",
      "Material": "SS 304 / Hardened Tool Steel",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Pharmaceuticals",
      "Liquor & Spirits",
      "Beverages",
      "Bottling Lines"
    ],
    "badge": "Sealing Line",
    "badgeColor": "#0f766e",
    "features": [
      "Precision Zigma sealing head assembly for ROPP cappers",
      "Consistent thread-forming and tamper-evident pilfer-proof seal",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855586156948",
    "category": "sealing",
    "name": "Automatic Sealing Machine",
    "image": "/im-products/im-2855586156948-1.jpg",
    "images": [
      "/im-products/im-2855586156948-1.jpg"
    ],
    "description": "Automatic Bottle Cap Sealing Machine with vibratory bowl feeder, rotary star-wheel indexing, and heavy-duty stainless-steel frame. Designed for continuous high-speed sealing in pharmaceutical, food, beverage, and chemical lines.",
    "specs": {
      "Automation Grade": "Fully Automatic",
      "Cap Feeder": "Vibratory Bowl Feeder",
      "Body Material": "SS 304",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Pharmaceuticals",
      "Beverages",
      "Food & FMCG",
      "Chemicals"
    ],
    "badge": "Sealing Line",
    "badgeColor": "#0f766e",
    "features": [
      "Fully automatic rotary sealing with synchronized star wheel",
      "Auto cap sorting and orientation via SS vibratory bowl feeder",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  },
  {
    "id": "im-2855711243062",
    "category": "filling",
    "name": "2 Head Fully Automatic Auger Filling Machine",
    "image": "/im-products/im-2855711243062-1.jpg",
    "images": [
      "/im-products/im-2855711243062-1.jpg"
    ],
    "description": "2 Head Fully Automatic Servo Auger Filling Machine with screw feeder elevator for free-flowing and non-free-flowing dry powders, spices, nutraceuticals, and pharmaceutical powders.",
    "specs": {
      "No. of Heads": "2 Head",
      "Automation Grade": "Fully Automatic",
      "Filling Type": "Servo Auger Filler",
      "Country of Origin": "Made in India"
    },
    "industries": [
      "Pharmaceuticals",
      "Food & Condiments",
      "Nutraceuticals",
      "Agro Chemicals"
    ],
    "badge": "Filling Line",
    "badgeColor": "#1e7145",
    "features": [
      "Dual-head servo auger dosing for high accuracy and speed",
      "Integrated inclined screw feeder with hopper",
      "Manufactured & quality-tested at Shree Ganesh Engimach, Odhav, Ahmedabad"
    ]
  }
];
