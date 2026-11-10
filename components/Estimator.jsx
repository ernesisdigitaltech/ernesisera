"use client";

import { useState } from "react";
import { Check, Calculator, ArrowRight } from "lucide-react";
import Button from "./ui/Button";

const PROJECT_TYPES = {
  website: { label: "Business Website", base: 150000 },
  ecommerce: { label: "E-commerce Store", base: 400000 },
  school: { label: "School System", base: 500000 },
  custom: { label: "Custom Web App", base: 800000 },
};

const FEATURES = {
  auth: { label: "User Accounts & Login", cost: 50000 },
  payments: { label: "Payment Integration (Paystack)", cost: 80000 },
  dashboard: { label: "Admin Dashboard", cost: 100000 },
  mobile: { label: "Mobile App (PWA/Android)", cost: 200000 },
  booking: { label: "Appointment Booking", cost: 60000 },
  email: { label: "Automated Email/SMS", cost: 40000 },
};

export default function Estimator() {
  const [projectType, setProjectType] = useState("website");
  const [selectedFeatures, setSelectedFeatures] = useState([]);

  const toggleFeature = (key) => {
    setSelectedFeatures((prev) =>
      prev.includes(key) ? prev.filter((f) => f !== key) : [...prev, key]
    );
  };

  // Calculate Price
  let total = PROJECT_TYPES[projectType].base;
  selectedFeatures.forEach((feature) => {
    total += FEATURES[feature].cost;
  });

  // Create a range (e.g., 10% below to 20% above estimate)
  const minPrice = Math.round(total * 0.9);
  const maxPrice = Math.round(total * 1.2);

  const formatNaira = (amount) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2">
        
        {/* Left Side: Inputs */}
        <div className="p-8 md:p-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <Calculator size={24} />
            </div>
            <h3 className="text-2xl font-bold text-ink">Project Estimator</h3>
          </div>

          {/* Project Type Selection */}
          <div className="mb-8">
            <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">1. What do you want to build?</h4>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(PROJECT_TYPES).map(([key, data]) => (
                <button
                  key={key}
                  onClick={() => setProjectType(key)}
                  className={`p-3 text-sm font-medium rounded-xl border text-left transition-all ${
                    projectType === key
                      ? "border-primary bg-primary/5 text-primary shadow-sm ring-1 ring-primary"
                      : "border-slate-200 text-slate-600 hover:border-primary/30 hover:bg-slate-50"
                  }`}
                >
                  {data.label}
                </button>
              ))}
            </div>
          </div>

          {/* Features Selection */}
          <div>
            <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">2. What features do you need?</h4>
            <div className="space-y-2">
              {Object.entries(FEATURES).map(([key, data]) => (
                <button
                  key={key}
                  onClick={() => toggleFeature(key)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${
                    selectedFeatures.includes(key)
                      ? "border-primary bg-primary/5 text-ink"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <span className="text-sm font-medium">{data.label}</span>
                  <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${
                    selectedFeatures.includes(key) ? "bg-primary border-primary text-white" : "border-slate-300"
                  }`}>
                    {selectedFeatures.includes(key) && <Check size={14} strokeWidth={3} />}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Result */}
        <div className="bg-surface p-8 md:p-10 flex flex-col justify-center border-t md:border-t-0 md:border-l border-slate-200">
          <p className="text-slate-500 font-medium mb-2">Estimated Project Cost</p>
          <div className="text-4xl md:text-5xl font-display font-bold text-ink mb-4">
            {formatNaira(minPrice)} <span className="text-2xl text-slate-400 font-normal">-</span> {formatNaira(maxPrice)}
          </div>
          <p className="text-sm text-slate-500 mb-8 leading-relaxed">
            *This is an estimated range. Final pricing depends on exact requirements, complexity, and timeline.
          </p>
          
          <Button 
            href={`/start-project?type=${projectType}&features=${selectedFeatures.join(",")}`} 
            variant="primary" 
            className="w-full py-4 text-lg shadow-glow"
          >
            Get an Exact Quote <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>

      </div>
    </div>
  );
}