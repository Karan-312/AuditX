import React, { useState } from 'react';
import { 
  Upload, 
  CheckCircle, 
  Activity, 
  LayoutDashboard, 
  Bot, 
  Send,
  UserCheck,
  BarChart as BarChartIcon,
  FileText,
  AlertTriangle,
  History,
  ShieldAlert
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import './index.css';

const steps = [
  { id: 1, title: 'Upload & Classify', icon: <Upload size={18} /> },
  { id: 2, title: 'Agent 1: Clean Data', icon: <CheckCircle size={18} /> },
  { id: 3, title: 'Agent 2: Risk Scoring', icon: <Activity size={18} /> },
  { id: 4, title: 'Junior Dashboard', icon: <LayoutDashboard size={18} /> },
  { id: 5, title: 'Copilot Assistant', icon: <Bot size={18} /> },
  { id: 6, title: 'Client Inquiry', icon: <Send size={18} /> },
  { id: 7, title: 'Senior Review', icon: <UserCheck size={18} /> },
  { id: 8, title: 'Partner Analytics', icon: <BarChartIcon size={18} /> }
];

// Views
const Step1View = ({ onNext }) => {
  const [confirmed, setConfirmed] = useState(false);
  return (
    <div className="animate-fade-in flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold">Step 1 — Auditor Logs In and Uploads Files</h2>
        <p className="text-secondary mt-2">Upload your GL, PL, SL, VTR, and IR files here.</p>
      </div>
      
      <div className="drop-zone flex flex-col justify-center items-center gap-4">
        <Upload size={48} className="text-accent" />
        <div>
          <h3 className="text-xl">Drag and drop files here</h3>
          <p className="text-secondary text-sm">Or click to select files from your computer</p>
        </div>
      </div>

      <div className="card mt-4 flex flex-col gap-4">
        <h3 className="text-lg text-warning flex items-center gap-2">
          <AlertTriangle size={20} /> HI-1: Pre-Upload Consent
        </h3>
        <label className="flex items-center gap-3 cursor-pointer">
          <input 
            type="checkbox" 
            checked={confirmed} 
            onChange={(e) => setConfirmed(e.target.checked)}
            style={{ width: '1.25rem', height: '1.25rem' }} 
          />
          <span>I confirm these 5 types of files are for Q1 FY2026, Organization: Acme Corp.</span>
        </label>
      </div>

      <div className="mt-4 flex justify-end">
        <button 
          className="btn btn-primary" 
          disabled={!confirmed}
          onClick={onNext}
          style={!confirmed ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
        >
          Process Uploads (Start Agent 1)
        </button>
      </div>
    </div>
  );
};

const Step2View = ({ onNext }) => {
  return (
    <div className="animate-fade-in flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold">Step 2 — Agent 1 Classifies and Cleans Data</h2>
        <p className="text-secondary mt-2">HI-2: Review Classifications | HI-3: Review Cleaning Report</p>
      </div>
      
      <div className="card">
        <h3 className="text-lg mb-4">File Classification Report</h3>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Original Name</th>
                <th>Detected Type</th>
                <th>Confidence</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>raw_gl_march.csv</td><td>General Ledger (GL)</td><td><span className="badge badge-success">99%</span></td><td><button className="btn btn-secondary text-xs">Override</button></td></tr>
              <tr><td>vendors_2026.xlsx</td><td>Vendor Transactions (VTR)</td><td><span className="badge badge-success">98%</span></td><td><button className="btn btn-secondary text-xs">Override</button></td></tr>
              <tr><td>sales_q1.csv</td><td>Sales Ledger (SL)</td><td><span className="badge badge-success">95%</span></td><td><button className="btn btn-secondary text-xs">Override</button></td></tr>
              <tr><td>purchase_q1.csv</td><td>Purchase Ledger (PL)</td><td><span className="badge badge-success">96%</span></td><td><button className="btn btn-secondary text-xs">Override</button></td></tr>
              <tr><td>inv_export.csv</td><td>Invoice Records (IR)</td><td><span className="badge badge-warning">82%</span></td><td><button className="btn btn-secondary text-xs">Override</button></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="card mt-2 border-l-4" style={{ borderLeftColor: 'var(--accent-color)' }}>
        <h3 className="text-lg mb-2">Cleaning Report Summary</h3>
        <p className="text-secondary text-sm mb-4">Agent 1 removed blank rows, normalized dates, and removed exact duplicates.</p>
        <div className="flex gap-4">
          <div className="p-4 bg-secondary" style={{ borderRadius: 'var(--radius-sm)', flex: 1 }}>
            <div className="text-3xl font-bold text-accent">142</div>
            <div className="text-sm text-secondary">Blank Rows Removed</div>
          </div>
          <div className="p-4 bg-secondary" style={{ borderRadius: 'var(--radius-sm)', flex: 1 }}>
            <div className="text-3xl font-bold text-success">15</div>
            <div className="text-sm text-secondary">Duplicates Excluded</div>
          </div>
          <div className="p-4 bg-secondary" style={{ borderRadius: 'var(--radius-sm)', flex: 1 }}>
            <div className="text-3xl font-bold text-warning">8,401</div>
            <div className="text-sm text-secondary">Dates Normalized</div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button className="btn btn-primary" onClick={onNext}>
          Approve Cleaning (Trigger Agent 2)
        </button>
      </div>
    </div>
  );
};

const Step3View = ({ onNext }) => {
  return (
    <div className="animate-fade-in flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold">Step 3 — Agent 2 Risk Classification</h2>
        <p className="text-secondary mt-2">HI-4: Junior auditor reviews Agent 2 risk flags and makes overrides.</p>
      </div>
      
      <div className="card">
        <h3 className="text-lg mb-4 flex items-center justify-between">
          <span>High-Risk Findings (Top 3)</span>
          <span className="badge badge-danger">12 Total Red Flags</span>
        </h3>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>File</th>
                <th>Transaction</th>
                <th>Risk Score</th>
                <th>AI Reason</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>PL</td>
                <td className="font-mono text-sm">INV-9901 (₹99,990)</td>
                <td><span className="badge badge-danger">92</span></td>
                <td className="text-sm">Threshold splitting: Inv just below ₹1L limit</td>
                <td><div className="flex gap-2"><button className="btn btn-secondary text-xs">Confirm</button><button className="btn btn-secondary text-xs">Override</button></div></td>
              </tr>
              <tr>
                <td>GL</td>
                <td className="font-mono text-sm">JE-4410 (Round Tripping)</td>
                <td><span className="badge badge-danger">88</span></td>
                <td className="text-sm">Same amount debited & credited same day</td>
                <td><div className="flex gap-2"><button className="btn btn-secondary text-xs">Confirm</button><button className="btn btn-secondary text-xs">Override</button></div></td>
              </tr>
              <tr>
                <td>PL x VTR</td>
                <td className="font-mono text-sm">VND-0392 Payment</td>
                <td><span className="badge badge-danger">85</span></td>
                <td className="text-sm">Shadow Vendor: Paid in PL, missing in VTR</td>
                <td><div className="flex gap-2"><button className="btn btn-secondary text-xs">Confirm</button><button className="btn btn-secondary text-xs">Override</button></div></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button className="btn btn-primary" onClick={onNext}>
          Confirm Scores & Generate Dashboard
        </button>
      </div>
    </div>
  );
};

const Step4And5View = ({ onNext }) => {
  return (
    <div className="animate-fade-in flex gap-6 h-full">
      <div className="flex-1 flex flex-col gap-6 h-full overflow-y-auto pr-4">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            Junior Dashboard <span className="badge badge-neutral">v1.2-HE</span>
          </h2>
          <p className="text-secondary mt-2">Transaction analytics and Agent 4 Copilot.</p>
        </div>

        <div className="flex gap-4">
          <div className="card flex-1 cursor-pointer border-2" style={{ borderColor: 'var(--danger-color)' }}>
            <h4 className="text-danger flex items-center gap-2"><ShieldAlert size={16} /> Critical Risk</h4>
            <div className="text-3xl font-bold mt-2">12</div>
            <div className="text-sm text-secondary mt-1">₹14.2M Value</div>
          </div>
          <div className="card flex-1 cursor-pointer">
            <h4 className="text-warning flex items-center gap-2"><AlertTriangle size={16} /> Amber Risk</h4>
            <div className="text-3xl font-bold mt-2">45</div>
            <div className="text-sm text-secondary mt-1">₹8.5M Value</div>
          </div>
          <div className="card flex-1 cursor-pointer">
            <h4 className="text-success flex items-center gap-2"><CheckCircle size={16} /> Low Risk</h4>
            <div className="text-3xl font-bold mt-2">4,291</div>
            <div className="text-sm text-secondary mt-1">₹42.1M Value</div>
          </div>
        </div>

        <div className="card flex-1 pb-10">
          <h3 className="text-lg flex justify-between">
            <span>Critical Findings Workflow</span>
            <button className="btn btn-primary text-xs" onClick={onNext}>Initiate Client Inquiry</button>
          </h3>
          <p className="text-sm text-secondary mb-4">Click a flagged item to open Agent 4 Copilot.</p>
          
          <div className="p-4 bg-danger mb-2 rounded" style={{ backgroundColor: 'rgba(248, 81, 73, 0.1)', borderLeft: '4px solid var(--danger-color)' }}>
            <div className="flex justify-between items-center">
              <div>
                <div className="font-bold">INV-9901 | Vendor: Acme Builders</div>
                <div className="text-sm text-secondary mt-1">Flag: Threshold Splitting (₹99,990)</div>
              </div>
              <div className="flex gap-2">
                <button className="btn btn-secondary text-xs">Escalate</button>
                <button className="btn btn-secondary text-xs">Dismiss</button>
              </div>
            </div>
          </div>

          <div className="p-4 bg-danger mb-2 rounded" style={{ backgroundColor: 'rgba(248, 81, 73, 0.1)', borderLeft: '4px solid var(--danger-color)' }}>
            <div className="flex justify-between items-center">
              <div>
                <div className="font-bold">Payment to VND-0392</div>
                <div className="text-sm text-secondary mt-1">Flag: Vendor missing in Master VTR</div>
              </div>
              <div className="flex gap-2">
                <button className="btn btn-secondary text-xs">Escalate</button>
                <button className="btn btn-secondary text-xs">Dismiss</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="copilot-panel h-full" style={{ maxHeight: '600px', borderRadius: 'var(--radius-md)' }}>
        <div className="copilot-header bg-card">
          <Bot className="text-accent" />
          <div className="font-bold">Agent 4 Copilot</div>
        </div>
        <div className="copilot-content bg-color flex flex-col gap-4 flex-1">
          <div className="chat-bubble bot text-sm">
            <strong>Context (VND-0392):</strong>
            <ul className="list-disc ml-4 mt-2">
              <li>Vendor is entirely missing from VTR.</li>
              <li>3 payments total ₹2.1M this quarter.</li>
              <li>Historical Audit: Never seen before.</li>
            </ul>
          </div>
          <div className="chat-bubble user text-sm self-end bg-accent text-white" style={{ backgroundColor: 'rgba(47, 129, 247, 0.2)' }}>
            Is there a matching invoice in IR for these payments?
          </div>
          <div className="chat-bubble bot text-sm">
            Yes, I cross-checked IR vs PL. There are 3 invoice records that match these payments. However, none of them carry an "Approved By" signature.
          </div>
        </div>
        <div className="p-3 border-t bg-card" style={{ borderColor: 'var(--border-color)' }}>
          <div className="flex items-center gap-2">
            <input type="text" className="w-full bg-secondary border-none p-2 rounded text-sm text-primary" placeholder="Ask Copilot..." />
            <button className="btn btn-accent p-2"><Send size={16}/></button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Step7View = ({ onNext }) => {
  return (
    <div className="animate-fade-in flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">Senior Review Diff <span className="badge badge-warning">Pending Review</span></h2>
        <p className="text-secondary mt-2">Version 2.0 (Junior Submit) vs Agent 2 Base.</p>
      </div>

      <div className="card">
        <h3 className="text-lg">Junior Overrides (Dismissed Flags)</h3>
        <p className="text-secondary text-sm mb-4">You can accept the junior's reason, or override and re-flag with a PR-style comment.</p>
        
        <div className="p-4 border rounded relative overflow-hidden" style={{ borderColor: 'var(--border-color)', backgroundColor: 'rgba(46, 160, 67, 0.05)' }}>
          <div className="absolute top-0 left-0 w-1 h-full bg-success"></div>
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-sm bg-secondary px-1 rounded">INV-4022</span>
                <span className="badge badge-neutral line-through">Red Risk</span> 
                <span>→</span>
                <span className="badge badge-success">Dismissed</span>
              </div>
              <div className="text-sm mt-3 border-l-2 pl-3" style={{ borderColor: 'var(--border-color)' }}>
                <span className="font-bold text-xs text-secondary uppercase">Junior's Reason:</span>
                <p>"This vendor's round-number invoice is a pre-approved monthly retainer per contract dated Jan 2026."</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="btn btn-primary text-xs">Accept</button>
              <button className="btn btn-danger text-xs">Override</button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex justify-between">
        <button className="btn btn-secondary text-danger border-danger">Reject with Comment</button>
        <button className="btn btn-primary" onClick={onNext}>Approve Audit (Lock Version 3.1)</button>
      </div>
    </div>
  );
};

const benfordData = [
  { digit: '1', expected: 30.1, actual: 31.0 },
  { digit: '2', expected: 17.6, actual: 18.2 },
  { digit: '3', expected: 12.5, actual: 11.9 },
  { digit: '4', expected: 9.7, actual: 9.1 },
  { digit: '5', expected: 7.9, actual: 8.5 },
  { digit: '6', expected: 6.7, actual: 5.8 },
  { digit: '7', expected: 5.8, actual: 6.2 },
  { digit: '8', expected: 5.1, actual: 25.4 }, // Anomaly
  { digit: '9', expected: 4.6, actual: 3.9 },
];

const riskDistributionData = [
  { name: 'Red Risk', value: 412, color: '#f85149' },
  { name: 'Amber Risk', value: 1240, color: '#d29922' },
  { name: 'Green Risk', value: 140439, color: '#238636' },
];

const anomalyTrendData = [
  { week: 'Week 1', anomalies: 45 },
  { week: 'Week 2', anomalies: 52 },
  { week: 'Week 3', anomalies: 125 }, // Spike
  { week: 'Week 4', anomalies: 60 },
];

const Step8View = () => {
  return (
    <div className="animate-fade-in flex flex-col gap-6" style={{ paddingBottom: '2rem' }}>
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">Partner Final Sign-Off</h2>
          <p className="text-secondary mt-2">Audit Version 4.0 - Formally Locked & Immutable.</p>
        </div>
        <button className="btn bg-accent text-white hover:bg-opacity-90">Sign Final Memo</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
        <div className="card p-4 flex flex-col justify-center">
          <div className="text-secondary text-sm">Total Scanned</div>
          <div className="text-2xl font-bold mt-1">142,091</div>
        </div>
        <div className="card p-4 flex flex-col justify-center">
           <div className="text-secondary text-sm">Actionable Findings</div>
           <div className="text-2xl font-bold text-danger mt-1">412</div>
        </div>
        <div className="card p-4 flex flex-col justify-center">
           <div className="text-secondary text-sm">Resolved via Copilot</div>
           <div className="text-2xl font-bold text-success mt-1">382</div>
        </div>
      </div>

      <div className="flex gap-6" style={{ minHeight: '350px' }}>
        <div className="card flex flex-col" style={{ flex: '2 2 0%', minHeight: '350px' }}>
          <h3 className="text-lg mb-4">Benford's Law Fraud Analytics</h3>
          <div className="flex-1 w-full" style={{ minHeight: '250px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={benfordData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#30363d" vertical={false} />
                <XAxis dataKey="digit" stroke="#848d97" tick={{fill: '#848d97', fontSize: 12}} />
                <YAxis stroke="#848d97" tick={{fill: '#848d97', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1c2128', borderColor: '#30363d', color: '#e6edf3' }}
                  itemStyle={{ color: '#e6edf3' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="expected" name="Expected (%)" fill="#2f81f7" radius={[2, 2, 0, 0]} />
                <Bar dataKey="actual" name="Actual (%)" fill="#f85149" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-danger text-sm mt-3 text-center border-t pt-2" style={{ borderColor: 'var(--border-color)', borderTopWidth: 1, borderTopStyle: 'solid', paddingTop: '0.5rem' }}>
            <AlertTriangle size={14} className="inline mr-1 relative" style={{top: '-1px'}}/>
            Critical Anomaly detected in leading digit "8" (Expected 5.1%, Actual 25.4%)
          </p>
        </div>

        <div className="card flex flex-col" style={{ flex: '1 1 0%', minHeight: '350px' }}>
          <h3 className="text-lg mb-2">Overall Risk Distribution</h3>
          <div className="flex-1 w-full flex flex-col justify-center" style={{ minHeight: '260px' }}>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={riskDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ name, percent }) => `${(percent * 100).toFixed(1)}%`}
                  labelLine={{ stroke: 'rgba(255,255,255,0.2)', strokeWidth: 1 }}
                  stroke="none"
                  isAnimationActive={true}
                >
                  {riskDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1c2128', borderColor: '#30363d', borderRadius: '8px' }}
                  itemStyle={{ color: '#e6edf3' }}
                  formatter={(value) => new Intl.NumberFormat('en').format(value)}
                />
              </PieChart>
            </ResponsiveContainer>
            
            <div className="flex justify-center gap-4 mt-2">
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-xs text-secondary"><div className="w-2 h-2 rounded-full bg-danger"></div> Critical</div>
                <div className="font-bold">412</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-xs text-secondary"><div className="w-2 h-2 rounded-full bg-warning"></div> Amber</div>
                <div className="font-bold">1,240</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-xs text-secondary"><div className="w-2 h-2 rounded-full bg-success"></div> Green</div>
                <div className="font-bold">140k+</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="card flex flex-col" style={{ minHeight: '300px' }}>
        <h3 className="text-lg mb-4">Anomaly Detection Velocity (Trailing 4 Weeks)</h3>
        <div style={{ width: '100%', height: '220px' }}>
           <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={anomalyTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAnomalies" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d29922" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#d29922" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#30363d" vertical={false} />
                <XAxis dataKey="week" stroke="#848d97" tick={{fill: '#848d97', fontSize: 12}} />
                <YAxis stroke="#848d97" tick={{fill: '#848d97', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1c2128', borderColor: '#30363d', color: '#e6edf3' }}
                  itemStyle={{ color: '#e6edf3' }}
                />
                <Area type="monotone" dataKey="anomalies" name="Flagged Transactions" stroke="#d29922" fillOpacity={1} fill="url(#colorAnomalies)" strokeWidth={2} />
              </AreaChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [currentStep, setCurrentStep] = useState(1);

  return (
    <div className="app-container text-base">
      <div className="sidebar">
        <div className="sidebar-header flex items-center gap-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold" style={{ backgroundColor: 'var(--accent-color)', color: '#fff' }}>G</div>
          <h1 className="text-xl font-bold tracking-wide">GenW.ai</h1>
        </div>
        
        <div className="sidebar-nav">
          {steps.map((step) => (
            <div 
              key={step.id} 
              className={`nav-item ${currentStep === step.id ? 'active' : ''}`}
              onClick={() => setCurrentStep(step.id)}
            >
              <div className="nav-item-icon">{step.icon}</div>
              <span className="text-sm">{step.title}</span>
            </div>
          ))}
        </div>

        <div className="p-4 border-t mt-auto text-xs text-secondary" style={{ borderColor: 'var(--border-color)' }}>
          <div className="flex justify-between mb-2">
            <span>Audit ID:</span>
            <span className="font-mono text-primary">AUD-2026-031</span>
          </div>
          <div className="flex justify-between">
            <span>Actor:</span>
            <span className="text-accent">Junior Auditor</span>
          </div>
        </div>
      </div>

      <div className="main-content">
        <div className="header">
          <div className="flex items-center gap-2">
            <span className="text-secondary text-sm">Workflow Engine /</span>
            <span className="font-bold ml-1">Deloitte Acme Q1 Audit</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm flex gap-4">
              <span className="flex items-center gap-1"><History size={14}/> Version 1.0</span>
            </div>
            <button className="btn bg-secondary text-primary">Save Session</button>
          </div>
        </div>

        <div className="content-area">
          {currentStep === 1 && <Step1View onNext={() => setCurrentStep(2)} />}
          {currentStep === 2 && <Step2View onNext={() => setCurrentStep(3)} />}
          {currentStep === 3 && <Step3View onNext={() => setCurrentStep(4)} />}
          {(currentStep >= 4 && currentStep <= 6) && <Step4And5View onNext={() => setCurrentStep(7)} />}
          {currentStep === 7 && <Step7View onNext={() => setCurrentStep(8)} />}
          {currentStep === 8 && <Step8View />}
        </div>
      </div>
    </div>
  );
}
