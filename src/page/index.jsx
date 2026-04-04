import React from "react";
import { Stack } from "@mui/material";
import { Link, Outlet } from "react-router-dom";

const Home = () => {
  return (
    <>
      <Stack
        direction="row"
        spacing={2}
        justifyContent="flex-start"
        alignItems="center"
        padding={2}
        pl={5}
        backgroundColor="#f5f5f5"
      >
        <Link to="/file-uploader" style={{ textDecoration: "none" }}>
          File
        </Link>
        <Link to="/mui" style={{ textDecoration: "none" }}>
          MUI Component
        </Link>
      </Stack>
      <Outlet />
    </>
  );
};

export default Home;
