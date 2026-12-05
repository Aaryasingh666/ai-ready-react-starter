import Home from "@/pages/Home";
import About from "@/pages/About";
import Policy from "@/pages/Policy";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";
import { Routes, Route } from "react-router";
import ErrorBoundary from "@/components/common/ErrorBoundary";

const App = () => {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/policy" element={<Policy />} />
        <Route path="/not-found" element={<NotFound />} />
      </Routes>
    </ErrorBoundary>
  );
};

export default App;
