import { useEffect, useState } from 'react';
import { FaUserPlus, FaSave } from 'react-icons/fa';
import type { Estudiante } from '../tipos/Estudiante';

interface Propiedades {
  agregarEstudiante: (estudiante: Estudiante) => void;
  actualizarEstudiante: (estudiante: Estudiante) => void;
  estudianteEditar: Estudiante | null;
}

const formularioVacio: Estudiante = {
  id: 0,
  nombre: '',
  apellidos: '',
  lugarNacimiento: '',
  fechaNacimiento: '',
  ci: '',
  colegio: '',
  tipoColegio: 'Fiscal',
  anioEgreso: '',
  carrera: '',
  anioIngreso: '',
  tiempoUniversidad: '',
  apoderado: '',
  telefonoApoderado: ''
};

function FormularioEstudiante({
  agregarEstudiante,
  actualizarEstudiante,
  estudianteEditar
}: Propiedades) {
  const [formulario, setFormulario] = useState<Estudiante>(formularioVacio);

  useEffect(() => {
    if (estudianteEditar !== null) {
      setFormulario(estudianteEditar);
    }
  }, [estudianteEditar]);

  const manejarCambio = (
    evento: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormulario({
      ...formulario,
      [evento.target.name]: evento.target.value
    });
  };

  const manejarEnvio = (evento: React.FormEvent<HTMLFormElement>) => {
    evento.preventDefault();

    if (estudianteEditar !== null) {
      actualizarEstudiante(formulario);
    } else {
      agregarEstudiante({
        ...formulario,
        id: Date.now()
      });
    }

    setFormulario(formularioVacio);
  };

  return (
    <section className="seccion">
      <form className="formulario" onSubmit={manejarEnvio}>
        <h2>
          {estudianteEditar ? <FaSave /> : <FaUserPlus />}
          {estudianteEditar ? ' Actualizar estudiante' : ' Registrar estudiante'}
        </h2>

        <input name="nombre" placeholder="Nombre" value={formulario.nombre} onChange={manejarCambio} required />
        <input name="apellidos" placeholder="Apellidos" value={formulario.apellidos} onChange={manejarCambio} required />
        <input name="lugarNacimiento" placeholder="Lugar de nacimiento" value={formulario.lugarNacimiento} onChange={manejarCambio} required />
        <input type="date" name="fechaNacimiento" value={formulario.fechaNacimiento} onChange={manejarCambio} required />
        <input name="ci" placeholder="Número de cédula de identidad" value={formulario.ci} onChange={manejarCambio} required />
        <input name="colegio" placeholder="Colegio donde salió" value={formulario.colegio} onChange={manejarCambio} required />

        <select name="tipoColegio" value={formulario.tipoColegio} onChange={manejarCambio}>
          <option value="Fiscal">Fiscal</option>
          <option value="Particular">Particular</option>
        </select>

        <input name="anioEgreso" placeholder="Año de egreso" value={formulario.anioEgreso} onChange={manejarCambio} required />
        <input name="carrera" placeholder="Carrera actual" value={formulario.carrera} onChange={manejarCambio} required />
        <input name="anioIngreso" placeholder="Año de ingreso a la universidad" value={formulario.anioIngreso} onChange={manejarCambio} required />
        <input name="tiempoUniversidad" placeholder="Tiempo en la universidad" value={formulario.tiempoUniversidad} onChange={manejarCambio} required />
        <input name="apoderado" placeholder="Nombre del apoderado" value={formulario.apoderado} onChange={manejarCambio} required />
        <input name="telefonoApoderado" placeholder="Teléfono del apoderado" value={formulario.telefonoApoderado} onChange={manejarCambio} required />

        <button type="submit">
          {estudianteEditar ? <FaSave /> : <FaUserPlus />}
          {estudianteEditar ? ' Guardar cambios' : ' Añadir estudiante'}
        </button>
      </form>
    </section>
  );
}

export default FormularioEstudiante;