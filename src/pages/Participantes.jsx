import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { API_URL } from "../config/api";
import "./Participantes.css";

function Participantes() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [participantes, setParticipantes] = useState([]);
  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("search") || ""
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchParticipantes();
  }, [searchParams]);

  const fetchParticipantes = async () => {
    try {
      setLoading(true);
      const query = searchParams.get("search") || "";
      const url = query
        ? `${API_URL}/listado?q=${query}`
        : `${API_URL}/listado`;

      const response = await fetch(url);
      const data = await response.json();
      setParticipantes(data);
    } catch (error) {
      console.error("Error al cargar participantes:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setSearchParams({ search: searchTerm });
    } else {
      setSearchParams({});
    }
  };

  return (
    <Container className="participantes-container">
      <div className="header-section">
        <h1 className="text-center text-light mb-4">Asistentes Registrados</h1>
        <div className="text-center mb-4">
          <Button variant="success" onClick={() => navigate("/registro")}>
            Registro
          </Button>
        </div>
      </div>

      <Container>
        <Form onSubmit={handleSearch} className="mb-4">
          <Row>
            <Col md={10}>
              <Form.Control
                type="text"
                placeholder="Buscar participante por nombre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Col>
            <Col md={2}>
              <Button type="submit" variant="primary" className="w-100">
                Buscar
              </Button>
            </Col>
          </Row>
        </Form>

        {loading ? (
          <div className="text-center py-5">
            <p>Cargando participantes...</p>
          </div>
        ) : (
          <Row>
            {participantes.length === 0 ? (
              <Col xs={12}>
                <p className="text-center text-muted">
                  No se encontraron participantes
                </p>
              </Col>
            ) : (
              participantes.map((participante) => (
                <Col md={6} lg={4} key={participante.id} className="mb-3">
                  <Card className="h-100 participante-card">
                    <Card.Body>
                      <div className="d-flex align-items-center">
                        <img
                          src={participante.avatar}
                          alt={participante.nombre}
                          className="avatar-img me-3"
                          onClick={() => navigate(`/gafete/${participante.id}`)}
                          style={{ cursor: "pointer" }}
                        />
                        <div>
                          <h5 className="mb-1">
                            {participante.nombre} {participante.apellidos}
                          </h5>
                          <p className="mb-1 text-muted small">
                            {participante.ocupacion}
                          </p>
                          <a
                            href={`https://twitter.com/${participante.twitter.replace(
                              "@",
                              ""
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary"
                          >
                            {participante.twitter}
                          </a>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))
            )}
          </Row>
        )}
      </Container>
    </Container>
  );
}

export default Participantes;
