import { FaList } from 'react-icons/fa';
import type { Estudiante } from '../tipos/Estudiante';
import TarjetaEstudiante from './TarjetaEstudiante';

interface Propiedades {
  estudiantes: Estudiante[];
  eliminarEstudiante: (id: number) => void;
  setEstudianteEditar: (estudiante: Estudiante) => void;
}

function ListaEstudiantes({
  estudiantes,
  eliminarEstudiante,
  setEstudianteEditar
}: Propiedades) {
  return (
    <section className="lista">
      <h2>
        <FaList /> Lista de estudiantes
      </h2>

      {estudiantes.length === 0 ? (
        <p className="mensaje-vacio">
          No existen estudiantes registrados o no hay coincidencias.
        </p>
      ) : (
        <div className="grid-estudiantes">
          {estudiantes.map((estudiante) => (
            <TarjetaEstudiante
              key={estudiante.id}
              estudiante={estudiante}
              eliminarEstudiante={eliminarEstudiante}
              setEstudianteEditar={setEstudianteEditar}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ListaEstudiantes;