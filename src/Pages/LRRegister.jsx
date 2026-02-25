import React, { useState, useEffect } from "react";
import Select from "react-select";
import Sidebar from "../Components/Sidebar";
import Header from "../Components/Header";
import LRTable from "../Components/LRTable";
import "../Style/lrregister.css";
import api from "../Components/AxiosAPI";
import dayjs from "dayjs";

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

  const [startDate, setStartDate] = useState(dayjs().format(""));
  const [endDate, setEndDate] = useState(dayjs().format(""));

  const [selectedMonth, setSelectedMonth] = useState(null);


  // 📌 Fetch Party List for dropdown
  const getPartyListFunction = async () => {
    try {
      const response = await api.post(
        "/financialLedgers/getAllFinancialLedgersByFilter",
        {} // send empty filter to get all parties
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

  //   const getVehicleListFunction = async () => {
  //   try {
  //     // fetch vehicles without any filter
  //     const response = await api.post("/vehicles/getAllVehiclesByFilter", {});

  //     console.log("Vehicles API Response:", response.data);

  //     const vehicleArray = response.data?.body || [];

  //     const formatted = vehicleArray.map((item) => ({
  //       value: item.vehicleId,      // use correct ID field
  //       label: item.vehicleNumber,  // or item.registrationNo or item.vehicleName
  //     }));

  //     setVehicleOptions(formatted);
  //   } catch (error) {
  //     console.error("Vehicle list error:", error);
  //   }
  // };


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


  // const getVendorListFunction = async () => {
  //   try {
  //     const filterPayload = {
  //       groupType: "Vendor",
  //       // or groupTypeCode: 8, if backend prefers numeric
  //     };

  //     const response = await api.post(
  //       "/financialLedgers/getAllFinancialLedgersByFilter",
  //       filterPayload
  //     );

  //     console.log("Vendor API Response:", response.data);

  //     const vendorArray = response.data?.body || [];

  //     const formatted = vendorArray.map((item) => ({
  //       value: item.financialLedgerId,
  //       label: item.accountName,
  //     }));

  //     setVendorOptions(formatted);
  //   } catch (error) {
  //     console.error("Vendor list error:", error);
  //   }
  // };

  const getVendorListFunction = async () => {
    try {
      const filterPayload = {
        groupTypeCode: 8  // filter for Vendor only
      };


      const response = await api.post(
        "/financialLedgers/getAllFinancialLedgersByFilter",
        filterPayload
      );  // ----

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
  //     const response = await api.post("/transaction/getAllLRData", {
  //       ...filterPayload, // merge filters if any
  //       params: {
  //         paginate: false,
  //         page: 0,
  //         size: 100,
  //       },
  //     });

  //     console.log("LR Data:", response.data);
  //     setLrData(response.data.body || []);
  //   } catch (error) {
  //     console.error("LR Data error:", error);
  //   }
  // };


  // const getLRDataFunction = async (filterPayload = {}) => {
  //   try {
  //     const response = await api.post("/transaction/getAllLRData", {
  //       ...filterPayload,
  //       paginate: false,
  //       page: 0,
  //       size: 100
  //     });

  //     console.log("LR Data:", response.data);
  //     setLrData(response.data.body || []);
  //   } catch (error) {
  //     console.error("LR Data error:", error);
  //   }
  // };

  const getLRDataFunction = async (filterPayload = {}) => {
    try {
      const response = await api.post(
        "/transaction/getAllLRData",
        filterPayload // no paginate / page / size here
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
  }, []);




  // const handleSearch = () => {
  //   const filter = {};

  //   if (selectedParty?.value) {
  //     filter.financialLedgerId = selectedParty.value;
  //   }

  //   if (selectedVehicle?.value) {
  //     filter.vehicleId = selectedVehicle.value;
  //   }

  //   if (selectedVendor?.value) {
  //     filter.vendorLedgerId = selectedVendor.value;
  //   }

  //   getLRDataFunction(filter);
  // };

  // const handleSearch = () => {
  //   const filter = {};

  //   // Party filter
  //   if (selectedParty?.value) {
  //     filter.financialLedgerId = selectedParty.value;
  //   }
  //   // Vendor filter (priority if selected)
  //   if (selectedVendor?.value) {
  //     filter.financialLedgerId = selectedVendor.value;
  //   }

  //   // Vehicle filter separately
  //   if (selectedVehicle?.value) {
  //     filter.vehicleId = selectedVehicle.value;
  //   }

  //   getLRDataFunction(filter);
  // };

  // const handleSearch = () => {
  //   const filter = {};

  //   if (selectedParty?.value) {
  //     filter.party = selectedParty.value;
  //   }

  //   if (selectedVendor?.value) {
  //     filter.supplier = selectedVendor.value;
  //   }

  //   if (selectedVehicle?.value) {
  //     filter.vehicleNo = selectedVehicle.value;
  //   }

  //   getLRDataFunction(filter);
  // };

  // const handleSearch = () => {
  //   const filter = {};

  //   if (selectedParty?.value) {
  //     filter.party = selectedParty.value;       // "party"
  //   }

  //   if (selectedVendor?.value) {
  //     filter.supplier = selectedVendor.value;   // "supplier"
  //   }

  //   if (selectedVehicle?.value) {
  //     filter.vehicleNo = selectedVehicle.value; // "vehicleNo"
  //   }

  //   getLRDataFunction(filter);
  // };

  const handleSearch = () => {
    const filter = {};

    if (selectedParty?.value) filter.party = selectedParty.value;
    if (selectedVendor?.value) filter.supplier = selectedVendor.value;
    if (selectedVehicle?.value) filter.vehicleNo = selectedVehicle.value;

    if (selectedFromArea?.value) filter.fromArea = selectedFromArea.value;
    if (selectedToArea?.value) filter.toArea = selectedToArea.value;

    if (startDate) filter.startDate = startDate;
    if (endDate) filter.endDate = endDate;

    if (selectedMonth) filter.month = selectedMonth.value;


    getLRDataFunction(filter);
  };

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
                styles={{
                  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                  menu: (base) => ({ ...base, zIndex: 9999 })
                }}
              />

              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(dayjs(e.target.value).format("YYYY-MM-DD"))}
              />

              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(dayjs(e.target.value).format("YYYY-MM-DD"))}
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
                  setStartDate(dayjs().format(""));
                  setEndDate(dayjs().format(""));
                  setSelectedMonth(null);
                  getLRDataFunction({});  // reset API data
                }}
              >
                Clear
              </button>

              <button className="btn-export">Export ▾</button>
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