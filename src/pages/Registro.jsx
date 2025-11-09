import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Form, Button, Card, Alert } from "react-bootstrap";
import { API_URL } from "../config/api";
import "./Registro.css";

function Registro() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nombre: "",
    apellidos: "",
    email: "",
    twitter: "",
    ocupacion: "",
    avatar: "https://api.dicebear.com/8.x/adventurer/svg?seed=Felix",
    aceptaTerminos: false,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.aceptaTerminos) {
      setError("Debes aceptar los términos y condiciones");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/registro`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre: formData.nombre,
          apellidos: formData.apellidos,
          email: formData.email,
          twitter: formData.twitter,
          ocupacion: formData.ocupacion,
          avatar: formData.avatar,
        }),
      });

      if (response.ok) {
        navigate("/participantes");
      } else {
        setError("Error al registrar participante");
      }
    } catch (error) {
      setError("Error de conexión con el servidor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="registro-container py-5">
      <Card className="mx-auto registro-card" style={{ maxWidth: "600px" }}>
        <Card.Body>
          <h2 className="text-center mb-4 registro-title">
            Registro de Participante
          </h2>

          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Apellidos</Form.Label>
              <Form.Control
                type="text"
                name="apellidos"
                value={formData.apellidos}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Twitter</Form.Label>
              <Form.Control
                type="text"
                name="twitter"
                value={formData.twitter}
                onChange={handleChange}
                placeholder="@usuario"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Ocupación</Form.Label>
              <Form.Control
                type="text"
                name="ocupacion"
                value={formData.ocupacion}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Avatar</Form.Label>
              <div className="d-flex flex-wrap gap-3 justify-content-center">
                {["Felix", "Mimi", "Coco", "Loki", "Leo", "Garfield"].map(
                  (seed) => (
                    <Form.Check
                      key={seed}
                      type="radio"
                      name="avatar"
                      id={`avatar-${seed}`}
                      value={`https://api.dicebear.com/8.x/adventurer/svg?seed=${seed}`}
                      checked={
                        formData.avatar ===
                        `https://api.dicebear.com/8.x/adventurer/svg?seed=${seed}`
                      }
                      onChange={handleChange}
                      label={
                        <img
                          src={`https://api.dicebear.com/8.x/adventurer/svg?seed=${seed}`}
                          alt={`Avatar ${seed}`}
                          className="avatar-option"
                          title={seed}
                        />
                      }
                    />
                  )
                )}
              </div>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                name="aceptaTerminos"
                id="terminos"
                checked={formData.aceptaTerminos}
                onChange={handleChange}
                label="Acepto los términos y condiciones"
              />
            </Form.Group>

            <div className="d-flex gap-2">
              <Button
                variant="primary"
                type="submit"
                disabled={loading}
                className="flex-grow-1"
              >
                {loading ? "Guardando..." : "Guardar"}
              </Button>
              <Button
                variant="secondary"
                onClick={() => navigate("/participantes")}
              >
                Cancelar
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Registro;
