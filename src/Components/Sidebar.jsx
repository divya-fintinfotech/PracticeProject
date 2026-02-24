import React, { useState } from "react";
import "../Style/lrregister.css";

const Sidebar = () => {
  const [open, setOpen] = useState(true);

  return (
    <div className="sidebar">
      
      {/* Top Section */}
      <div>
        <div className="sidebar-header">
          ☰ TransBillbook
        </div>

        <div className="sidebar-menu">
          <div
            className="menu-title"
            onClick={() => setOpen(!open)}
          >
            Reports
            <span className={`arrow ${open ? "rotate" : ""}`}>⌄</span>
          </div>

          {open && (
            <div className="submenu">
              <div className="submenu-item active-menu">
                LR Register
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom User Section */}
      <div className="user-section">
        TST.Divya
      </div>
    </div>
  );
};

export default Sidebar;