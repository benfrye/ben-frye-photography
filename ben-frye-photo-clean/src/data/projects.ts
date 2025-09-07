export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  images: string[];
  year: string;
  slug?: string;
}

export const portfolioProjects: Project[] = [
  {
    id: 1,
    title: "Street Life",
    category: "Street Photography",
    description: "Capturing the raw energy and authentic moments of urban life",
    images: [
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&h=600&fit=crop"
    ],
    year: "2024",
    slug: "street-life"
  },
  {
    id: 2,
    title: "Live Music Series",
    category: "Music Shows",
    description: "Behind the scenes and on stage at local venues",
    images: [
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800&h=600&fit=crop"
    ],
    year: "2023-2024",
    slug: "live-music-series"
  },
  {
    id: 3,
    title: "Public Gatherings",
    category: "Events",
    description: "Community events, festivals, and public celebrations",
    images: [
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop"
    ],
    year: "2024",
    slug: "public-gatherings"
  },
  {
    id: 5,
    title: "Test",
    category: "Events",
    description: "Community events, festivals, and public celebrations",
    images: [
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop"
    ],
    year: "2024",
    slug: "public-gatherings"
  }
];