import { useNavigate } from "react-router-dom";
import { Container, Button } from "react-bootstrap";
import "./Inicio.css";

function Inicio() {
  const navigate = useNavigate();

  return (
    <div className="inicio-container">
      <Container className="text-center py-5">
        <div className="logo-container mb-4">
          <img
            src="https://enes.unam.mx/uploads/1/1/8/1/118158124/published/utl-acambaro.png?1544046187"
            alt="UTL Logo"
            className="utl-logo mb-3"
          />
          <div className="tic-logo">
            <h1 className="display-4 fw-bold">TIC</h1>
            <div className="color-squares">
              <span className="square"></span>
              <span className="square"></span>
              <span className="square"></span>
              <span className="square"></span>
            </div>
          </div>
        </div>

        <h2 className="display-5 mb-3">Congreso de</h2>
        <h3 className="h4 mb-5">Tecnologías de la Información</h3>
        <Button
          variant="primary"
          size="lg"
          onClick={() => navigate("/participantes")}
          className="px-5 py-3"
        >
          Entrar
        </Button>
      </Container>
    </div>
  );
}

export default Inicio;
