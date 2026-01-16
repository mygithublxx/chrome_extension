import React from "react";
import ReactDOM from "react-dom/client";
import Penal from ".";
import "@/styles/tailwind.css";
import "antd/dist/reset.css";

const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(
  <React.StrictMode>
    <Penal />
  </React.StrictMode>
);
