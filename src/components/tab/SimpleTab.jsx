import { Tab, Tabs } from "@mui/material";
import React from "react";

const SimpleTab = () => {
  const [value, setValue] = React.useState(0);
  return (
    <>
      <Tabs
        value={value}
        onChange={(event, newValue) => setValue(newValue)}
        variant="scrollable"
        scrollButtons="auto"
        sx={{ borderBottom: 1, borderColor: "divider", width: "500px" }}
      >
        <Tab label="Item One" value={0}>
          Item one
        </Tab>
        <Tab label="Item Two" value={1}>
          Item two
        </Tab>
        <Tab label="Item Three" value={3}>
          Item three
        </Tab>
        <Tab label="Item Four" value={4}>
          Item four
        </Tab>
        <Tab label="Item Five" value={5}>
          Item five
        </Tab>
      </Tabs>
      {value === 0 && <div>Item one</div>}
      {value === 1 && <div>Item two</div>}
      {value === 3 && <div>Item three</div>}
      {value === 4 && <div>Item four</div>}
      {value === 5 && <div>Item five</div>}
    </>
  );
};

export default SimpleTab;
