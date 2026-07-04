// Chart color roles, validated for CVD-safety and contrast per the dataviz palette.
export const chartColors = {
  light: {
    surface: "#fcfcfb",
    textPrimary: "#0b0b0b",
    textSecondary: "#52514e",
    muted: "#898781",
    grid: "#e1e0d9",
    axis: "#c3c2b7",
    blue: "#2a78d6",
    violet: "#4a3aa7",
    green: "#008300",
    red: "#e34948",
  },
  dark: {
    surface: "#1a1a19",
    textPrimary: "#ffffff",
    textSecondary: "#c3c2b7",
    muted: "#898781",
    grid: "#2c2c2a",
    axis: "#383835",
    blue: "#3987e5",
    violet: "#9085e9",
    green: "#008300",
    red: "#e66767",
  },
};

export const getChartColors = (theme) => chartColors[theme] || chartColors.light;
