import React from "react";
import { Formik } from "formik";
import { TextField, Button, Box } from "@mui/material";
import FileUpload from "../../components/media";

const FileUploader = () => {
  return (
    <Formik
      initialValues={{
        name: "",
        email: "",
        file: null,
      }}
      validate={(values) => {
        const errors = {};

        if (!values.name) {
          errors.name = "Name is required";
        }

        if (!values.email) {
          errors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(values.email)) {
          errors.email = "Invalid email format";
        }

        if (!values.file) {
          errors.file = "File is required";
        }

        return errors;
      }}
      onSubmit={(values) => {
        console.log("Form Data:", values);
      }}
    >
      {(formik) => (
        <Box
          component="form"
          onSubmit={formik.handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 2, width: 300 }}
        >
          <TextField
            label="Name"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.name && Boolean(formik.errors.name)}
            helperText={formik.touched.name && formik.errors.name}
          />

          <TextField
            label="Email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />

          {/* ✅ same fix applies */}
          <FileUpload
            name="file"
            setFieldValue={formik.setFieldValue}
            setFieldError={formik.setFieldError}
          />

          {formik.errors.file && (
            <span style={{ color: "red", fontSize: "12px" }}>
              {formik.errors.file}
            </span>
          )}

          <Button type="submit" variant="contained">
            Submit
          </Button>
        </Box>
      )}
    </Formik>
  );
};

export default FileUploader;
