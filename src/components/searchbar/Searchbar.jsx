import { Search } from "@boxicons/react";
import "./Searchbar.css";

function Searchbar({ termoBusca, setTermoBusca }) {
    return (
        <div className="search-bar">
            <Search fill="#757684" size="sm"/>
            <input 
                type="text" 
                placeholder="Buscar por cliente ou cidade..."
                value={termoBusca}
                onChange={(e) => setTermoBusca(e.target.value)}
            />
        </div>
    );
}

export default Searchbar;