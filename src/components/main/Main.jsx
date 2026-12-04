import "./Main.css";
import Searchbar from "../searchbar/Searchbar"; 

function Main({ termoBusca, setTermoBusca }) {
  return (
    <section>
      <div className="main-content">
        <h1>Pedidos</h1>
        <h3>Acompanhe e atualize a situação das entregas em andamento.</h3>
      </div>
      <Searchbar termoBusca={termoBusca} setTermoBusca={setTermoBusca} />
    </section>
  );
}

export default Main;