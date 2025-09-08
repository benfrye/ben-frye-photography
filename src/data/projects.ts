export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  heroImage: string;
  images: string[];
  year: string;
  slug?: string;
}

export const portfolioProjects: Project[] = [
  {
    id: 1,
    title: "Through This, To That",
    category: "Gallery Show",
    description: "These pieces explore the changing landscape of communal spaces in Charlottesville through photography. Focusing on active gatherings, disappearing venues, and the remains of lost spaces, it reflects on how communities adapt, re-form, or fade. The resulting images offer a momentary glimpse into the city’s shifting social infrastructure.",
    heroImage: "/images/portfolio/through-this-to-that/Spectator.jpg",
    images: [
      "/images/portfolio/through-this-to-that/Reseeding.jpg",
      "/images/portfolio/through-this-to-that/Performers_I.jpg",
      "/images/portfolio/through-this-to-that/Performers_II.jpg",
      "/images/portfolio/through-this-to-that/Performers_III.jpg",
      "/images/portfolio/through-this-to-that/Bubbles.jpg",
      "/images/portfolio/through-this-to-that/Printing.jpg",
      "/images/portfolio/through-this-to-that/Burning.jpg",
      "/images/portfolio/through-this-to-that/Leviathan.jpg",
      "/images/portfolio/through-this-to-that/I_Do_the_Work_--_Pickles.jpg",
      "/images/portfolio/through-this-to-that/Magnolia_Leaves.jpg",
      "/images/portfolio/through-this-to-that/Spectator.jpg",
      "/images/portfolio/through-this-to-that/All_Seeing_Eye_--_Jaguardini.jpg",
      "/images/portfolio/through-this-to-that/Partygoers_I.jpg",
      "/images/portfolio/through-this-to-that/Partygoers_II.jpg",
      "/images/portfolio/through-this-to-that/Partygoers_III.jpg",
      "/images/portfolio/through-this-to-that/Partygoers_IV.jpg",
      "/images/portfolio/through-this-to-that/Partygoers_V.jpg"
    ],
    year: "2024",
    slug: "street-life"
  }
];