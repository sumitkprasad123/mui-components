import { Box, Typography } from "@mui/material";
import React, { useState } from "react";
import { readImage, readXML, validateFile } from "./function";
import { SUPPORTED_TYPES } from "../../utils/constant";
import FileInput from "./FileInput";
import FilePreview from "./FilePreview";
import { ErrorMessage } from "formik";

const FileUpload = ({ name, setFieldValue, setFieldError }) => {
  const [preview, setPreview] = useState(null);
  const [type, setType] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFile = async (file) => {
    setPreview(null);
    setType(null);
    setFieldError(name, "");
    setLoading(true);

    try {
      const error = validateFile(file);
      if (error) {
        setFieldError(name, error);
        return;
      }

      if (SUPPORTED_TYPES.IMAGE.includes(file.type)) {
        const result = await readImage(file);
        setPreview(result);
        setType("image");
      } else if (SUPPORTED_TYPES.XML.includes(file.type)) {
        await readXML(file);

        setType("xml");
      } else {
        setType("pdf");
      }
      setFieldValue(name, file);
    } catch (error) {
      setFieldError(name, error.message);
    } finally {
      setLoading(false);
    }
  };
  console.log("preview", preview);

  return (
    <Box>
      <FileInput onSelect={handleFile} loading={loading} />

      <FilePreview preview={preview} type={type} />

      <Typography color="error" variant="body2">
        <ErrorMessage name={name} />
      </Typography>
    </Box>
  );
};

export default FileUpload;
