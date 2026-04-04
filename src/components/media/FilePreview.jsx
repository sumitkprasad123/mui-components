import { Box, Typography } from "@mui/material";
import React from "react";

const FilePreview = ({ preview, type }) => {
  if (!preview) return null;

  if (type === "image") {
    return (
      <Box mt={2}>
        <Typography>Image Preview:</Typography>
        <img src={preview} alt="preview" width="600" />
      </Box>
    );
  }

  if (type === "xml") {
    return (
      <Box mt={2}>
        <Typography>XML Loaded ✅</Typography>
      </Box>
    );
  }

  return null;
};

export default FilePreview;
