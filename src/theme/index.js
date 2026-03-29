import { createTheme } from "@mui/material";
import { palette } from "./palette";
import { typography } from "./typography";
import { compStyleOverride } from "./compStyleOverride";

const themeOptions = {
  direction: "ltr",
  palette,
  mixins: {
    toolbar: {
      minHeight: "48px",
      "@media (min-width:600px)": {
        minHeight: "48px",
      },
    },
  },
  typography,
  components: compStyleOverride,
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  // spacing: f r()
  // shape: {}
  // containerQueries: f a()
  // applyStyles: f n()
  // shadows: []
  // transitions: {}
  // zIndex: {}
  // toRuntimeSource: f a()
  // alpha: f alpha()
  // lighten: f lighten()
  // darken: f darken()
};

const theme = createTheme(themeOptions);
export default theme;
