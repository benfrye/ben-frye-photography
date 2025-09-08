export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  heroImage: string;
  images: string[];
  year: string;
  slug: string;
  externalLink?: string; // Optional external link
  externalLinkText?: string; // Optional custom text for the link
}

// Base URL for all projects
const SYNOLOGY_BASE_URL = "http://benfrye.synology.me/ben/photography/projects";

// Helper function to generate image URLs based on project slug
const getProjectImageUrl = (slug: string, filename: string): string => {
  return `${SYNOLOGY_BASE_URL}/${slug}/${filename}`;
};

export const portfolioProjects: Project[] = [
  {
    id: 1,
    title: "Through This, To That",
    category: "Gallery Show, Fellowship",
    description: "A photographic exploration of Charlottesville's evolving social spaces, documenting both vibrant community gatherings and the remnants of venues that have disappeared. This body of work examines how communities adapt and reform in response to changing urban landscapes, capturing moments of connection alongside traces of what has been lost.",
    slug: "through_this_to_that",
    heroImage: getProjectImageUrl("through_this_to_that", "Spectator.jpg"),
    images: [
      "Reseeding.jpg",
      "Performers_I.jpg",
      "Performers_II.jpg",
      "Performers_III.jpg",
      "Bubbles.jpg",
      "Printing.jpg",
      "Burning.jpg",
      "Leviathan.jpg",
      "I_Do_the_Work_--_Pickles.jpg",
      "Magnolia_Leaves.jpg",
      "Spectator.jpg",
      "All_Seeing_Eye_--_Jaguardini.jpg",
      "Partygoers_I.jpg",
      "Partygoers_II.jpg",
      "Partygoers_III.jpg",
      "Partygoers_IV.jpg",
      "Partygoers_V.jpg"
    ].map(filename => getProjectImageUrl("through_this_to_that", filename)),
    year: "2025",
    externalLink: "https://newcityarts.org/exhibitions/2025-fellowship-exhibition", // Optional: link to gallery page
    externalLinkText: "View Exhibition Details" // Optional: custom link text
  },
  {
    id: 2,
    title: "Artist Exchange",
    category: "Special Project",
    description: "My contribution to the New City Arts Artist Exchange, an annual collaborative project where Charlottesville-area artists create and share original works with one another.",
    slug: "2024_artist_exchange",
    heroImage: getProjectImageUrl("2024_artist_exchange", "L1001729.jpg"),
    images: [
      "L1001729.jpg"
    ].map(filename => getProjectImageUrl("2024_artist_exchange", filename)),
    year: "2024",
    externalLink: "https://newcityarts.org/artist-exchange", // Optional: link to gallery page
    externalLinkText: "View Exchange Details" // Optional: custom link text
  },
  {
    id: 3,
    title: "The Legal Aid Justice Center Presents: An Evening with Angela Davis",
    category: "Assignment",
    description: "Event photography from Angela Davis's visit to Charlottesville, documenting the audience and atmosphere of this community gathering organized by the Legal Aid Justice Center.",
    slug: "2025_Angela_Davis",
    heroImage: getProjectImageUrl("2025_Angela_Davis", "L1008293.jpg"),
    images: [
      "L1007732.jpg",
      "L1007909.jpg", 
      "L1007924.jpg",
      "L1007951.jpg",
      "L1007996.jpg",
      "L1008000.jpg",
      "L1008016.jpg", 
      "L1008044.jpg",
      "L1008054.jpg",
      "L1008070.jpg",
      "L1008091.jpg",
      "L1008103.jpg",
      "L1008119.jpg",
      "L1008133.jpg",
      "L1008143.jpg",
      "L1008145.jpg",
      "L1008208.jpg",
      "L1008248.jpg",
      "L1008293.jpg",
      "L1008305.jpg"
    ].map(filename => getProjectImageUrl("2025_Angela_Davis", filename)),
    year: "2025",
    externalLink: "https://theparamount.net/event/an-evening-with-angela-davis/",
    externalLinkText: "View Event Details"
  }
];

// Helper function to get full image URL (use this in components)
export const getImageUrl = (project: Project, filename?: string): string => {
  if (filename) {
    return `${SYNOLOGY_BASE_URL}/${project.slug}/${filename}`;
  }
  // If filename is provided, use it; otherwise use heroImage
  return typeof project.heroImage === 'string' && project.heroImage.includes('http') 
    ? project.heroImage 
    : `${SYNOLOGY_BASE_URL}/${project.slug}/${project.heroImage}`;
};