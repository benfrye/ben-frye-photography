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
    heroImage: "http://benfrye.synology.me/ben/photography/projects/through_this_to_that/Spectator.jpg",
    images: [
      "http://benfrye.synology.me/ben/photography/projects/through_this_to_that/Reseeding.jpg",
      "http://benfrye.synology.me/ben/photography/projects/through_this_to_that/Performers_I.jpg",
      "http://benfrye.synology.me/ben/photography/projects/through_this_to_that/Performers_II.jpg",
      "http://benfrye.synology.me/ben/photography/projects/through_this_to_that/Performers_III.jpg",
      "http://benfrye.synology.me/ben/photography/projects/through_this_to_that/Bubbles.jpg",
      "http://benfrye.synology.me/ben/photography/projects/through_this_to_that/Printing.jpg",
      "http://benfrye.synology.me/ben/photography/projects/through_this_to_that/Burning.jpg",
      "http://benfrye.synology.me/ben/photography/projects/through_this_to_that/Leviathan.jpg",
      "http://benfrye.synology.me/ben/photography/projects/through_this_to_that/I_Do_the_Work_--_Pickles.jpg",
      "http://benfrye.synology.me/ben/photography/projects/through_this_to_that/Magnolia_Leaves.jpg",
      "http://benfrye.synology.me/ben/photography/projects/through_this_to_that/Spectator.jpg",
      "http://benfrye.synology.me/ben/photography/projects/through_this_to_that/All_Seeing_Eye_--_Jaguardini.jpg",
      "http://benfrye.synology.me/ben/photography/projects/through_this_to_that/Partygoers_I.jpg",
      "http://benfrye.synology.me/ben/photography/projects/through_this_to_that/Partygoers_II.jpg",
      "http://benfrye.synology.me/ben/photography/projects/through_this_to_that/Partygoers_III.jpg",
      "http://benfrye.synology.me/ben/photography/projects/through_this_to_that/Partygoers_IV.jpg",
      "http://benfrye.synology.me/ben/photography/projects/through_this_to_that/Partygoers_V.jpg"
    ],
    year: "2024",
    slug: "street-life"
  }
];