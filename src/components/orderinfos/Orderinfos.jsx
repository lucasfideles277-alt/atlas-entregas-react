import { useState, useEffect } from "react";
import "./Orderinfos.css";
import initialList from "../listJSON/list.json";

function Orderinfos({ id }) {

  const [listaPedidos, setListaPedidos] = useState(() => {
    const salvo = localStorage.getItem("meus_pedidos");
    return salvo ? JSON.parse(salvo) : initialList;
  });
  
  const [novaSituacao, setNovaSituacao] = useState("");

  useEffect(() => {
    localStorage.setItem("meus_pedidos", JSON.stringify(listaPedidos));
  }, [listaPedidos]);

  const pedido = listaPedidos.find((item) => item.ID == id);

  function getStatus(item) {
    switch(item?.toLowerCase()) {
        case "pendente": return "badge-pendente";
        case "em transporte": return "badge-emtransporte";
        case "entregue": return "badge-entregue";
        case "cancelado": return "badge-cancelado";
        default: return "";
    }
  }

  const handleSalvarAlteracao = () => {
    if (!novaSituacao) {
      return;
    }

    const listaAtualizada = listaPedidos.map((item) => {
      if (item.ID == id) {
        return { ...item, Situação: novaSituacao };
      }
      return item;
    });

    setListaPedidos(listaAtualizada);
  };

  if (!pedido) {
    return <p>Pedido não encontrado.</p>;
  }

  return (
    <div className="order-infos-container">
      <div className="order-infos">
        <div className="badge">
          <h3 className="infos-titles">Pedido</h3>
          <h4 className={getStatus(pedido.Situação)}>
            <div className="circle-sit"></div>
            {pedido.Situação}
          </h4>
        </div>
        <h1 className="infos-ID-text">{"#ATL-"+ pedido.ID}</h1>
        <div className="order-down">
          <div className="order-infos-sec">
            <h3 className="infos-titles">Cliente</h3>
            <h3 className="infos-titles">Cidade</h3>
            <h3 className="infos-titles">Data do pedido</h3>
          </div>
          <div className="order-infos-ter">
            <h2 className="infos-desc">{pedido.Cliente}</h2>
            <h2 className="infos-desc">{pedido.Cidade}, {pedido.Estado}</h2>
            <h2 className="infos-desc">{pedido.DataPedido}</h2>
          </div>
        </div>
      </div>

      <div className="menu-set-sit">
        <h1>Atualizar situação</h1>
        <h2>Apenas atualizações válidas para o estado atual estão<br></br> visíveis.</h2>
        <label htmlFor="situacao">Nova situação</label>
        
        <select 
          id="situacao" 
          name="situacao" 
          value={novaSituacao} 
          onChange={(e) => setNovaSituacao(e.target.value)}
        >
          <option value="" disabled>
            Selecione a próxima situação...
          </option>
          <option value="Em transporte">Em transporte</option>
          <option value="Entregue">Entregue</option>
          <option value="Pendente">Pendente</option>
          <option value="Cancelado">Cancelado</option>
        </select>

        <button className="submit-set-sit" onClick={handleSalvarAlteracao}>
          Salvar alteração
        </button>
      </div>
    </div>
  );
}

export default Orderinfos;