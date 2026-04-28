import { Container, Card, Button } from "react-bootstrap";

export default function CardRB() {
  return (
    <Container
      className="mt-4 p-4"
      style={{
        backgroundColor: "#f8f9fa",
        borderRadius: "10px"
      }}
    >
      <Card style={{ width: "300px" }}>
        <Card.Img
          variant="top"
          src="https://picsum.photos/300/200"
        />
        <Card.Body>
          <Card.Title>EJEMPLO</Card.Title>
          <Card.Text>Ejemplo Card Bootstrap</Card.Text>
          <Button variant="dark">Aceptar</Button>
        </Card.Body>
      </Card>
    </Container>
  );
}