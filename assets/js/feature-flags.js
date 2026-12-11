window.SITE_FEATURES = {
  // Use "open" for the live website and "maintenance" for the default
  // Home-page overlay. Non-Home pages remain covered by the full notice.
  maintenanceMode: "open",
  // External project cards are independent from their project websites.
  // Turn a card off here when a project is withdrawn or temporarily unavailable;
  // keep its source and registry record for later restoration.
  coawstScsProjects: false,
  // Control the two PREP-AQUA surfaces independently.
  prepAquaHome: false,
  prepAquaProjects: false,
  // Optional doorway to the independent Of Love and Family module.
  // Derived from module-status.js; do not add a separate navigation switch.
  loveAndFamilyHome: window.LOVE_FAMILY_MODULE?.enabled !== false
};

