import Header from "./components/header/Header";
import Main from "./components/main/Main";
import Filters from "./components/filters/Filters";
import Delivery from "./components/delivery-list/Delivery";
import { useState } from "react";
import "./App.css";

function App() {
  const [termoBusca, setTermoBusca] = useState("");
  const [filtroAtivo, setFiltroAtivo] = useState("Todos");

  return (
    <div className="conteudo-principal">
      <Header />
      <Main termoBusca={termoBusca} setTermoBusca={setTermoBusca} />
      <Filters setFiltroAtivo={setFiltroAtivo} filtroAtivo={filtroAtivo}/>
      <Delivery filtroAtivo={filtroAtivo} termoBusca={termoBusca} />
    </div>
  );
}

export default App;