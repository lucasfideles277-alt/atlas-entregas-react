import "./Filters.css";

function Filters({ setFiltroAtivo, filtroAtivo }) {
  return (
    <div className="filters-container">
      <button className={filtroAtivo === "Todos" ? "ativo" : ""} onClick={() => setFiltroAtivo("Todos")} >Todos</button>
      <button className={filtroAtivo === "Pendente" ? "ativo" : ""} onClick={() => setFiltroAtivo("Pendente")}>Pendente</button>
      <button className={filtroAtivo === "Em transporte" ? "ativo" : ""} onClick={() => setFiltroAtivo("Em transporte")}>Em transporte</button>
      <button className={filtroAtivo === "Entregue" ? "ativo" : ""} onClick={() => setFiltroAtivo("Entregue")}>Entregue</button>
      <button className={filtroAtivo === "Cancelado" ? "ativo" : ""} onClick={() => setFiltroAtivo("Cancelado")}>Cancelado</button>
    </div>
  );
}

export default Filters;