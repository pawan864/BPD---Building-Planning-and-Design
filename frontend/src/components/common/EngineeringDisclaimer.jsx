import React from 'react';
import { ShieldAlert, Info } from 'lucide-react';

export const EngineeringDisclaimer = ({ compact = false }) => {
  if (compact) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-900 flex items-center space-x-2">
        <ShieldAlert className="w-4 h-4 text-amber-600 flex-shrink-0" />
        <span>
          <strong>Notice:</strong> Structural & civil parameters require registered PE/Structural Engineer physical review & compliance with IS 456, IS 1893, and NBC 2016.
        </span>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-500 rounded-r-xl p-4 shadow-sm my-4">
      <div className="flex items-start space-x-3">
        <ShieldAlert className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
        <div className="text-xs text-slate-700 leading-relaxed">
          <span className="font-bold text-amber-950 uppercase tracking-wider block mb-1">
            Civil Engineering Statutory Validation & Compliance Notice
          </span>
          <p>
            All architectural layouts, structural element sizing (beams, columns, slabs, foundations), and finite-element analysis results rendered within the BPD Portal are computer-aided design estimations. Prior to actual construction or municipal execution, designs must receive formal stamped sign-off from a chartered Structural Engineer (SE) and adhere strictly to applicable codes (e.g. <strong>IS 456:2000</strong>, <strong>IS 1893:2016</strong>, <strong>IS 13920:2016</strong>, <strong>ACI 318</strong>, and National Building Code specifications).
          </p>
        </div>
      </div>
    </div>
  );
};

export default EngineeringDisclaimer;
