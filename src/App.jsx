import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ScrollToTop from "./components/ScrollToTop";
import DetailPage from "./pages/DetailPage";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/item/:itemName" element={<DetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
