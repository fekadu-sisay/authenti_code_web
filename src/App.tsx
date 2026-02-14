import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Analysis from "./pages/Analysis";
import Review from "./pages/Review";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/analyse" element={<Analysis />} />
        <Route path="/review" element={<Review />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
