import React, { useState } from 'react';
import { Restaurant, LogType, User, UserRole, LogStatus } from '../types';
import { analyzeSafetyLogs } from '../services/geminiService';
import { Save, Plus, Sparkles, ThermometerSnowflake, Flame, Truck, AlertTriangle, Check, X, Clock } from 'lucide-react';

interface ManagerLogbookProps {
  restaurant: Restaurant;
  currentUser: User;
  onUpdateLogs: (type: LogType, logs: any[]) => void;
}

export const ManagerLogbook: React.FC<ManagerLogbookProps> = ({ restaurant, currentUser, onUpdateLogs }) => {
  const [activeTab, setActiveTab] = useState<LogType>(LogType.RECEIVING);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<{summary?: string, riskLevel?: string, recommendation?: string} | null>(null);

  // Permissions
  const isWorker = currentUser.role === UserRole.WORKER;
  const isManager = currentUser.role === UserRole.MANAGER;
  const canEdit = isWorker; // Only workers edit raw data
  const canApprove = isManager; // Only managers approve

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    let logsToAnalyze: any[] = [];
    if (activeTab === LogType.RECEIVING) logsToAnalyze = restaurant.receivingLogs;
    if (activeTab === LogType.COLD_HOLDING) logsToAnalyze = restaurant.coldHoldingLogs;
    if (activeTab === LogType.HOT_HOLDING) logsToAnalyze = restaurant.hotHoldingLogs;

    const result = await analyzeSafetyLogs(logsToAnalyze, activeTab);
    setAiAnalysis(result);
    setIsAnalyzing(false);
  };

  const handleStatusChange = (logId: string, newStatus: LogStatus, logs: any[]) => {
    const updatedLogs = logs.map(log => 
      log.id === logId ? { ...log, status: newStatus } : log
    );
    onUpdateLogs(activeTab, updatedLogs);
  };

  const handleInputChange = (logId: string, field: string, value: any, logs: any[]) => {
    if (!canEdit) return;
    const updatedLogs = logs.map(log => 
      log.id === logId ? { ...log, [field]: value } : log
    );
    onUpdateLogs(activeTab, updatedLogs);
  };

  // Helper to determine cell color based on temp
  const getTempColor = (temp: number | null, type: 'cold' | 'hot' | 'frozen') => {
    if (temp === null) return 'bg-transparent';
    if (type === 'cold') {
      if (temp > 41) return 'bg-red-100 text-red-700 font-bold';
      if (temp > 39) return 'bg-yellow-50 text-yellow-700';
      return 'bg-emerald-50 text-emerald-700';
    }
    if (type === 'hot') {
      if (temp < 135) return 'bg-red-100 text-red-700 font-bold';
      if (temp < 140) return 'bg-yellow-50 text-yellow-700';
      return 'bg-emerald-50 text-emerald-700';
    }
    if (type === 'frozen') {
      if (temp > 10) return 'bg-red-100 text-red-700 font-bold';
      if (temp > 0) return 'bg-yellow-50 text-yellow-700';
      return 'bg-emerald-50 text-emerald-700';
    }
    return 'bg-transparent';
  };

  const StatusBadge = ({ status, logId, logs }: { status: LogStatus, logId: string, logs: any[] }) => {
    if (canApprove && status === LogStatus.PENDING) {
      return (
        <div className="flex gap-1 justify-center">
          <button 
            onClick={() => handleStatusChange(logId, LogStatus.APPROVED, logs)}
            className="p-1 bg-emerald-100 text-emerald-600 rounded hover:bg-emerald-200" title="Approve">
            <Check className="h-4 w-4" />
          </button>
          <button 
            onClick={() => handleStatusChange(logId, LogStatus.REJECTED, logs)}
            className="p-1 bg-red-100 text-red-600 rounded hover:bg-red-200" title="Reject">
            <X className="h-4 w-4" />
          </button>
        </div>
      );
    }

    switch (status) {
      case LogStatus.APPROVED:
        return <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700"><Check className="h-3 w-3" /> Approved</span>;
      case LogStatus.REJECTED:
        return <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700"><X className="h-3 w-3" /> Rejected</span>;
      default:
        return <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700"><Clock className="h-3 w-3" /> Pending</span>;
    }
  };

  const renderReceivingTable = () => (
    <div className="overflow-x-auto custom-scrollbar">
      <table className="w-full min-w-[1000px] border-collapse border border-slate-300">
        <thead>
          <tr className="bg-slate-100">
            <th className="border border-slate-300 px-3 py-2 text-left text-xs font-bold text-slate-700 w-16">Date</th>
            <th className="border border-slate-300 px-3 py-2 text-left text-xs font-bold text-slate-700 w-20">Time</th>
            <th className="border border-slate-300 px-3 py-2 text-left text-xs font-bold text-slate-700 w-24">Vendor</th>
            <th className="border border-slate-300 px-3 py-2 text-left text-xs font-bold text-slate-700">Product(s)</th>
            <th className="border border-slate-300 px-3 py-2 text-left text-xs font-bold text-slate-700 w-16">Temp</th>
            <th className="border border-slate-300 px-3 py-2 text-left text-xs font-bold text-slate-700">Observations</th>
            <th className="border border-slate-300 px-3 py-2 text-left text-xs font-bold text-slate-700">Corrective Action</th>
            <th className="border border-slate-300 px-3 py-2 text-left text-xs font-bold text-slate-700 w-12">Init.</th>
            <th className="border border-slate-300 px-3 py-2 text-center text-xs font-bold text-slate-700 w-32">Status</th>
          </tr>
        </thead>
        <tbody>
          {restaurant.receivingLogs.map((log) => (
            <tr key={log.id} className={`hover:bg-slate-50 ${log.status === LogStatus.PENDING ? 'bg-yellow-50/30' : ''}`}>
              <td className="border border-slate-300 p-0"><input disabled={!canEdit} onChange={(e) => handleInputChange(log.id, 'date', e.target.value, restaurant.receivingLogs)} type="text" value={log.date} className="w-full h-full px-2 py-2 bg-transparent outline-none text-sm disabled:text-slate-500" /></td>
              <td className="border border-slate-300 p-0"><input disabled={!canEdit} onChange={(e) => handleInputChange(log.id, 'time', e.target.value, restaurant.receivingLogs)} type="text" value={log.time} className="w-full h-full px-2 py-2 bg-transparent outline-none text-sm disabled:text-slate-500" /></td>
              <td className="border border-slate-300 p-0"><input disabled={!canEdit} onChange={(e) => handleInputChange(log.id, 'vendor', e.target.value, restaurant.receivingLogs)} type="text" value={log.vendor} className="w-full h-full px-2 py-2 bg-transparent outline-none text-sm disabled:text-slate-500" /></td>
              <td className="border border-slate-300 p-0"><input disabled={!canEdit} onChange={(e) => handleInputChange(log.id, 'products', e.target.value, restaurant.receivingLogs)} type="text" value={log.products} className="w-full h-full px-2 py-2 bg-transparent outline-none text-sm disabled:text-slate-500" /></td>
              <td className={`border border-slate-300 p-0 ${getTempColor(log.temp, 'frozen')}`}>
                <input disabled={!canEdit} onChange={(e) => handleInputChange(log.id, 'temp', parseFloat(e.target.value), restaurant.receivingLogs)} type="number" value={log.temp} className="w-full h-full px-2 py-2 bg-transparent outline-none text-sm font-medium disabled:text-slate-800" />
              </td>
              <td className="border border-slate-300 p-0"><input disabled={!canEdit} onChange={(e) => handleInputChange(log.id, 'observations', e.target.value, restaurant.receivingLogs)} type="text" value={log.observations} className="w-full h-full px-2 py-2 bg-transparent outline-none text-sm disabled:text-slate-500" /></td>
              <td className="border border-slate-300 p-0"><input disabled={!canEdit} onChange={(e) => handleInputChange(log.id, 'correctiveAction', e.target.value, restaurant.receivingLogs)} type="text" value={log.correctiveAction} className="w-full h-full px-2 py-2 bg-transparent outline-none text-sm disabled:text-slate-500" /></td>
              <td className="border border-slate-300 p-0"><input disabled={!canEdit} onChange={(e) => handleInputChange(log.id, 'initials', e.target.value, restaurant.receivingLogs)} type="text" value={log.initials} className="w-full h-full px-2 py-2 bg-transparent outline-none text-sm text-center disabled:text-slate-500" /></td>
              <td className="border border-slate-300 p-2 text-center">
                <StatusBadge status={log.status} logId={log.id} logs={restaurant.receivingLogs} />
              </td>
            </tr>
          ))}
          {isWorker && (
            <tr>
              <td colSpan={9} className="border border-slate-300 p-2 bg-slate-50">
                <button className="flex items-center gap-2 text-sm text-emerald-600 font-medium hover:text-emerald-700">
                  <Plus className="h-4 w-4" /> Add Receiving Entry
                </button>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  const renderColdHoldingTable = () => (
    <div className="overflow-x-auto custom-scrollbar">
      <table className="w-full min-w-[1000px] border-collapse border border-slate-300">
        <thead>
          <tr className="bg-slate-100">
            <th className="border border-slate-300 px-3 py-2 text-left text-xs font-bold text-slate-700 w-48">Unit Name</th>
            <th className="border border-slate-300 px-3 py-2 text-left text-xs font-bold text-slate-700">Product</th>
            <th className="border border-slate-300 px-3 py-2 text-center text-xs font-bold text-slate-700 w-24">6 AM</th>
            <th className="border border-slate-300 px-3 py-2 text-center text-xs font-bold text-slate-700 w-24">10 AM</th>
            <th className="border border-slate-300 px-3 py-2 text-center text-xs font-bold text-slate-700 w-24">2 PM</th>
            <th className="border border-slate-300 px-3 py-2 text-center text-xs font-bold text-slate-700 w-24">6 PM</th>
            <th className="border border-slate-300 px-3 py-2 text-center text-xs font-bold text-slate-700 w-16">Init.</th>
            <th className="border border-slate-300 px-3 py-2 text-center text-xs font-bold text-slate-700 w-32">Status</th>
          </tr>
        </thead>
        <tbody>
          {restaurant.coldHoldingLogs.map((log, idx) => {
            const showUnit = idx === 0 || restaurant.coldHoldingLogs[idx - 1].unitName !== log.unitName;
            return (
              <tr key={log.id} className={`hover:bg-slate-50 ${log.status === LogStatus.PENDING ? 'bg-yellow-50/30' : ''}`}>
                <td className="border border-slate-300 p-0 bg-slate-50">
                  {showUnit && (
                    <input disabled={!canEdit} type="text" value={log.unitName} className="w-full h-full px-3 py-2 bg-transparent outline-none text-sm font-bold text-slate-800 disabled:text-slate-800" />
                  )}
                </td>
                <td className="border border-slate-300 p-0"><input disabled={!canEdit} type="text" value={log.product} className="w-full h-full px-3 py-2 bg-transparent outline-none text-sm disabled:text-slate-500" /></td>
                <td className={`border border-slate-300 p-0 ${getTempColor(log.timeChecks['6am'], 'cold')}`}>
                  <input disabled={!canEdit} type="number" value={log.timeChecks['6am'] ?? ''} className="w-full h-full text-center bg-transparent outline-none text-sm disabled:text-slate-800" />
                </td>
                <td className={`border border-slate-300 p-0 ${getTempColor(log.timeChecks['10am'], 'cold')}`}>
                  <input disabled={!canEdit} type="number" value={log.timeChecks['10am'] ?? ''} className="w-full h-full text-center bg-transparent outline-none text-sm disabled:text-slate-800" />
                </td>
                <td className={`border border-slate-300 p-0 ${getTempColor(log.timeChecks['2pm'], 'cold')}`}>
                  <input disabled={!canEdit} type="number" value={log.timeChecks['2pm'] ?? ''} className="w-full h-full text-center bg-transparent outline-none text-sm disabled:text-slate-800" />
                </td>
                <td className={`border border-slate-300 p-0 ${getTempColor(log.timeChecks['6pm'], 'cold')}`}>
                  <input disabled={!canEdit} type="number" value={log.timeChecks['6pm'] ?? ''} className="w-full h-full text-center bg-transparent outline-none text-sm disabled:text-slate-800" />
                </td>
                <td className="border border-slate-300 p-0"><input disabled={!canEdit} type="text" value={log.initials} className="w-full h-full text-center bg-transparent outline-none text-sm disabled:text-slate-500" /></td>
                <td className="border border-slate-300 p-2 text-center">
                  <StatusBadge status={log.status} logId={log.id} logs={restaurant.coldHoldingLogs} />
                </td>
              </tr>
            );
          })}
          {isWorker && (
            <tr>
              <td colSpan={8} className="border border-slate-300 p-2 bg-slate-50">
                <button className="flex items-center gap-2 text-sm text-emerald-600 font-medium hover:text-emerald-700">
                  <Plus className="h-4 w-4" /> Add Unit / Product
                </button>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  const renderHotHoldingTable = () => (
    <div className="overflow-x-auto custom-scrollbar">
      <table className="w-full min-w-[1000px] border-collapse border border-slate-300">
        <thead>
          <tr className="bg-slate-100">
            <th className="border border-slate-300 px-3 py-2 text-left text-xs font-bold text-slate-700 w-24">Time</th>
            <th className="border border-slate-300 px-3 py-2 text-left text-xs font-bold text-slate-700">Product</th>
            <th className="border border-slate-300 px-3 py-2 text-left text-xs font-bold text-slate-700 w-24">Temp (°F)</th>
            <th className="border border-slate-300 px-3 py-2 text-left text-xs font-bold text-slate-700 w-16">Init.</th>
            <th className="border border-slate-300 px-3 py-2 text-left text-xs font-bold text-slate-700">Corrective Action</th>
            <th className="border border-slate-300 px-3 py-2 text-center text-xs font-bold text-slate-700 w-32">Status</th>
          </tr>
        </thead>
        <tbody>
          {restaurant.hotHoldingLogs.map((log) => (
            <tr key={log.id} className={`hover:bg-slate-50 ${log.status === LogStatus.PENDING ? 'bg-yellow-50/30' : ''}`}>
              <td className="border border-slate-300 p-0"><input disabled={!canEdit} type="text" value={log.time} className="w-full h-full px-3 py-2 bg-transparent outline-none text-sm disabled:text-slate-500" /></td>
              <td className="border border-slate-300 p-0"><input disabled={!canEdit} type="text" value={log.product} className="w-full h-full px-3 py-2 bg-transparent outline-none text-sm disabled:text-slate-500" /></td>
              <td className={`border border-slate-300 p-0 ${getTempColor(log.temp, 'hot')}`}>
                <input disabled={!canEdit} type="number" value={log.temp} className="w-full h-full px-3 py-2 bg-transparent outline-none text-sm font-medium disabled:text-slate-800" />
              </td>
              <td className="border border-slate-300 p-0"><input disabled={!canEdit} type="text" value={log.initials} className="w-full h-full px-3 py-2 bg-transparent outline-none text-sm text-center disabled:text-slate-500" /></td>
              <td className="border border-slate-300 p-0"><input disabled={!canEdit} type="text" value={log.correctiveAction} className="w-full h-full px-3 py-2 bg-transparent outline-none text-sm disabled:text-slate-500" /></td>
              <td className="border border-slate-300 p-2 text-center">
                <StatusBadge status={log.status} logId={log.id} logs={restaurant.hotHoldingLogs} />
              </td>
            </tr>
          ))}
          {isWorker && (
            <tr>
              <td colSpan={6} className="border border-slate-300 p-2 bg-slate-50">
                <button className="flex items-center gap-2 text-sm text-emerald-600 font-medium hover:text-emerald-700">
                  <Plus className="h-4 w-4" /> Add Hot Holding Entry
                </button>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Header & Tabs */}
      <div className="border-b border-slate-200">
        <div className="p-6 pb-0">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Digital Red Book</h2>
              <p className="text-slate-500">Daily Safety Activities Log</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 shadow-sm"
              >
                {isAnalyzing ? (
                  <span className="animate-pulse">Auditing...</span>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" /> AI Audit
                  </>
                )}
              </button>
              {isWorker && (
                <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors shadow-sm">
                  <Save className="h-4 w-4" /> Submit for Review
                </button>
              )}
            </div>
          </div>

          <div className="flex gap-1">
            {[
              { id: LogType.RECEIVING, icon: Truck, label: 'Receiving Log' },
              { id: LogType.COLD_HOLDING, icon: ThermometerSnowflake, label: 'Cold Holding' },
              { id: LogType.HOT_HOLDING, icon: Flame, label: 'Hot Holding' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setAiAnalysis(null);
                }}
                className={`flex items-center gap-2 px-6 py-3 rounded-t-lg border-t border-l border-r transition-all ${
                  activeTab === tab.id
                    ? 'bg-white border-slate-200 border-b-white text-emerald-600 font-bold -mb-px z-10'
                    : 'bg-slate-50 border-transparent text-slate-500 hover:bg-slate-100'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* AI Analysis Result */}
      {aiAnalysis && (
        <div className="p-6 bg-purple-50 border-b border-purple-100 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Sparkles className="h-6 w-6 text-purple-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-purple-900">AI Safety Auditor Report</h3>
              <p className="text-purple-800 mt-1 text-sm leading-relaxed">{aiAnalysis.summary}</p>
              <div className="flex gap-6 mt-3">
                <div className="text-sm flex items-center gap-2">
                  <span className="font-semibold text-purple-900">Risk Level:</span>
                  <span className={`font-bold px-2 py-0.5 rounded text-xs uppercase ${
                    aiAnalysis.riskLevel === 'High' ? 'bg-red-100 text-red-700' : 
                    aiAnalysis.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-emerald-100 text-emerald-700'
                  }`}>{aiAnalysis.riskLevel}</span>
                </div>
                <div className="text-sm flex items-center gap-2">
                  <span className="font-semibold text-purple-900">Action:</span>
                  <span className="text-purple-800 italic">{aiAnalysis.recommendation}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Log Content */}
      <div className="p-6 bg-white min-h-[400px]">
        <div className="mb-4 flex items-center gap-2 text-sm text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-100">
          <AlertTriangle className="h-4 w-4 text-slate-400" />
          <span>
            <strong>Standards:</strong> 
            {activeTab === LogType.RECEIVING && " Refrigerated ≤ 41°F | Frozen ≤ 0°F | Ice Cream ≤ -10°F"}
            {activeTab === LogType.COLD_HOLDING && " All units must hold product ≤ 41°F. Check every 4 hours."}
            {activeTab === LogType.HOT_HOLDING && " Hot holding units must hold food ≥ 135°F. Cooked meats ≥ 165°F."}
          </span>
        </div>

        {activeTab === LogType.RECEIVING && renderReceivingTable()}
        {activeTab === LogType.COLD_HOLDING && renderColdHoldingTable()}
        {activeTab === LogType.HOT_HOLDING && renderHotHoldingTable()}
      </div>
    </div>
  );
};