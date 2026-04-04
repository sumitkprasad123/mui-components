import { Button } from "@mui/material";
import React from "react";

const FileInput = ({ onSelect, loading }) => {
  return (
    <Button variant="contained" component="label" disabled={loading}>
      {loading ? "Processing..." : "Upload File"}
      <input hidden type="file" onChange={(e) => onSelect(e.target.files[0])} />
    </Button>
  );
};

export default FileInput;
