import { Stack } from "@mui/material";
import React from "react";
import { Link, Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <>
      <Stack
        direction="row"
        spacing={2}
        justifyContent="flex-end"
        alignItems="center"
        pl={5}
        // backgroundColor="#fecbcb"
      >
        <Link to="/mui/tab" style={{ textDecoration: "none" }}>
          TAB
        </Link>
        <Link to="/mui/button" style={{ textDecoration: "none" }}>
          BUTTON
        </Link>
      </Stack>
      <div>Dashboard</div>
      <Outlet />
    </>
  );
};

export default Dashboard;
