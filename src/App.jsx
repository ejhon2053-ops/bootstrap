import { BrowserRouter, Routes, Route } from "react-router-dom";
import MenuVertical from "./components/MenuVertical";
import Inicio from "./components/Inicio";
import InicioRB from "./components/InicioRB";
import CardRB from "./components/CardRB";

function App() {
  return (
    <BrowserRouter>

      <MenuVertical />

      <div style={{ marginLeft: "220px", padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/iniciorb" element={<InicioRB />} />
          <Route path="/cardrb" element={<CardRB />} />
        </Routes>
      </div>

    </BrowserRouter>
  );
}

export default App;