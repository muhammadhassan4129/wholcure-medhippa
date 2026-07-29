import React from "react";

import ComplianceCTA from "../src/components/compliance/ComplianceCTA";
import ComplianceFramework from "../src/components/compliance/ComplianceFramework";
import ComplianceHero from "../src/components/compliance/ComplianceHero";
import HipaaSafeguardsAndQA from "../src/components/compliance/HipaaSafeguardsAndQA";
import RiskManagementSection from "../src/components/compliance/RiskManagementSection";


export default function CompliancePage() {
  return (
    <div className="compliance-page">
      <ComplianceHero />
      <ComplianceFramework />
      <HipaaSafeguardsAndQA />
      <RiskManagementSection />
      <ComplianceCTA />
    </div>
  );
}