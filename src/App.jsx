import { Route, Routes } from "react-router-dom";
import "./App.css";
import { Home } from "./pages/Home";
import { Auth } from "./pages/Auth";
import { CheckOuts } from "./pages/CheckOuts";
import { Navbar } from "./Components/Navbar";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/checkout" element={<CheckOuts />} />
      </Routes>
    </div>
  );
}

export default App;
