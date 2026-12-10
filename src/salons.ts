export type When = "Any time" | "Today" | "Tomorrow" | "This weekend";

export interface Salon {
  id: number;
  name: string;
  area: string;
  rating: number;
  reviews: number;
  priceFrom: number;
  services: string[];
  available: Exclude<When, "Any time">[];
  nextSlot: string;
  gradient: string;
}

export const SERVICES = ["Haircut", "Hair color", "Beard & shave", "Spa", "Bridal", "Nails"];
export const AREAS = ["Indiranagar", "Koramangala", "HSR Layout", "Jayanagar", "Whitefield"];
export const WHEN: When[] = ["Any time", "Today", "Tomorrow", "This weekend"];

export const salons: Salon[] = [
  { id: 1, name: "Studio Mirror", area: "Indiranagar", rating: 4.8, reviews: 212, priceFrom: 600,
    services: ["Haircut", "Hair color", "Bridal"], available: ["Today", "Tomorrow", "This weekend"], nextSlot: "Today, 4:30 PM",
    gradient: "linear-gradient(135deg,#e9d8d0,#c9a9a6)" },
  { id: 2, name: "The Loft Salon", area: "Koramangala", rating: 4.7, reviews: 168, priceFrom: 500,
    services: ["Haircut", "Beard & shave", "Spa"], available: ["Today", "This weekend"], nextSlot: "Today, 6:00 PM",
    gradient: "linear-gradient(135deg,#d9dde3,#9aa5b1)" },
  { id: 3, name: "Noir Barber Co.", area: "HSR Layout", rating: 4.9, reviews: 304, priceFrom: 350,
    services: ["Haircut", "Beard & shave"], available: ["Tomorrow", "This weekend"], nextSlot: "Tomorrow, 11:00 AM",
    gradient: "linear-gradient(135deg,#2b2f36,#59616d)" },
  { id: 4, name: "Brick & Bloom", area: "Jayanagar", rating: 4.6, reviews: 97, priceFrom: 450,
    services: ["Hair color", "Spa", "Nails"], available: ["Today", "Tomorrow"], nextSlot: "Today, 5:15 PM",
    gradient: "linear-gradient(135deg,#6b3b2a,#c28a5a)" },
  { id: 5, name: "Aura Beauty Lounge", area: "Whitefield", rating: 4.5, reviews: 131, priceFrom: 700,
    services: ["Bridal", "Spa", "Nails", "Hair color"], available: ["This weekend"], nextSlot: "Sat, 10:00 AM",
    gradient: "linear-gradient(135deg,#efe0f0,#b78cc0)" },
  { id: 6, name: "Cut & Co.", area: "Koramangala", rating: 4.4, reviews: 76, priceFrom: 300,
    services: ["Haircut", "Beard & shave"], available: ["Today", "Tomorrow", "This weekend"], nextSlot: "Today, 3:45 PM",
    gradient: "linear-gradient(135deg,#dfe8d8,#8fae86)" },
  { id: 7, name: "Velvet Nails Studio", area: "Indiranagar", rating: 4.7, reviews: 142, priceFrom: 550,
    services: ["Nails", "Spa"], available: ["Tomorrow", "This weekend"], nextSlot: "Tomorrow, 2:00 PM",
    gradient: "linear-gradient(135deg,#f6d9dc,#d98b97)" },
  { id: 8, name: "Roots & Ritual", area: "HSR Layout", rating: 4.8, reviews: 189, priceFrom: 800,
    services: ["Hair color", "Haircut", "Spa", "Bridal"], available: ["Today", "This weekend"], nextSlot: "Today, 7:00 PM",
    gradient: "linear-gradient(135deg,#d8e3e6,#7fa5ad)" },
];
