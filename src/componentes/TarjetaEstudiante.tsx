import {
  FaUserGraduate,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaIdCard,
  FaSchool,
  FaUniversity,
  FaUserTie,
  FaPhone,
  FaEdit,
  FaTrashAlt
} from 'react-icons/fa';
import type { Estudiante } from '../tipos/Estudiante';

interface Propiedades {
  estudiante: Estudiante;
  eliminarEstudiante: (id: number) => void;
  setEstudianteEditar: (estudiante: Estudiante) => void;
}

function TarjetaEstudiante({
  estudiante,
  eliminarEstudiante,
  setEstudianteEditar
}: Propiedades) {
  return (
    <article className="tarjeta">
      <h3>
        <FaUserGraduate /> Datos del estudiante
      </h3>

      <p><strong>Nombre:</strong> {estudiante.nombre}</p>
      <p><strong>Apellidos:</strong> {estudiante.apellidos}</p>
      <p><FaMapMarkerAlt /> <strong>Lugar de nacimiento:</strong> {estudiante.lugarNacimiento}</p>
      <p><FaCalendarAlt /> <strong>Fecha de nacimiento:</strong> {estudiante.fechaNacimiento}</p>
      <p><FaIdCard /> <strong>Cédula de identidad:</strong> {estudiante.ci}</p>
      <p><FaSchool /> <strong>Colegio:</strong> {estudiante.colegio}</p>
      <p><FaSchool /> <strong>Tipo de colegio:</strong> {estudiante.tipoColegio}</p>
      <p><FaCalendarAlt /> <strong>Año de egreso:</strong> {estudiante.anioEgreso}</p>
      <p><FaUniversity /> <strong>Carrera:</strong> {estudiante.carrera}</p>
      <p><FaUniversity /> <strong>Año de ingreso:</strong> {estudiante.anioIngreso}</p>
      <p><FaCalendarAlt /> <strong>Tiempo en la universidad:</strong> {estudiante.tiempoUniversidad}</p>
      <p><FaUserTie /> <strong>Apoderado:</strong> {estudiante.apoderado}</p>
      <p><FaPhone /> <strong>Teléfono apoderado:</strong> {estudiante.telefonoApoderado}</p>

      <div className="acciones">
        <button className="btn-editar" onClick={() => setEstudianteEditar(estudiante)}>
          <FaEdit /> Editar
        </button>

        <button className="btn-eliminar" onClick={() => eliminarEstudiante(estudiante.id)}>
          <FaTrashAlt /> Eliminar
        </button>
      </div>
    </article>
  );
}

export default TarjetaEstudiante;