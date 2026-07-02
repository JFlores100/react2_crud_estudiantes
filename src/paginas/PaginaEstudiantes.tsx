import { useState } from 'react';
import { FaUserGraduate, FaUsers } from 'react-icons/fa';
import type { Estudiante } from '../tipos/Estudiante';
import FormularioEstudiante from '../componentes/FormularioEstudiante';
import BuscarEstudiante from '../componentes/BuscarEstudiante';
import ListaEstudiantes from '../componentes/ListaEstudiantes';

interface Props {
  estudiantes: Estudiante[];
  setEstudiantes: React.Dispatch<React.SetStateAction<Estudiante[]>>;
}

function PaginaEstudiantes({ estudiantes, setEstudiantes }: Props) {
  const [estudianteEditar, setEstudianteEditar] = useState<Estudiante | null>(null);
  const [busqueda, setBusqueda] = useState('');

  const agregarEstudiante = (estudiante: Estudiante) => {
    setEstudiantes([...estudiantes, estudiante]);
  };

  const eliminarEstudiante = (id: number) => {
    const confirmar = confirm('¿Está seguro de eliminar este estudiante?');

    if (confirmar) {
      setEstudiantes(estudiantes.filter((estudiante) => estudiante.id !== id));
    }
  };

  const actualizarEstudiante = (estudianteActualizado: Estudiante) => {
    setEstudiantes(
      estudiantes.map((estudiante) =>
        estudiante.id === estudianteActualizado.id
          ? estudianteActualizado
          : estudiante
      )
    );

    setEstudianteEditar(null);
  };

  const estudiantesFiltrados = estudiantes.filter((estudiante) =>
    estudiante.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    estudiante.apellidos.toLowerCase().includes(busqueda.toLowerCase()) ||
    estudiante.ci.includes(busqueda) ||
    estudiante.carrera.toLowerCase().includes(busqueda.toLowerCase()) ||
    estudiante.colegio.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <main className="contenedor">
      <section className="panel-estudiantes">
        <div className="panel-contenido">
            <div className="panel-icono-principal">
                <FaUserGraduate />
            </div>

            <div className="panel-texto">
                <span className="etiqueta-panel">
                    <FaUserGraduate /> Panel académico
                </span>

                <h1>Gestión de Estudiantes</h1>
            </div>

            <div className="contador-estudiantes">
                <FaUsers className="icono-contador" />
                <span>{estudiantes.length}</span>
                <p>Estudiantes registrados</p>
            </div>
        </div>
    </section>

      <FormularioEstudiante
        agregarEstudiante={agregarEstudiante}
        actualizarEstudiante={actualizarEstudiante}
        estudianteEditar={estudianteEditar}
      />

      <BuscarEstudiante
        busqueda={busqueda}
        setBusqueda={setBusqueda}
      />

      <ListaEstudiantes
        estudiantes={estudiantesFiltrados}
        eliminarEstudiante={eliminarEstudiante}
        setEstudianteEditar={setEstudianteEditar}
      />
    </main>
  );
}

export default PaginaEstudiantes;