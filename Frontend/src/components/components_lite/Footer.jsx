import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div>
      {/* Footer for the current page */}
      <div
        style={{
          textAlign: "center",
          padding: "40px 20px",
          backgroundColor: "#f8f9fa",
          borderTop: "1px solid #eaeaea",
          color: "#6b7280"
        }}
      >
        <div className="mb-4">
          <h2 className="text-2xl font-bold tracking-tighter">
            <span className="text-[#FA4F09]">NH</span>
            <span className="text-[#6B3AC2]">-44</span>
          </h2>
          <p className="text-xs italic mt-1">make it easy</p>
        </div>

        <p className="mb-4">© 2026 NH-44 HR Solutions. All rights reserved.</p>

        <div className="flex justify-center gap-6 text-sm">
          <Link to="/PrivacyPolicy" className="hover:text-[#6B3AC2] transition-colors">Privacy Policy</Link>
          <Link to="/TermsofService" className="hover:text-[#6B3AC2] transition-colors">Terms of Service</Link>
          <a href="#" className="hover:text-[#6B3AC2] transition-colors">Support</a>
          <a href="#" className="hover:text-[#6B3AC2] transition-colors">Contact HR</a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
