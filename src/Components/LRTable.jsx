import React from "react";

const LRTable = ({ data = [] }) => {

  const safeData = Array.isArray(data) ? data : [];

  return (
    <div className="table-card">
      <div className="table-responsive">
        <table className="custom-table">
          <thead className="table-header">
            <tr>
              <th>LR No</th>
              <th>LR Date</th>
              <th>Account Name</th>
              <th>VehicalNo.</th>
              <th>Container No.</th>
              <th>Eway Bill No</th>
              <th>Product Name</th>
              <th>From Location</th>
              <th>To Location</th>
              <th>Freight</th>
              <th>Advance</th>
              <th>Balance</th>
              <th>Total Freight</th>
            </tr>
          </thead>

          <tbody>
            {Array.isArray(safeData) && safeData.length > 0 ? (
              safeData.map((item, index) => (
                <tr key={index}>
                  <td>{item.lrNo || "-"}</td>
                  <td>{item.lrDate || "-"}</td>
                  <td>{item.accountName || "-"}</td>
                  <td>{item.vehicleNo || "-"}</td>
                  <td>{item.containerNo || "-"}</td>
                  <td>{item.ewayBillNo || "-"}</td>
                  <td>{item.productName || "-"}</td>
                  <td>{item.fromLocation || "-"}</td>
                  <td>{item.toLocation || "-"}</td>
                  <td>{item.freight || 0}</td>
                  <td>{item.advance || 0}</td>
                  <td>{item.balance || 0}</td>
                  <td>{item.totalFreight || 0}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="13" className="no-data">
                  No data found
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default LRTable;