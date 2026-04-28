import { Container, Button } from "react-bootstrap";

export default function InicioRB() {
  return (
    <Container
      className="mt-4 p-4"
      style={{
        backgroundColor: "#E71224", // rojo claro
        borderRadius: "10px"
      }}
    >
      <h1 className="text-danger">React Bootstrap</h1>
      <Button variant="danger">Aceptar</Button>
    </Container>
  );
}