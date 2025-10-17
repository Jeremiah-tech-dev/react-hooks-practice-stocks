import React, { useState, useEffect } from "react";
import StockContainer from "./StockContainer";
import PortfolioContainer from "./PortfolioContainer";
import SearchBar from "./SearchBar";

function MainContainer() {
  const [stocks, setStocks] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [sortBy, setSortBy] = useState("");
  const [filterType, setFilterType] = useState("All");

  useEffect(() => {
    fetch("http://localhost:3001/stocks")
      .then(res => res.json())
      .then(setStocks);
  }, []);

  const buyStock = (stock) => {
    if (!portfolio.find(s => s.id === stock.id)) {
      setPortfolio([...portfolio, stock]);
    }
  };

  const sellStock = (stock) => {
    setPortfolio(portfolio.filter(s => s.id !== stock.id));
  };

  const getDisplayedStocks = () => {
    let filtered = filterType === "All" ? stocks : stocks.filter(s => s.type === filterType);
    if (sortBy === "Alphabetically") {
      return [...filtered].sort((a, b) => a.ticker.localeCompare(b.ticker));
    } else if (sortBy === "Price") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    return filtered;
  };

  return (
    <div>
      <SearchBar sortBy={sortBy} setSortBy={setSortBy} setFilterType={setFilterType} />
      <div className="row">
        <div className="col-8">
          <StockContainer stocks={getDisplayedStocks()} onStockClick={buyStock} />
        </div>
        <div className="col-4">
          <PortfolioContainer portfolio={portfolio} onStockClick={sellStock} />
        </div>
      </div>
    </div>
  );
}

export default MainContainer;
