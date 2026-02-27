import React, { useState, useEffect } from "react";
import Select from "react-select";
import Sidebar from "../Components/Sidebar";
import Header from "../Components/Header";
import LRTable from "../Components/LRTable";
import "../Style/lrregister.css";
import api from "../Components/AxiosAPI";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import dayjs from "dayjs";   // ✅ ADD THIS
 // Adjust path as needed

const LRRegister = () => {
  const [lrData, setLrData] = useState([]);
  const [partyOptions, setPartyOptions] = useState([]);
  const [selectedParty, setSelectedParty] = useState(null);
  const [vehicleOptions, setVehicleOptions] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [vendorOptions, setVendorOptions] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState(null);

  const [fromAreaOptions, setFromAreaOptions] = useState([]);
  const [selectedFromArea, setSelectedFromArea] = useState(null);

  const [toAreaOptions, setToAreaOptions] = useState([]);
  const [selectedToArea, setSelectedToArea] = useState(null);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [selectedMonth, setSelectedMonth] = useState(null);


  // 📌 Fetch Party List for dropdown
  const getPartyListFunction = async () => {
    try {
      const response = await api.post(
        "/financialLedgers/getAllFinancialLedgersByFilter",
        { groupTypeCode: [7] }   // ✅ only party group
      );

      console.log("Party API Response:", response.data);

      const partyArray = response.data?.body || [];

      const formatted = partyArray.map((item) => ({
        value: item.financialLedgerId,
        label: item.accountName,
      }));

      setPartyOptions(formatted);

    } catch (error) {
      console.error("Party list error:", error);
    }
  };


  // 📌 Fetch LR Data
  const getVehicleListFunction = async () => {
    try {
      const response = await api.post("/vehicles/getAllVehiclesByFilter", {});

      console.log("Vehicles API Response:", response.data);

      const vehicleArray = response.data?.body || [];

      const formatted = vehicleArray.map((item) => ({
        value: item.vehicleId,
        label: item.vehicleName,  // ✅ Correct property
      }));

      setVehicleOptions(formatted);
    } catch (error) {
      console.error("Vehicle list error:", error);
    }
  };




  const getVendorListFunction = async () => {
    try {
      const filterPayload = {
        groupTypeCode: [8]   // ✅ correct payload format
      };

      const response = await api.post(
        "/financialLedgers/getAllFinancialLedgersByFilter",
        filterPayload
      );

      console.log("Vendor API Response:", response.data);

      const vendorArray = response.data?.body || [];

      const formatted = vendorArray.map((item) => ({
        value: item.financialLedgerId,
        label: item.accountName,
      }));

      setVendorOptions(formatted);

    } catch (error) {
      console.error("Vendor list error:", error);
    }
  };

  const getLocationListFunction = async () => {
    try {
      const response = await api.post("/locations/getAllLocationsByFilter", {});

      console.log("Locations API Response:", response.data);

      const locationArray = response.data?.body || [];

      const formatted = locationArray.map((item) => ({
        value: item.locationId,
        label: item.locationName,
      }));

      setFromAreaOptions(formatted);
      setToAreaOptions(formatted);

    } catch (error) {
      console.error("Location list error:", error);
    }
  };



  // const getLRDataFunction = async (filterPayload = {}) => {
  //   try {
  //     const response = await api.post(
  //       "/transaction/getAllLRData",
  //       filterPayload // no paginate / page / size here
  //     );


  //     console.log("LR Data:", response.data);
  //     setLrData(response.data.body || []);
  //   } catch (error) {
  //     console.error("LR Data error:", error);
  //   }
  // };

  const getLRDataFunction = async (filterPayload = {}) => {
    try {
      console.log("Sending to API:", filterPayload);

      const response = await api.post(
        "/transaction/getAllLRData",
        filterPayload
      );

      console.log("LR Data:", response.data);

      setLrData(response.data.body || []);
    } catch (error) {
      console.error("LR Data error:", error);
    }
  };

  useEffect(() => {
    getPartyListFunction();
    getVehicleListFunction();
    getVendorListFunction();   // ✅ load vendor list
    getLocationListFunction();
    getLRDataFunction();
  }, []);




  //  const handleSearch = () => {
  //    const filter = {};

  //  if (selectedParty?.value) filter.party = selectedParty.value;
  //    if (selectedVendor?.value) filter.supplier = selectedVendor.value;
  //   if (selectedVehicle?.value) filter.vehicleId = selectedVehicle.value;

  //   if (selectedFromArea?.value) filter.fromArea = selectedFromArea.value;
  //    if (selectedToArea?.value) filter.toArea = selectedToArea.value;

  //  if (startDate) filter.startDate = startDate;
  //    if (endDate) filter.endDate = endDate;

  //    if (selectedMonth) filter.month = selectedMonth.value;


  //    getLRDataFunction(filter);
  //  };
  //   const handleSearch = () => {
  //     const filter = {};

  //     if (selectedParty?.value) {
  //       filter.party = selectedParty.value;
  //     }

  //     if (selectedVendor?.value) {
  //       filter.supplier = selectedVendor.value;
  //     }

  //     if (selectedVehicle?.value) {
  //       filter.vehicleNo = selectedVehicle.value;
  //     }

  //    if (selectedFromArea?.label) {
  //   filter.fromLocation = selectedFromArea.label;
  // }

  // if (selectedToArea?.label) {
  //   filter.toLocation = selectedToArea.label;
  // }
  //     if (startDate) {
  //       filter.startDate = startDate;   // ✅ YYYY-MM-DD
  //     }

  //     if (endDate) {
  //       filter.endDate = endDate;       // ✅ YYYY-MM-DD
  //     }

  //     if (selectedMonth?.value) {
  //       filter.month = selectedMonth.value;
  //     }

  //     console.log("FILTER SENT:", filter);

  //     getLRDataFunction(filter);
  //   };


  const handleSearch = () => {
    const filter = {};

    if (selectedParty?.value) filter.party = selectedParty.value;
    if (selectedVendor?.value) filter.supplier = selectedVendor.value;
    if (selectedVehicle?.value) filter.vehicleNo = selectedVehicle.value;

    if (selectedFromArea?.value)
      filter.fromArea = selectedFromArea.value;


    if (selectedToArea?.value)
      filter.toArea = selectedToArea.value;

    if (startDate) filter.startDate = startDate;
    if (endDate) filter.endDate = endDate;
    if (selectedMonth?.value) filter.month = selectedMonth.value;

    console.log("FILTER SENT:", filter);

    getLRDataFunction(filter);
  };



const handleExport = async () => {
  const filter = {};
  if (selectedParty?.value) filter.party = selectedParty.value;
  if (selectedVendor?.value) filter.supplier = selectedVendor.value;
  if (selectedVehicle?.value) filter.vehicleNo = selectedVehicle.value;
  if (selectedFromArea?.value) filter.fromArea = selectedFromArea.value;
  if (selectedToArea?.value) filter.toArea = selectedToArea.value;
  if (startDate) filter.startDate = startDate;
  if (endDate) filter.endDate = endDate;
  if (selectedMonth?.value) filter.month = selectedMonth.value;

  let dataForPdf = lrData;

  try {
    const response = await api.post("/transaction/getAllLRData", filter);
    dataForPdf = response.data.body || [];
    setLrData(dataForPdf);

    if (dataForPdf.length === 0) {
      alert("No data to export");
      return;
    }
  } catch (error) {
    console.error("API error during export:", error);
  }

  // --- 1. Extract Dynamic Header Data ---
  // We take the client details from the first record in the list
  const clientInfo = dataForPdf[0]?.clientDTO || {};
  
  const doc = new jsPDF("landscape");
  const pageWidth = doc.internal.pageSize.getWidth();

  // --- 2. Dynamic Logo ---
  const rawLogo = clientInfo.logo; 
  if (rawLogo) {
    try {
      // Check if prefix exists, if not, add it
      const logoSrc = rawLogo.startsWith("data:image") 
        ? rawLogo 
        : `data:image/png;base64,${rawLogo}`;
      
      doc.addImage(logoSrc, "PNG", 15, 10, 30, 30);
    } catch (error) {
      console.warn("Logo rendering failed:", error);
    }
  }

  // --- 3. Dynamic Header Text ---
  doc.setFontSize(22);
  doc.setTextColor(150, 0, 0); 
  doc.setFont("helvetica", "bold");
  // clientName -> "Flint Transporters"
  doc.text(clientInfo.clientName || "", pageWidth / 2, 15, { align: "center" });

  doc.setFontSize(13);
  doc.setTextColor(0, 0, 0);
  // typesOfWork -> "Siddhivinayak Transporters and Logistics Solutions"
  doc.text(clientInfo.typesOfWork || "", pageWidth / 2, 22, { align: "center" });
  
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  // address -> "Office no S-17..."
  doc.text(clientInfo.address || "", pageWidth / 2, 28, { align: "center" });
  
  // City, State - Pin
  const locationLine = `${clientInfo.city || ""}, ${clientInfo.state || ""} - ${clientInfo.pinCode || ""}`;
  doc.text(locationLine, pageWidth / 2, 33, { align: "center" });
  
  // Contact numbers
  const contactLine = `Contact No: ${clientInfo.mobNo || ""} / ${clientInfo.altMobNo || ""}`;
  doc.text(contactLine, pageWidth / 2, 38, { align: "center" });
  
  // Email
  doc.text(`Email: ${clientInfo.emailId || ""}`, pageWidth / 2, 43, { align: "center" });

  // --- 4. Title & Table (Existing Structure Kept) ---
  doc.setFontSize(20);
  doc.setTextColor(150, 0, 0);
  doc.setFont("helvetica", "bold");
  doc.text("LR Register", pageWidth / 2, 53, { align: "center" });
  
  doc.setDrawColor(150, 0, 0);
  doc.setLineWidth(0.8);
  doc.line(pageWidth / 2 - 20, 54.5, pageWidth / 2 + 20, 54.5);

  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  const fDate = startDate || dataForPdf[0]?.fromDate || "2025-04-01";
  const tDate = endDate || dataForPdf[0]?.toDate || "2026-03-31";
  doc.text(`From Date: ${fDate}`, 75, 63);
  doc.text(`To Date: ${tDate}`, 160, 63);

  const tableData = dataForPdf.map((item, index) => [
    index + 1,
    item.lrDate ? dayjs(item.lrDate).format("YYYY-MM-DD") : "-",
    item.accountName || "-",
    item.vehicleNo || "-",
    item.productName || "-",
    item.fromArea || "-", 
    item.toArea || "-",   
    item.actualFreight || 0, // Used actualFreight from your response
    item.extraAdd || 0,
    item.extraLess || 0,
    item.advance || 0,
    item.balance || 0,
    item.totalFreight || 0,
  ]);

  const totals = dataForPdf.reduce((acc, item) => ({
    freight: acc.freight + (Number(item.actualFreight) || 0),
    add: acc.add + (Number(item.extraAdd) || 0),
    less: acc.less + (Number(item.extraLess) || 0),
    adv: acc.adv + (Number(item.advance) || 0),
    bal: acc.bal + (Number(item.balance) || 0),
    total: acc.total + (Number(item.totalFreight) || 0),
  }), { freight: 0, add: 0, less: 0, adv: 0, bal: 0, total: 0 });

  autoTable(doc, {
    startY: 68,
    head: [[
      "LR No.", "LR Date", "Account Name", "Vehicle No.", "Product Name", 
      "From Area", "To Area", "Freight", "Extra Add", "Extra Less", 
      "Advance", "Balance", "Total Freight"
    ]],
    body: tableData,
    foot: [[
      "Total", "", "", "", "", "", "", 
      totals.freight.toFixed(2), 
      totals.add.toFixed(2), 
      totals.less.toFixed(2), 
      totals.adv.toFixed(2), 
      totals.bal.toFixed(2), 
      totals.total.toFixed(2)
    ]],
    theme: 'grid',
    styles: { fontSize: 8.5, cellPadding: 2.5, textColor: [0, 0, 0], lineWidth: 0.5 },
    headStyles: { fillColor: [255, 255, 255], fontStyle: 'bold', halign: 'left' },
    footStyles: { fillColor: [255, 255, 255], fontStyle: 'bold' },
    columnStyles: { 0: { cellWidth: 12 }, 1: { cellWidth: 22 }, 5: { cellWidth: 25 }, 6: { cellWidth: 25 } },
    margin: { left: 10, right: 10 }
  });

  doc.save("LR_Register_Report.pdf");
};
// const handleExport = () => {
//   if (!lrData || lrData.length === 0) {
//     alert("No data to export");
//     return;
//   }

//   const doc = new jsPDF("landscape");
//   const pageWidth = doc.internal.pageSize.getWidth();

//   // --- 1. Logo Preparation ---
//   // Replace the string below with your actual Base64 variable or state
//   const rawLogoBase64 = "PASTE_YOUR_FULL_BASE64_STRING_HERE"; 
//   const preparedLogo = prepareClientLogo(rawLogoBase64);

//   // --- 2. Draw Logo using Helper ---
//   if (preparedLogo) {
//     // Positioned at x:15, y:10 with size 30x30
//     drawClientLogo(doc, preparedLogo, 15, 10, 30, 30);
//   }

//   // --- 3. Header Text ---
//   doc.setFontSize(22);
//   doc.setTextColor(150, 0, 0); // Crimson Red
//   doc.setFont("helvetica", "bold");
//   doc.text("Flint Transporters", pageWidth / 2, 15, { align: "center" });

//   doc.setFontSize(13);
//   doc.setTextColor(0, 0, 0);
//   doc.text("Siddhivinayak Transporters and Logistics Solutions", pageWidth / 2, 22, { align: "center" });
  
//   doc.setFontSize(11);
//   doc.setFont("helvetica", "normal");
//   doc.text("Office no S-17, Nano wing, Haware Fantasia, Vashi", pageWidth / 2, 28, { align: "center" });
//   doc.text("Navi Mumbai, Maharashtra - 400709", pageWidth / 2, 33, { align: "center" });
//   doc.text("Contact No: 9999999999 / 9999999999", pageWidth / 2, 38, { align: "center" });
//   doc.text("Email: flint@gmail.com", pageWidth / 2, 43, { align: "center" });

//   doc.setFontSize(20);
//   doc.setTextColor(150, 0, 0);
//   doc.setFont("helvetica", "bold");
//   doc.text("LR Register", pageWidth / 2, 53, { align: "center" });
  
//   doc.setDrawColor(150, 0, 0);
//   doc.setLineWidth(0.8);
//   doc.line(pageWidth / 2 - 18, 54.5, pageWidth / 2 + 18, 54.5);

//   // --- 4. Date Sub-Header ---
//   doc.setFontSize(12);
//   doc.setTextColor(0, 0, 0);
//   const fDate = startDate || "2025-04-01";
//   const tDate = endDate || "2026-03-31";
//   doc.text(`From Date: ${fDate}`, 75, 63);
//   doc.text(`To Date: ${tDate}`, 160, 63);

//   // --- 5. Table Data & Totals ---
//   const tableData = lrData.map((item, index) => [
//     index + 1,
//     item.lrDate ? dayjs(item.lrDate).format("YYYY-MM-DD") : "-",
//     item.accountName || "-",
//     item.vehicleNo || "-",
//     item.productName || "-",
//     item.fromArea || "-",
//     item.toArea || "-",
//     item.freight || 0,
//     item.extraAdd || 0,
//     item.extraLess || 0,
//     item.advance || 0,
//     item.balance || 0,
//     item.totalFreight || 0,
//   ]);

//   const totals = lrData.reduce((acc, item) => ({
//     freight: acc.freight + (Number(item.freight) || 0),
//     add: acc.add + (Number(item.extraAdd) || 0),
//     less: acc.less + (Number(item.extraLess) || 0),
//     adv: acc.adv + (Number(item.advance) || 0),
//     bal: acc.bal + (Number(item.balance) || 0),
//     total: acc.total + (Number(item.totalFreight) || 0),
//   }), { freight: 0, add: 0, less: 0, adv: 0, bal: 0, total: 0 });

//   // --- 6. Render Table ---
//   autoTable(doc, {
//     startY: 68,
//     head: [[
//       "LR No.", "LR Date", "Account Name", "Vehicle No.", "Product Name", 
//       "From Area", "To Area", "Freight", "Extra Add", "Extra Less", 
//       "Advance", "Balance", "Total Freight"
//     ]],
//     body: tableData,
//     foot: [[
//       "Total", "", "", "", "", "", "", 
//       totals.freight.toFixed(2), 
//       totals.add.toFixed(2), 
//       totals.less.toFixed(2), 
//       totals.adv.toFixed(2), 
//       totals.bal.toFixed(2), 
//       totals.total.toFixed(2)
//     ]],
//     theme: 'grid',
//     styles: { fontSize: 8.5, cellPadding: 2.5 },
//     headStyles: { fillColor: [255, 255, 255], textColor: [0, 0, 0], fontStyle: 'bold' },
//     footStyles: { fillColor: [240, 240, 240], textColor: [0, 0, 0], fontStyle: 'bold' },
//     margin: { left: 10, right: 10 }
//   });

//   doc.save(`LR_Register_Report_${dayjs().format("YYYY-MM-DD")}.pdf`);
// };

const monthOptions = [
    { value: "01", label: "January" },
    { value: "02", label: "February" },
    { value: "03", label: "March" },
    { value: "04", label: "April" },
    { value: "05", label: "May" },
    { value: "06", label: "June" },
    { value: "07", label: "July" },
    { value: "08", label: "August" },
    { value: "09", label: "September" },
    { value: "10", label: "October" },
    { value: "11", label: "November" },
    { value: "12", label: "December" }
  ];

  return (
    <div className="main-wrapper">
      <Sidebar />

      <div className="content-wrapper">
        <Header />

        <div className="page-content">
          <div className="filter-card">
            <div className="filter-grid">

              {/* ✅ Party dropdown */}
              <Select
                options={partyOptions}
                value={selectedParty}
                onChange={setSelectedParty}
                placeholder="Select Party"
                isSearchable
                menuPortalTarget={document.body}
                maxMenuHeight={150}
                styles={{
                  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                }}
              />

              <Select
                options={vehicleOptions}
                value={selectedVehicle}
                onChange={setSelectedVehicle}
                placeholder="Select Vehicle No."
                isSearchable
                menuPortalTarget={document.body}
                maxMenuHeight={150}
                styles={{
                  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                }}
              />

              <Select
                options={vendorOptions}
                value={selectedVendor}
                onChange={setSelectedVendor}
                placeholder="Select Vendor"
                isSearchable
                menuPortalTarget={document.body}
                maxMenuHeight={150}
                styles={{
                  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                }}
              />
              <Select
                options={fromAreaOptions}
                value={selectedFromArea}
                onChange={setSelectedFromArea}
                placeholder="Select From Area"
                isSearchable
                menuPortalTarget={document.body}
                maxMenuHeight={150}
                styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
              />

              <Select
                options={toAreaOptions}
                value={selectedToArea}
                onChange={setSelectedToArea}
                placeholder="Select To Area"
                isSearchable
                menuPortalTarget={document.body}
                maxMenuHeight={150}
                styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
              />

              <Select
                options={monthOptions}
                value={selectedMonth}
                onChange={setSelectedMonth}
                placeholder="Select Month"
                menuPortalTarget={document.body}
                maxMenuHeight={150}
                styles={{
                  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                  menu: (base) => ({ ...base, zIndex: 9999 })
                }}
              />

              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />

              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />


            </div>

            {/* Search & Clear */}
            <div className="filter-actions">
              <button className="btn-search" onClick={handleSearch}>
                Search
              </button>

              <button
                type="button"            // ← this prevents form submit
                className="btn-clear"
                onClick={() => {
                  setSelectedParty(null);
                  setSelectedVendor(null);
                  setSelectedVehicle(null);
                  setSelectedFromArea(null);
                  setSelectedToArea(null);
                  setStartDate("");
                  setEndDate("");
                  setSelectedMonth(null);
                  getLRDataFunction({});  // reset API data
                }}
              >
                Clear
              </button>

              <button
                className="btn-export"
                onClick={handleExport}
              >
                Export
              </button>
            </div>
          </div>

          {/* Table */}
          <LRTable data={lrData} />
          
        </div>
      </div>
    </div>
  );
};

export default LRRegister;