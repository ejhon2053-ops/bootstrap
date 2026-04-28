import { Container, Button } from "react-bootstrap";

export default function Inicio() {
  return (
    <Container
      className="mt-4 p-4"
      style={{
        backgroundColor: "#1DEC7E", // azul claro
        borderRadius: "10px"
      }}
    >
      <h1 className="text-primary">Inicio</h1>
      <Button variant="primary">Aceptar</Button>
    </Container>
  );
}