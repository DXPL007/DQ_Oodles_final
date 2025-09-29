export interface ColorPalette {
  name: string;
  colors: [string, string, string, string]; // [primary, light, white/dark, accent]
  text: string; // Main text color - simple and direct
  textColors: [string, string, string, string]; // [text on primary, text on light, text on white/dark, text on accent]
  cardColors: [string, string]; // [card background, card text] for proper contrast
  isDark: boolean;
  buttonTextColor?: string; // Optional specific button text color for better contrast
}

export const COLOR_PALETTES: ColorPalette[] = [
  // Light themes
  {
    name: "Pink Theme",
    colors: ["#E6649C", "#FCF3F9", "#FFFFFF", "#1e293b"],
    text: "#1e293b", // Dark text for light theme
    textColors: ["#FFFFFF", "#1e293b", "#1e293b", "#FFFFFF"],
    cardColors: ["#FFFFFF", "#1e293b"], // White cards with dark text
    isDark: false
  },
  {
    name: "Ocean Blue",
    colors: ["#3B82F6", "#EFF6FF", "#F8FAFC", "#1e293b"],
    text: "#1e293b", // Dark text for light theme
    textColors: ["#FFFFFF", "#1e293b", "#1e293b", "#FFFFFF"],
    cardColors: ["#FFFFFF", "#1e293b"], // White cards with dark text
    isDark: false
  },
  {
    name: "Emerald Green",
    colors: ["#10B981", "#ECFDF5", "#F9FAFB", "#1e293b"],
    text: "#1e293b", // Dark text for light theme
    textColors: ["#FFFFFF", "#1e293b", "#1e293b", "#FFFFFF"],
    cardColors: ["#FFFFFF", "#1e293b"], // White cards with dark text
    isDark: false
  },
  {
    name: "Purple Elegance",
    colors: ["#8B5CF6", "#F3E8FF", "#FEFEFE", "#1e293b"],
    text: "#1e293b", // Dark text for light theme
    textColors: ["#FFFFFF", "#1e293b", "#1e293b", "#FFFFFF"],
    cardColors: ["#FFFFFF", "#1e293b"], // White cards with dark text
    isDark: false
  },
  {
    name: "Sunset Orange",
    colors: ["#F59E0B", "#FEF3C7", "#FFFBEB", "#1e293b"],
    text: "#1e293b", // Dark text for light theme
    textColors: ["#FFFFFF", "#1e293b", "#1e293b", "#FFFFFF"],
    cardColors: ["#FFFFFF", "#1e293b"], // White cards with dark text
    isDark: false
  },
  {
    name: "Rose Gold",
    colors: ["#EC4899", "#FCE7F3", "#FDF2F8", "#1e293b"],
    text: "#1e293b", // Dark text for light theme
    textColors: ["#FFFFFF", "#1e293b", "#1e293b", "#FFFFFF"],
    cardColors: ["#FFFFFF", "#1e293b"], // White cards with dark text
    isDark: false
  },
  {
    name: "Teal Fresh",
    colors: ["#14B8A6", "#F0FDFA", "#F7FFFE", "#1e293b"],
    text: "#1e293b", // Dark text for light theme
    textColors: ["#FFFFFF", "#1e293b", "#1e293b", "#FFFFFF"],
    cardColors: ["#FFFFFF", "#1e293b"], // White cards with dark text
    isDark: false
  },
  {
    name: "Indigo Professional",
    colors: ["#6366F1", "#EEF2FF", "#F8FAFC", "#1e293b"],
    text: "#1e293b", // Dark text for light theme
    textColors: ["#FFFFFF", "#1e293b", "#1e293b", "#FFFFFF"],
    cardColors: ["#FFFFFF", "#1e293b"], // White cards with dark text
    isDark: false
  },
  // Dark themes
  {
    name: "Pink Dark",
    colors: ["#E6649C", "#2D1B2E", "#1a1a1a", "#F8F9FA"],
    text: "#F8F9FA", // Light text for dark theme
    textColors: ["#FFFFFF", "#F8F9FA", "#F8F9FA", "#1a1a1a"],
    cardColors: ["#374151", "#F8F9FA"], // Dark gray cards with light text
    isDark: true
  },
  {
    name: "Ocean Blue Dark",
    colors: ["#3B82F6", "#1E293B", "#0F172A", "#F8F9FA"],
    text: "#F8F9FA", // Light text for dark theme
    textColors: ["#FFFFFF", "#F8F9FA", "#F8F9FA", "#0F172A"],
    cardColors: ["#374151", "#F8F9FA"], // Dark gray cards with light text
    isDark: true
  },
  {
    name: "Emerald Green Dark",
    colors: ["#10B981", "#1F2937", "#111827", "#F8F9FA"],
    text: "#F8F9FA", // Light text for dark theme
    textColors: ["#FFFFFF", "#F8F9FA", "#F8F9FA", "#111827"],
    cardColors: ["#374151", "#F8F9FA"], // Dark gray cards with light text
    isDark: true
  },
  {
    name: "Purple Dark",
    colors: ["#8B5CF6", "#2D1B69", "#1a1a2e", "#F8F9FA"],
    text: "#F8F9FA", // Light text for dark theme
    textColors: ["#FFFFFF", "#F8F9FA", "#F8F9FA", "#1a1a2e"],
    cardColors: ["#374151", "#F8F9FA"], // Dark gray cards with light text
    isDark: true
  },
  {
    name: "Sunset Orange Dark",
    colors: ["#F59E0B", "#3D2914", "#2D1B0A", "#F8F9FA"],
    text: "#F8F9FA", // Light text for dark theme
    textColors: ["#FFFFFF", "#F8F9FA", "#F8F9FA", "#2D1B0A"],
    cardColors: ["#374151", "#F8F9FA"], // Dark gray cards with light text
    isDark: true
  },
  {
    name: "Rose Gold Dark",
    colors: ["#EC4899", "#3D1A2E", "#2D1420", "#F8F9FA"],
    text: "#F8F9FA", // Light text for dark theme
    textColors: ["#FFFFFF", "#F8F9FA", "#F8F9FA", "#2D1420"],
    cardColors: ["#374151", "#F8F9FA"], // Dark gray cards with light text
    isDark: true
  },
  {
    name: "Teal Fresh Dark",
    colors: ["#14B8A6", "#1F3A37", "#0F2A27", "#F8F9FA"],
    text: "#F8F9FA", // Light text for dark theme
    textColors: ["#FFFFFF", "#F8F9FA", "#F8F9FA", "#0F2A27"],
    cardColors: ["#374151", "#F8F9FA"], // Dark gray cards with light text
    isDark: true
  },
  {
    name: "Indigo Dark",
    colors: ["#6366F1", "#2D2F69", "#1E1F3A", "#F8F9FA"],
    text: "#F8F9FA", // Light text for dark theme
    textColors: ["#FFFFFF", "#F8F9FA", "#F8F9FA", "#1E1F3A"],
    cardColors: ["#374151", "#F8F9FA"], // Dark gray cards with light text
    isDark: true
  },
  // Additional unique themes
  {
    name: "Coral Sunset",
    colors: ["#FF6B6B", "#FFF5F5", "#FFFFFF", "#2D3748"],
    text: "#2D3748", // Dark text for light theme
    textColors: ["#FFFFFF", "#2D3748", "#2D3748", "#FFFFFF"],
    cardColors: ["#FFFFFF", "#2D3748"], // White cards with dark text
    isDark: false
  },
  {
    name: "Mint Fresh",
    colors: ["#4ECDC4", "#F0FFFE", "#FAFFFE", "#2D3748"],
    text: "#2D3748", // Dark text for light theme
    textColors: ["#FFFFFF", "#2D3748", "#2D3748", "#FFFFFF"],
    cardColors: ["#FFFFFF", "#2D3748"], // White cards with dark text
    isDark: false
  },
  {
    name: "Midnight Blue",
    colors: ["#4A90E2", "#0D1B2A", "#0A1628", "#F1F5F9"],
    text: "#F1F5F9", // Light text for dark theme
    textColors: ["#FFFFFF", "#F1F5F9", "#F1F5F9", "#0A1628"],
    cardColors: ["#1E293B", "#F1F5F9"], // Dark blue cards with light text
    isDark: true
  },
  {
    name: "Forest Green",
    colors: ["#2ECC71", "#0F2419", "#0A1F14", "#F0FDF4"],
    text: "#F0FDF4", // Light text for dark theme
    textColors: ["#FFFFFF", "#F0FDF4", "#F0FDF4", "#0A1F14"],
    cardColors: ["#1F2937", "#F0FDF4"], // Dark green cards with light text
    isDark: true
  },
  {
    name: "Lime Green Dark",
    colors: ["#9EF01A", "#000000", "#000000", "#FFFFFF"],
    text: "#FFFFFF", // Light text for dark theme
    textColors: ["#FFFFFF", "#FFFFFF", "#FFFFFF", "#0f1f05"], // Keep white for general text
    cardColors: ["#1F2937", "#FFFFFF"], // Dark cards with white text
    isDark: true,
    buttonTextColor: "#000000" // Specific button text color for better contrast
  }
];

// Helper function to get the default palette index for a template
export const getDefaultPaletteIndex = (templateId: string): number => {
  switch (templateId) {
    case 'template2':
      // Find the index of "Lime Green Dark" theme
      return COLOR_PALETTES.findIndex(palette => palette.name === "Lime Green Dark");
    case 'template1':
    default:
      // Default to first palette (Pink Theme)
      return 0;
  }
};