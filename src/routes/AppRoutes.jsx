import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Video from "../pages/Videos/Videos";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/videos" element={<Video/>} />
    </Routes>
  );
}
