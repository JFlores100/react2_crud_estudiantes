import { useEffect, useState } from 'react';
import type { Estudiante } from './tipos/Estudiante';
import BarraNavegacion from './componentes/BarraNavegacion';
import Inicio from './paginas/Inicio';
import PaginaEstudiantes from './paginas/PaginaEstudiantes';

function App() {
  const [paginaActual, setPaginaActual] = useState<'inicio' | 'estudiantes'>('inicio');

  const [estudiantes, setEstudiantes] = useState<Estudiante[]>(() => {
    const datosGuardados = localStorage.getItem('estudiantes');

    if (datosGuardados) {
      return JSON.parse(datosGuardados);
    }

    return [];
  });

  useEffect(() => {
    localStorage.setItem('estudiantes', JSON.stringify(estudiantes));
  }, [estudiantes]);

  return (
    <>
      <BarraNavegacion setPaginaActual={setPaginaActual} />

      {paginaActual === 'inicio' ? (
        <Inicio />
      ) : (
        <PaginaEstudiantes
          estudiantes={estudiantes}
          setEstudiantes={setEstudiantes}
        />
      )}
    </>
  );
}

export default App;