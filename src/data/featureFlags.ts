// Feature flags to control what's visible on the site
export const featureFlags = {
  // E-commerce features
  enablePrints: false, // Set to true when ready to sell prints
  enableShopButton: false, // Set to true to show "Shop Prints" button in hero
  
  // Future features you might want to toggle
  enableContact: true,
  enableAbout: true,
  enablePortfolio: true,
} as const;

// Helper function to check if a feature is enabled
export const isFeatureEnabled = (feature: keyof typeof featureFlags): boolean => {
  return featureFlags[feature];
};