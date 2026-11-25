import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AdminPerfumes from './AdminPerfumes';
import PerfumeService from '../services/PerfumeService';

jest.mock('../services/PerfumeService', () => ({
  __esModule: true,
  default: {
    getAllPerfumes: jest.fn(),
    deletePerfume: jest.fn(),
  },
}));

const renderConRouter = (ui) =>
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      {ui}
    </MemoryRouter>
  );

describe('AdminPerfumes', () => {
  test('muestra los perfumes que devuelve la API', async () => {
    PerfumeService.getAllPerfumes.mockResolvedValue({
      data: [{ id: 1, nombre: 'Dior Paradise 100ml', marca: 'Dior', precio: 380000, enOferta: false, imagen: '' }],
    });

    renderConRouter(<AdminPerfumes />);

    expect(await screen.findByText('Dior Paradise 100ml')).toBeInTheDocument();
    expect(screen.getByText('$380.000')).toBeInTheDocument();
  });

  test('muestra un error si el backend no responde', async () => {
    PerfumeService.getAllPerfumes.mockRejectedValue(new Error('Network Error'));

    renderConRouter(<AdminPerfumes />);

    expect(await screen.findByText(/No se pudo conectar con el servidor/i)).toBeInTheDocument();
  });
});