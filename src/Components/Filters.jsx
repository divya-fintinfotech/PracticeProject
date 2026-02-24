import React from "react";

const Filters = () => {
  return (
    <div className="filter-card">
  <div className="row">
    <div className="col-md-3">
      <select>
        <option>Party</option>
      </select>
    </div>

    <div className="col-md-3">
      <select>
        <option>Vehicle Name.</option>
      </select>
    </div>

    <div className="col-md-3">
      <select>
        <option>Vendor</option>
      </select>
    </div>

    <div className="col-md-3">
      <input type="date" />
    </div>
  </div>

  <div className="filter-actions">
    <button className="btn-search">Search</button>
    <button className="btn-clear">Clear</button>
  </div>
</div>
  
  );
};

export default Filters;