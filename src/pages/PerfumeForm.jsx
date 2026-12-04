import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Form, Button, Row, Col, Alert, Card } from 'react-bootstrap';
import PerfumeService from '../services/PerfumeService';

const MARCAS = ['Lancôme', 'Dior', 'Xerjoff', 'Ariana Grande', 'Giorgio Armani', 'Creed', 'Carolina Herrera'];

const perfumeVacio = {
  nombre: '',
  marca: '',
  precio: '',
  precioOriginal: '',
  imagen: '',
  enOferta: false,
};

export default function PerfumeForm() {
  const [perfume, setPerfume] = useState(perfumeVacio);
  const [errores, setErrores] = useState({});
  const [errorServidor, setErrorServidor] = useState('');
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      PerfumeService.getPerfumeById(id)
        .then((response) => setPerfume({ ...perfumeVacio, ...response.data, precioOriginal: response.data.precioOriginal ?? '' }))
        .catch(() => setErrorServidor('No se encontró el perfume'));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPerfume({ ...perfume, [name]: type === 'checkbox' ? checked : value });
  };

  const validar = () => {
    const nuevos = {};
    if (!perfume.nombre.trim()) nuevos.nombre = 'El nombre es obligatorio';
    if (!perfume.marca.trim()) nuevos.marca = 'La marca es obligatoria';
    if (perfume.precio === '' || Number(perfume.precio) < 0) nuevos.precio = 'Ingresa un precio válido';
    if (perfume.enOferta && Number(perfume.precioOriginal) <= Number(perfume.precio)) {
      nuevos.precioOriginal = 'En oferta, el precio original debe ser mayor al precio';
    }
    setErrores(nuevos);
    return Object.keys(nuevos).length === 0;
  };

  const saveOrUpdatePerfume = (e) => {
    e.preventDefault();
    if (!validar()) return;

    const datos = {
      ...perfume,
      precio: Number(perfume.precio),
      precioOriginal: perfume.enOferta ? Number(perfume.precioOriginal) : null,
    };

    const peticion = id
      ? PerfumeService.updatePerfume(id, datos)
      : PerfumeService.createPerfume(datos);

    peticion
      .then(() => navigate('/admin/perfumes'))
      .catch((err) => setErrorServidor(err.response?.data?.message || 'No se pudo guardar el perfume'));
  };

  return (
    <main>
      <Row className="justify-content-center">
        <Col xs={12} md={8} lg={6}>
          <Card className="shadow-sm">
            <Card.Body>
              <h2 className="mb-3">{id ? 'Editar perfume' : 'Agregar perfume'}</h2>

              {errorServidor && <Alert variant="danger">{errorServidor}</Alert>}

              <Form onSubmit={saveOrUpdatePerfume} noValidate>
                <Form.Group className="mb-3" controlId="nombre">
                  <Form.Label>Nombre</Form.Label>
                  <Form.Control name="nombre" autoComplete="off" placeholder="Ej: Dior Sauvage EDP 100 ml" value={perfume.nombre} onChange={handleChange} isInvalid={!!errores.nombre} />
                  <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="marca">
                  <Form.Label>Marca</Form.Label>
                  <Form.Control name="marca" autoComplete="off" list="lista-marcas" placeholder="Ej: Dior" value={perfume.marca} onChange={handleChange} isInvalid={!!errores.marca} />
                  <Form.Control.Feedback type="invalid">{errores.marca}</Form.Control.Feedback>
                  {/* Sugerencias para el campo marca */}
                  <datalist id="lista-marcas">
                    {MARCAS.map((m) => <option key={m} value={m} />)}
                  </datalist>
                </Form.Group>

                <Form.Group className="mb-3" controlId="enOferta">
                  <Form.Check type="switch" name="enOferta" label="En oferta" checked={!!perfume.enOferta} onChange={handleChange} />
                </Form.Group>

                <Row>
                  <Col xs={12} sm={6}>
                    <Form.Group className="mb-3" controlId="precio">
                      <Form.Label>Precio (CLP)</Form.Label>
                      <Form.Control type="number" name="precio" min="0" autoComplete="off" placeholder="Ej: 89990" value={perfume.precio} onChange={handleChange} isInvalid={!!errores.precio} />
                      <Form.Control.Feedback type="invalid">{errores.precio}</Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  {perfume.enOferta && (
                    <Col xs={12} sm={6}>
                      <Form.Group className="mb-3" controlId="precioOriginal">
                        <Form.Label>Precio original</Form.Label>
                        <Form.Control
                          type="number"
                          name="precioOriginal"
                          min="0"
                          autoComplete="off"
                          placeholder="Precio antes de la oferta"
                          value={perfume.precioOriginal}
                          onChange={handleChange}
                          isInvalid={!!errores.precioOriginal}
                        />
                        <Form.Control.Feedback type="invalid">{errores.precioOriginal}</Form.Control.Feedback>
                      </Form.Group>
                    </Col>
                  )}
                </Row>

                <Form.Group className="mb-3" controlId="imagen">
                  <Form.Label>Imagen (ej: /img/producto1.png)</Form.Label>
                  <Form.Control name="imagen" autoComplete="off" placeholder="/img/producto1.png" value={perfume.imagen || ''} onChange={handleChange} />
                </Form.Group>

                <div className="d-flex gap-2">
                  <Button type="submit" variant="dark">{id ? 'Actualizar' : 'Guardar'}</Button>
                  <Button as={Link} to="/admin/perfumes" variant="outline-secondary">Cancelar</Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </main>
  );
}
