
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App";
import Top from "./components/javaniHomeHeaderMain";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Top />} />
          <Route path="products" element={null} />
          <Route path="about" element={null} />
          <Route path="service" element={null} />
          <Route path="contacts" element={null} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
