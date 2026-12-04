import { Truck } from "@boxicons/react";
import "./Header.css";
function Header() {
  return (
    <header>
      <div className="container-logo">
        <div className="logo">
          <Truck fill="#ffffff"/>
        </div>
        <div className="logo-text">
          <h3>Atlas Entregas</h3>
          <h4>Painel de operações</h4>
        </div>
      </div>

      <div className="shift">
        <div className="circle">
            
        </div>
        <h3>Turno diurno - Operações</h3>
      </div>
    </header>
  );
}

export default Header;
