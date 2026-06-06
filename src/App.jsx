import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Intro from "./components/Intro";
import Portfolio from "./pages/Portfolio";
import Cursor from "./components/Cursor";

import bgImage from "./assets/cyber-bg.png";

function App() {
  return (
    <>
      {/* Premium Custom Cursor */}
      <Cursor />

      {/* Full Website Animated Background */}
      <div
        className="animated-bg"
        style={{
          backgroundImage: `url(${bgImage})`,
        }}
      ></div>

      {/* Router */}
      <BrowserRouter>
        <Routes>

          {/* Intro Page */}
          <Route
            path="/"
            element={<Intro />}
          />

          {/* Portfolio Page */}
          <Route
            path="/portfolio"
            element={<Portfolio />}
          />

        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;