import { Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";

export default function MenuVertical() {
  return (
    <div
      style={{
        width: "200px",
        height: "100vh",
        backgroundColor: "#212529",
        position: "fixed",
        top: 0,
        left: 0
      }}
    >
      <h4 className="text-white text-center mt-3">Menu</h4>

      <Nav className="flex-column mt-4">

        <Nav.Link as={NavLink} to="/" className="text-white">
          Inicio
        </Nav.Link>

        <Nav.Link as={NavLink} to="/iniciorb" className="text-white">
          InicioRB
        </Nav.Link>

        <Nav.Link as={NavLink} to="/cardrb" className="text-white">
          CardRB
        </Nav.Link>

      </Nav>
    </div>
  );
}