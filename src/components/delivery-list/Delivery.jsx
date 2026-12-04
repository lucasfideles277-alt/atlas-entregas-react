import { useState, useEffect } from "react";
import "./Delivery.css";
import initialList from '../listJSON/list.json';
import { useNavigate } from "react-router-dom";

function Delivery({ filtroAtivo, termoBusca = "" }) {
  console.log("Termo digitado recebido no Delivery:", termoBusca);

    const navigate = useNavigate();

    const [listaPedidos, setListaPedidos] = useState(() => {
      const salvo = localStorage.getItem("meus_pedidos");
      return salvo ? JSON.parse(salvo) : initialList;
    });

    useEffect(() => {
      const carregarDoStorage = () => {
        const salvo = localStorage.getItem("meus_pedidos");
        if (salvo) {
          setListaPedidos(JSON.parse(salvo));
        }
      };

      window.addEventListener("storage", carregarDoStorage);
      return () => window.removeEventListener("storage", carregarDoStorage);
    }, []);

    function getStatus(item) { 
        switch(item?.toLowerCase()) {
            case "pendente":
                return "badge-pendente";
            case "em transporte":
                return "badge-emtransporte";
            case "entregue":
                return "badge-entregue";
            case "cancelado":
                return "badge-cancelado";
            default:
                return "";
        }
    }

    function onOpenOrder(item) {
      const query = new URLSearchParams();
      query.set("id", item.ID);
      navigate(`/order?${query.toString()}`);
    }

    const pedidosFiltrados = listaPedidos.filter((item) => {
      
      const passaNoFiltroStatus = filtroAtivo === "Todos" || item.Situação === filtroAtivo;

      const busca = (termoBusca || "").toLowerCase();
      const nomeCliente = (item.Cliente || "").toLowerCase();
      const nomeCidade = (item.Cidade || "").toLowerCase();

      const passaNaBusca = nomeCliente.includes(busca) || nomeCidade.includes(busca);

      return passaNoFiltroStatus && passaNaBusca;
    });

  return (
    <div className="container-list">
      <div className="header-list">
        <h2>Cliente</h2>
        <h2>Cidade</h2>
        <h2>Situação</h2>
        <h2>Data do pedido</h2>
      </div>
      <div className="list">
        {pedidosFiltrados.length > 0 ? (
          pedidosFiltrados.map((item) => (
            <div className="order-container" key={item.ID} onClick={() => onOpenOrder(item)}>
              <div className="cliente">
                <h1>{item.Cliente}</h1>
                <h2>{"#ATL-" + item.ID}</h2>
              </div>

              <div className="cidade">
                <h1>{item.Cidade + ","}</h1>
                <h2>{item.Estado}</h2>
              </div>

              <div className="situacao">
                <h1 className={getStatus(item.Situação)}>
                  <div className="circle-sit"></div>{item.Situação}
                </h1>
              </div>

              <div className="data">
                <h1>{item.DataPedido}</h1>
              </div>
            </div>
          ))
        ) : (
          <p style={{ padding: "20px", textAlign: "center", color: "#757684" }}>
            Nenhum pedido encontrado.
          </p>
        )}
      </div>
    </div>
  );
}

export default Delivery;