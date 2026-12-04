import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Table, Button, Alert, Spinner, Badge } from 'react-bootstrap';
import PerfumeService from '../services/PerfumeService';
import { formatearPrecio } from '../utils/formatearPrecio';

export default function AdminPerfumes() {
  const [perfumes, setPerfumes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');

  useEffect(() => {
    fetchPerfumes();
  }, []);

  const fetchPerfumes = () => {
    setCargando(true);
    PerfumeService.getAllPerfumes()
      .then((response) => {
        setPerfumes(response.data);
        setError('');
      })
      .catch(() => setError('No se pudo conectar con el servidor. ¿Está corriendo el backend?'))
      .finally(() => setCargando(false));
  };

  const deletePerfume = (id, nombre) => {
    if (!window.confirm(`¿Eliminar "${nombre}"?`)) return;
    PerfumeService.deletePerfume(id)
      .then(() => {
        setMensaje(`"${nombre}" fue eliminado`);
        fetchPerfumes();
      })
      .catch((err) => setError(err.response?.data?.message || 'No se pudo eliminar el perfume'));
  };

  return (
    <main>
      <section>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-2">
          <h2 className="mb-0">Administrar perfumes</h2>
          <Button as={Link} to="/admin/perfumes/nuevo" variant="dark">
            + Agregar perfume
          </Button>
        </div>

        {mensaje && (
          <Alert variant="success" onClose={() => setMensaje('')} dismissible>
            {mensaje}
          </Alert>
        )}
        {error && <Alert variant="danger">{error}</Alert>}

        {cargando ? (
          <div className="text-center my-5">
            <Spinner animation="border" role="status" />
          </div>
        ) : perfumes.length === 0 ? (
          !error && <p className="text-muted">No hay perfumes registrados.</p>
        ) : (
          <Table striped bordered hover responsive>
            <thead className="table-dark">
              <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Marca</th>
                <th>Precio</th>
                <th>Oferta</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {perfumes.map((p) => (
                <tr key={p.id}>
                  <td>
                    {p.imagen && <img src={p.imagen} alt={p.nombre} style={{ width: 50, height: 50, objectFit: 'contain' }} />}
                  </td>
                  <td>{p.nombre}</td>
                  <td>{p.marca}</td>
                  <td>${formatearPrecio(p.precio)}</td>
                  <td>{p.enOferta ? <Badge bg="danger">Sí</Badge> : <Badge bg="secondary">No</Badge>}</td>
                  <td className="text-nowrap">
                    <Button as={Link} to={`/admin/perfumes/editar/${p.id}`} variant="outline-primary" size="sm" className="me-2">
                      Editar
                    </Button>
                    <Button variant="outline-danger" size="sm" onClick={() => deletePerfume(p.id, p.nombre)}>
                      Eliminar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </section>
    </main>
  );
}
