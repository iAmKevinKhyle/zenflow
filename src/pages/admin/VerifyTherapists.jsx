import React, { useState } from 'react';
import { 
  CheckCircle, XCircle, FileText, ExternalLink, 
  User, ShieldCheck, AlertCircle, Award,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const VerifyTherapists = () => {
  // Mock data for a specific pending applicant
  const [selectedApplicant, setSelectedApplicant] = useState({
    id: "APP-4421",
    name: "Arnel Pineda",
    email: "arnel.p@massagepro.ph",
    phone: "+63 917 888 2233",
    experience: "8 Years",
    specialty: "Deep Tissue & Shiatsu",
    documents: [
      { name: "Government ID (UMID)", status: "Uploaded", type: "ID" },
      { name: "DOH Massage Therapy License", status: "Uploaded", type: "Certificate" },
      { name: "Police Clearance", status: "Expired", type: "Legal" },
    ],
    appliedDate: "April 25, 2026"
  });

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        
        {/* Navigation / Breadcrumb */}
        <div className="mb-8">
          <Link to={"/admin/applications"} className="text-sm font-bold text-teal-600 flex items-center gap-1 hover:underline">
            ← Back to Applications
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT: Applicant Identity Profile */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 text-center">
              <div className="w-24 h-24 bg-teal-100 rounded-3xl mx-auto mb-4 flex items-center justify-center text-3xl font-black text-teal-700">
                {selectedApplicant.name.charAt(0)}
              </div>
              <h2 className="text-2xl font-black text-gray-900">{selectedApplicant.name}</h2>
              <p className="text-sm text-gray-500 font-medium mb-6">{selectedApplicant.specialty}</p>
              
              <div className="space-y-3 text-left">
                <div className="p-3 bg-gray-50 rounded-xl flex items-center gap-3">
                  <User size={16} className="text-gray-400" />
                  <span className="text-xs font-bold text-gray-700">{selectedApplicant.experience} Exp</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl flex items-center gap-3">
                  <ShieldCheck size={16} className="text-gray-400" />
                  <span className="text-xs font-bold text-gray-700 tracking-tight">{selectedApplicant.email}</span>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 border border-orange-100 rounded-3xl p-6">
              <div className="flex items-center gap-2 text-orange-800 font-bold mb-2">
                <AlertCircle size={18} />
                <h4 className="text-sm uppercase tracking-wider">Internal Note</h4>
              </div>
              <p className="text-xs text-orange-700 leading-relaxed font-medium">
                Applicant's Police Clearance is over 6 months old. Request a recent copy before final approval.
              </p>
            </div>
          </div>

          {/* RIGHT: Document Review & Approval Actions */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-8 flex items-center gap-2">
                <FileText size={20} className="text-teal-600" />
                Submitted Documents
              </h3>

              <div className="space-y-4">
                {selectedApplicant.documents.map((doc, i) => (
                  <div key={i} className="flex items-center justify-between p-5 bg-gray-50 rounded-2xl border border-gray-100 hover:border-teal-200 transition">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white rounded-xl shadow-sm text-teal-600">
                        {doc.type === 'Certificate' ? <Award size={20} /> : <FileText size={20} />}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{doc.name}</p>
                        <span className={`text-[10px] font-black uppercase ${doc.status === 'Expired' ? 'text-red-500' : 'text-teal-600'}`}>
                          {doc.status}
                        </span>
                      </div>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-600 hover:bg-teal-50 hover:text-teal-600 transition">
                      View File <ExternalLink size={14} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-12 flex flex-col sm:flex-row gap-4">
                <button className="flex-1 py-4 bg-teal-600 text-white rounded-2xl font-black shadow-lg shadow-teal-100 hover:bg-teal-700 transition flex items-center justify-center gap-2">
                  <CheckCircle size={20} /> Approve Therapist
                </button>
                <button className="flex-1 py-4 bg-white border-2 border-red-100 text-red-500 rounded-2xl font-black hover:bg-red-50 transition flex items-center justify-center gap-2">
                  <XCircle size={20} /> Reject Application
                </button>
              </div>
              <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-6">
                This action will notify the therapist via email.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default VerifyTherapists;