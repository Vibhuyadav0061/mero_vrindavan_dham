import { useState } from "react";
import "./Plans.css";
import layoutPlanImage from "../../assets/images/layout plan.jpg";
import paymentPlan from '/PaymentPlan.jpeg';
import masterPlan from '../../assets/images/Platinum master plan.png';
import brochurFirstPage from '/BrochurFront.jpeg';
import BSP from '/BSP.jpeg';

const Plans = () => {
  const [activePlan, setActivePlan] = useState("brochure");

  const handleDownloadBrochure = () => {
    // Create a temporary link element
    window.open('/Brochure.pdf', '_blank');
  };

  const handleLayoutClick = () => {
    setActivePlan("layout");
  };

  return (
    <section className="plans-section">
      <div className="plans-container">
         <div className="faq-badge">
            <div className="faq-badge-icon"></div>
           Project Plans
          </div>
        <h2 className="plans-title">Project Plans</h2>
        <p className="plans-subtitle">
          Review the detailed planning and structure of the project
        </p>

        {/* Tabs */}
        <div className="plans-tabs">
          {/* <button
            className={`tab-btn ${activePlan === "brochure" ? "active" : ""}`}
            onClick={() => {
              setActivePlan("brochure");
              handleDownloadBrochure();
            }}
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ marginRight: '8px', verticalAlign: 'middle' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Brochure
          </button> */}
          <button
            className={`tab-btn ${activePlan === "brochure" ? "active" : ""}`}
            onClick={() => setActivePlan("brochure")}
          >
            Brochure Preview
          </button>

          {/* <button
            className={`tab-btn ${activePlan === "layout" ? "active" : ""}`}
            onClick={() => setActivePlan("layout")}
          >
            Layout Plan
          </button>

          <button
            className={`tab-btn ${activePlan === "master" ? "active" : ""}`}
            onClick={() => setActivePlan("master")}
          >
            Master Plan
          </button> */}
          <button
            className={`tab-btn ${activePlan === "bsp" ? "active" : ""}`}
            onClick={() => setActivePlan("bsp")}
          >
            BSP
          </button>
          <button
            className={`tab-btn ${activePlan === "payment" ? "active" : ""}`}
            onClick={() => setActivePlan("payment")}
          >
            Payment Plan
          </button>
        </div>

        {/* Images */}
        
          {activePlan === "brochure" && (
            <img
              src={brochurFirstPage}
                  alt="Brochure First Page" 
                  className="brochure-first-page-image"
                  onClick={handleDownloadBrochure}
            />
          )}

          {/* {activePlan === "layout" && (
            <img
              src={layoutPlanImage}
              alt="Layout Plan"
              className="plan-image"
            />
          )} */}

          {/* {activePlan === "master" && (
            <img
              src={masterPlan}
              alt="Master Plan"
              className="plan-image"
            />
          )} */}
           {activePlan === "bsp" && (
            <img
              src={BSP}
              alt="BSP"
              className="bsp-image"
            />
          )}

          {activePlan === "payment" && (
            <img
              src={paymentPlan}
              alt="Payment Plan"
              className="plan-image"
            />
          )}
       
      </div>
    </section>
  );
};

export default Plans;