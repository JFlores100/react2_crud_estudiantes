import { FaSearch } from 'react-icons/fa';

interface Propiedades {
  busqueda: string;
  setBusqueda: (valor: string) => void;
}

function BuscarEstudiante({ busqueda, setBusqueda }: Propiedades) {
  return (
    <section className="buscador">
      <h2>
        <FaSearch /> Buscar estudiante
      </h2>

      <input
        type="text"
        placeholder="Buscar por nombre, apellido, CI, carrera o colegio"
        value={busqueda}
        onChange={(evento) => setBusqueda(evento.target.value)}
      />
    </section>
  );
}

export default BuscarEstudiante;