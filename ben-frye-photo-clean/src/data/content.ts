export const siteContent = {
  // Site metadata
  site: {
    title: "Ben Frye Photography",
    description: "Street Photography & Live Music - Capturing authentic moments in urban environments and music venues.",
    author: "Ben Frye",
    email: "contact@benfryephoto.com",
    instagram: "@benfryephoto",
    domain: "benfryephoto.com"
  },

  // Navigation
  navigation: {
    brand: "Ben Frye",
    links: [
      { label: "HOME", href: "#home" },
      { label: "PORTFOLIO", href: "#portfolio" },
      { label: "PRINTS", href: "#prints" },
      { label: "ABOUT", href: "#about" },
      { label: "CONTACT", href: "#contact" }
    ]
  },

  // Hero section
  hero: {
    title: "Ben Frye",
    subtitle: "Street Photography & Live Music",
    description: "Capturing authentic moments in urban environments and music venues. Each frame documents genuine human connections and cultural experiences.",
    ctaButtons: [
      { label: "View Work", href: "#portfolio", variant: "primary", icon: "eye" },
      { label: "Shop Prints", href: "#prints", variant: "secondary", icon: "printer" }
    ]
  },

  // Portfolio section
  portfolio: {
    title: "Selected Work",
    description: "A curated collection spanning street photography, live music documentation, and public events. Click to explore each series in detail."
  },

  // Prints section  
  prints: {
    title: "Limited Prints",
    description: "Museum-quality prints available in three carefully considered sizes. Each piece is printed to order on archival paper.",
    details: {
      title: "Print Details",
      description: "Printed on archival fine art paper using pigment inks. Each print includes specified borders and ships within 5-7 business days. Carefully packaged for safe delivery nationwide."
    }
  },

  // About section
  about: {
    title: "About Ben",
    bio: [
      "Street photographer specializing in capturing the authentic energy of urban life and live music scenes. My work focuses on genuine human moments and the cultural experiences that define our communities.",
      "Having participated in several group shows and artist exchanges, I believe in the power of photography to document and celebrate the vibrant life happening all around us.",
      "When I'm not wandering the streets with my camera, you'll find me at local venues capturing the raw energy of live performances and the connection between artists and their audiences."
    ],
    exhibitions: {
      title: "Recent Exhibitions",
      items: [
        "[Group Show Name] - [Venue] - [Year]",
        "[Artist Exchange] - [Location] - [Year]", 
        "[Exhibition Name] - [Gallery] - [Year]"
      ]
    },
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop"
  },

  // Contact section
  contact: {
    title: "Get In Touch",
    description: "Interested in commissioning work, purchasing prints, or collaborating on a project? I'd love to hear from you.",
    form: {
      namePlaceholder: "Name",
      emailPlaceholder: "Email", 
      messagePlaceholder: "Message",
      submitLabel: "Send Message"
    }
  }
};