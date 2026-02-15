import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Analysis from "./pages/Analysis";
import Review from "./pages/Review";
import Header from "./components/layout/Header";
import Job from "./pages/Job";

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/job" element={<Job />} />
        <Route path="/job/:id" element={<Analysis />} />
        <Route path="/analyse/:id/review" element={<Review />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
