export const siteContent = {
  // Site metadata
  site: {
    title: "Ben Frye Photography",
    description: "Street Photography & Live Music - Capturing authentic moments in urban environments and music venues.",
    author: "Ben Frye",
    email: "contact@benfryephoto.com",
    instagram: "@benhamine",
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
    ctaButtons: [
      { label: "View Work", href: "#portfolio", variant: "primary", icon: "eye" },
      { label: "Shop Prints", href: "#prints", variant: "secondary", icon: "printer" }
    ]
  },

  // Portfolio section
  portfolio: {
    title: "Selected Work",
    description: "A curated collection of photographic work. Click to explore each series in detail."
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
    title: "About",
    bio: [
      "Ben Frye (he/him) is a Charlottesville-based photographer exploring the intersections of place, community, and social infrastructure. His work focuses on independent and often precarious spaces such as music venues, grassroots art spaces, DIY hubs, and communal markets, where culture, activism, and self-expression take shape."
    ],
    image: "/images/about/ben-photo.jpg",
    imageCredit: "Photo by Sarah Cramer Shields"
  },

  // Contact section
  contact: {
    title: "Get In Touch",
    description: "Have a question or want to get in touch? I&apos;d love to hear from you.",
    form: {
      namePlaceholder: "Name",
      emailPlaceholder: "Email", 
      messagePlaceholder: "Message",
      submitLabel: "Send Message"
    }
  }
};