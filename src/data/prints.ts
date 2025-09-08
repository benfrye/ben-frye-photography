export interface PrintSize {
  size: string;
  description: string;
  price: number;
}

export interface Print {
  id: number;
  title: string;
  image: string;
  sizes: PrintSize[];
  inStock: boolean;
  category?: string;
  description?: string;
}

export const printSizes: PrintSize[] = [
  {
    size: "3x4.5",
    description: "3×4.5\" (½\" border)",
    price: 25
  },
  {
    size: "9x13.5", 
    description: "9×13.5\" (1\" border)",
    price: 75
  },
  {
    size: "15x22.5",
    description: "15×22.5\" (1\" border)", 
    price: 150
  }
];

export const availablePrints: Print[] = [
  {
    id: 1,
    title: "Downtown Energy",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=900&fit=crop&sat=-100",
    sizes: printSizes,
    inStock: true,
    category: "Street Photography",
    description: "Captured during the golden hour in downtown, this image embodies the vibrant energy of urban life."
  },
  {
    id: 2,
    title: "Concert Moment",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=900&fit=crop&sat=-100", 
    sizes: printSizes,
    inStock: true,
    category: "Music Photography",
    description: "An intimate moment captured during a live performance, showcasing the connection between artist and audience."
  }
];