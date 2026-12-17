export interface GalleryItemRecord {
  id: string;
  src: string;
  alt: string;
  category: string;
  title: string;
  isActive?: boolean;
  sortOrder?: number;
}

export const DEFAULT_GALLERY_ITEMS: GalleryItemRecord[] = [
  {
    id: "gal-1",
    src: "/Factory1.jpeg",
    alt: "Shree Ganesh Engimach Odhav manufacturing unit signboard Shed No 22",
    category: "Factory & Works",
    title: "Odhav Works — Unit 22 Signboard",
  },
  {
    id: "gal-2",
    src: "/Factory4.jpeg",
    alt: "In-house lathe and CNC machining shop floor at Odhav Ahmedabad",
    category: "Factory & Works",
    title: "In-House Machining & Lathe Shop",
  },
  {
    id: "gal-3",
    src: "/New 3.jpeg",
    alt: "Capping turret columns assembled on workshop floor",
    category: "Factory & Works",
    title: "Turret Column Assembly Floor",
  },
  {
    id: "gal-4",
    src: "/real-filling-machine.jpeg",
    alt: "Automatic multi-head liquid filling machine with PLC HMI",
    category: "Machinery",
    title: "Automatic Multi-Head Liquid Filling Machine",
  },
  {
    id: "gal-5",
    src: "/real-machine2.jpeg",
    alt: "Automatic single head bottle capping machine with vibratory bowl feeder",
    category: "Machinery",
    title: "Inline Screw Capping & Bowl Feeder",
  },
  {
    id: "gal-6",
    src: "/real-machine1.jpeg",
    alt: "Stainless steel semi-automatic capping and liquid filling bench machines",
    category: "Machinery",
    title: "SS Benchtop Filling & Capping Series",
  },
  {
    id: "gal-7",
    src: "/im-products/im-2855545201373-2.jpeg",
    alt: "Automatic Four Head Liquid Filling Machine",
    category: "Machinery",
    title: "Automatic Four-Head Liquid Filler",
  },
  {
    id: "gal-8",
    src: "/im-products/im-2855711243673-1.jpeg",
    alt: "Four Head Rotary ROPP Cap Sealing Machine",
    category: "Machinery",
    title: "4-Head Rotary ROPP Cap Sealing Machine",
  },
  {
    id: "gal-9",
    src: "/im-products/im-2855711243862-1.jpg",
    alt: "Continuous Induction Cap Sealing Machine",
    category: "Machinery",
    title: "Continuous Induction Cap Sealing Machine",
  },
  {
    id: "gal-10",
    src: "/im-products/im-2855586136288-1.jpeg",
    alt: "Rotary Glass Bottle Washing and Rinsing Machine",
    category: "Machinery",
    title: "Rotary Bottle Washing & Rinsing Machine",
  },
  {
    id: "gal-11",
    src: "/im-products/im-2855586156597-1.png",
    alt: "Automatic Bottle Sticker Labelling Machine",
    category: "Machinery",
    title: "Automatic Sticker Labelling Machine",
  },
  {
    id: "gal-12",
    src: "/real-capping-machine.jpeg",
    alt: "Precision 4-roller stainless steel ROPP capping head",
    category: "Spare Parts",
    title: "4-Roller ROPP Capping Head",
  },
  {
    id: "gal-13",
    src: "/real-star-plate.jpeg",
    alt: "Machined stainless steel bottle star wheel plate",
    category: "Spare Parts",
    title: "SS Bottle Star Wheel Plate",
  },
  {
    id: "gal-14",
    src: "/real-capping-assembly.jpeg",
    alt: "Complete capping spindle column and gear assembly",
    category: "Spare Parts",
    title: "Main Capping Spindle & Turret Column",
  },
  {
    id: "gal-15",
    src: "/real-giva-assembly.jpeg",
    alt: "Geneva mechanism indexing and star wheel drive assembly",
    category: "Spare Parts",
    title: "Geneva Indexing Drive Assembly",
  },
  {
    id: "gal-16",
    src: "/New2.jpeg",
    alt: "Open screw capping chuck jaws and drive housing",
    category: "Spare Parts",
    title: "Screw Capping Chuck & Drive Assembly",
  },
  {
    id: "gal-17",
    src: "/im-products/im-2855711244591-1.jpg",
    alt: "Magnetic torque capping head spare part",
    category: "Spare Parts",
    title: "Magnetic Torque Capping Head",
  },
  {
    id: "gal-18",
    src: "/im-products/im-2855645384397-1.jpeg",
    alt: "SS 316L volumetric piston filling syringe pump",
    category: "Spare Parts",
    title: "SS 316L Volumetric Filling Syringe",
  },
];
