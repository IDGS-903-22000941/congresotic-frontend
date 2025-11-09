import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Button, Spinner } from "react-bootstrap";
import { API_URL } from "../config/api";
import "./Gafete.css";

function Gafete() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [participante, setParticipante] = useState(null);
  const [loading, setLoading] = useState(true);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    fetchParticipante();
  }, [id]);

  const fetchParticipante = async () => {
    try {
      const response = await fetch(`${API_URL}/participante/${id}`);
      const data = await response.json();
      setParticipante(data);
    } catch (error) {
      console.error("Error al cargar participante:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Cargando gafete...</p>
      </Container>
    );
  }

  if (!participante) {
    return (
      <Container className="text-center py-5">
        <p>Participante no encontrado</p>
        <Button onClick={() => navigate("/participantes")}>Volver</Button>
      </Container>
    );
  }

  return (
    <Container className="gafete-container py-5">
      <Button
        variant="secondary"
        onClick={() => navigate("/participantes")}
        className="mb-3"
      >
        Volver
      </Button>

      <div className="gafete-wrapper">
        <div
          className={`gafete ${flipped ? "flipped" : ""}`}
          onClick={() => setFlipped(!flipped)}
        >
          <div className="gafete-front">
            <div className="gafete-header">
              <img
                src="https://enes.unam.mx/uploads/1/1/8/1/118158124/published/utl-acambaro.png?1544046187"
                alt="Logo"
                className="gafete-logo"
                width="40"
                height="40"
              />
            </div>
            <div className="gafete-body">
              <img
                src={participante.avatar}
                alt={participante.nombre}
                className="gafete-avatar"
              />
              <h2 className="gafete-nombre">{participante.nombre}</h2>
              <h3 className="gafete-apellidos">{participante.apellidos}</h3>
              <p className="gafete-ocupacion">{participante.ocupacion}</p>
            </div>
            <div className="gafete-footer">
              <p>www.utleon.edu.mx</p>
            </div>
          </div>

          <div className="gafete-back">
            <div className="gafete-header">
              <h4>Información de Contacto</h4>
            </div>
            <div className="gafete-body">
              <div className="contact-info text-center">
                <p>
                  <strong>Email:</strong> {participante.email}
                </p>
                <p>
                  <strong>Twitter:</strong> {participante.twitter}
                </p>
                <p>
                  <strong>Ocupación:</strong> {participante.ocupacion}
                </p>
              </div>
            </div>
            <div className="gafete-footer">
              <p className="small">Click para voltear</p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-3">
        <p className="text-muted">Haz click en el gafete para voltearlo</p>
      </div>
    </Container>
  );
}

export default Gafete;
