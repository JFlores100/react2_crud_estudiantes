import { FaGraduationCap, FaHome, FaUsers } from 'react-icons/fa';

interface Propiedades {
  setPaginaActual: (pagina: 'inicio' | 'estudiantes') => void;
}

function BarraNavegacion({ setPaginaActual }: Propiedades) {
  return (
    <nav className="barra-navegacion">
      <div className="logo">
        <FaGraduationCap size={35} />
        <h2>CRUD ESTUDIANTES</h2>
      </div>

      <div className="menu">
        <button onClick={() => setPaginaActual('inicio')}>
          <FaHome /> Inicio
        </button>

        <button onClick={() => setPaginaActual('estudiantes')}>
          <FaUsers /> Estudiantes
        </button>
      </div>
    </nav>
  );
}

export default BarraNavegacion;