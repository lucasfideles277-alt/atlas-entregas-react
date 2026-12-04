import { ArrowLeftStroke } from "@boxicons/react";
import { useNavigate } from "react-router-dom";
import "./Back.css";

function ButtonBack() {

  const navigate = useNavigate()

  function backToHome(){
    navigate(`/`)
  }

  return (
    <button className="backbutton" onClick={backToHome}>
        <ArrowLeftStroke/>
        Voltar para a lista
    </button>
  );
}

export default ButtonBack;