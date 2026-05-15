"use client";

import { useState, useEffect } from "react";
import {
    FileText, CheckCircle, Activity, Calendar,
    Search, SlidersHorizontal, ArrowLeft, Download,
    Share2, User, AlertTriangle, Info, Eye, Clock,
    ShieldAlert, AlertCircle, CheckCircle2,
} from "lucide-react";

const TRIAGE_STYLES = {
  Emergency: { color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', icon: <ShieldAlert size={16} /> },
  Urgent:    { color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200', icon: <AlertCircle size={16} /> },
  default:   { color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200', icon: <CheckCircle2 size={16} /> },
};

function StatCard({ icon: Icon, label, value, iconBg = "bg-emerald-100", iconColor = "text-emerald-600" }) {
    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm px-6 py-5 flex items-center gap-4">
            <div className={`w-12 h-12 ${iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                <Icon size={22} className={iconColor} />
            </div>
            <div>
                <p className="text-sm text-slate-500">{label}</p>
                <p className="text-2xl font-bold text-slate-900 mt-0.5">{value}</p>
            </div>
        </div>
    );
}

function DetailView({ record, onBack }) {
    const style = TRIAGE_STYLES[record.triage_level] || TRIAGE_STYLES.default;
    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3">
                    <button onClick={onBack} className="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-slate-100 transition-colors cursor-pointer">
                        <ArrowLeft size={16} className="text-slate-600" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">AI Diagnosis Result</h1>
                        <p className="text-slate-500 text-sm">Report from {new Date(record.createdAt).toLocaleDateString()}</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-emerald-500 text-emerald-600 text-sm font-semibold hover:bg-emerald-50 transition-colors cursor-pointer">
                        <Share2 size={15} /> Share
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer">
                        <Download size={15} /> Download Report
                    </button>
                </div>
            </div>

            <div className={`rounded-2xl border p-6 ${style.bg} ${style.border}`}>
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center">
                        <CheckCircle size={24} className="text-white" />
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 font-medium">Triage Level</p>
                        <p className={`text-xl font-bold ${style.color}`}>{record.triage_level || "N/A"}</p>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                <h2 className="text-base font-bold text-slate-900 mb-4">Reported Symptoms</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{record.symptoms}</p>
            </div>

            {record.assessment && (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                    <h2 className="text-base font-bold text-slate-900 mb-4">AI Assessment &amp; Reasoning</h2>
                    <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">{record.assessment}</p>
                </div>
            )}

            {record.cnn_analysis && (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                    <h2 className="text-base font-bold text-slate-900 mb-4">CNN X-ray Analysis</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                            <p className="text-xs text-slate-500 mb-1">Prediction</p>
                            <p className="text-lg font-bold text-slate-900">{record.cnn_analysis.prediction}</p>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                            <p className="text-xs text-slate-500 mb-1">Confidence</p>
                            <p className="text-lg font-bold text-slate-900">{(record.cnn_analysis.confidence * 100).toFixed(1)}%</p>
                        </div>
                    </div>
                    {record.cnn_analysis.anomalies?.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                            {record.cnn_analysis.anomalies.map(a => <span key={a} className="bg-red-50 text-red-600 text-xs px-2 py-0.5 rounded font-bold uppercase">{a}</span>)}
                        </div>
                    )}
                </div>
            )}

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h3 className="text-base font-bold text-slate-900 mb-1">Need Further Assistance?</h3>
                    <p className="text-sm text-slate-500">Consult with our medical professionals for detailed analysis</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <button className="px-5 py-2.5 rounded-xl border border-emerald-500 text-emerald-600 text-sm font-semibold hover:bg-emerald-50 transition-colors cursor-pointer">Schedule Consultation</button>
                    <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer">
                        <AlertTriangle size={15} /> Report Emergency
                    </button>
                </div>
            </div>
        </div>
    );
}

function ListView({ history, onView }) {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatus] = useState("All");

    const filtered = history.filter((r) => {
        const matchSearch = (r.symptoms || "").toLowerCase().includes(search.toLowerCase()) ||
            (r.triage_level || "").toLowerCase().includes(search.toLowerCase()) ||
            (r.assessment || "").toLowerCase().includes(search.toLowerCase());
        const matchStatus = statusFilter === "All" || r.triage_level === statusFilter;
        return matchSearch && matchStatus;
    });

    const totalReports = history.length;
    const emergencies = history.filter((r) => r.triage_level === "Emergency").length;
    const withXray = history.filter((r) => r.cnn_analysis).length;
    const now = new Date();
    const thisMonth = history.filter((r) => {
        const d = new Date(r.createdAt);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length;

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Medical Reports History</h1>
                    <p className="text-slate-500 mt-1">View and manage all your AI diagnostic reports</p>
                </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={FileText} label="Total Reports" value={totalReports} />
                <StatCard icon={CheckCircle} label="Emergencies" value={emergencies} iconBg="bg-red-100" iconColor="text-red-600" />
                <StatCard icon={Activity} label="With X-ray" value={withXray} iconBg="bg-slate-100" iconColor="text-slate-600" />
                <StatCard icon={Calendar} label="This Month" value={thisMonth} />
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by symptoms or triage level..." className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all placeholder:text-slate-400" />
                </div>
                <select value={statusFilter} onChange={(e) => setStatus(e.target.value)} className="appearance-none px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 outline-none focus:border-emerald-400 cursor-pointer bg-white">
                    <option value="All">All Levels</option>
                    <option value="Emergency">Emergency</option>
                    <option value="Urgent">Urgent</option>
                    <option value="Non-Urgent">Non-Urgent</option>
                </select>
            </div>

            <div className="space-y-4">
                {filtered.length === 0 ? (
                    <div className="text-center py-20 text-slate-400">
                        <FileText size={48} className="mx-auto mb-4 opacity-30" />
                        <p>No reports found.</p>
                    </div>
                ) : (
                    filtered.map((record, idx) => {
                        const style = TRIAGE_STYLES[record.triage_level] || TRIAGE_STYLES.default;
                        return (
                            <div key={idx} className={`rounded-2xl border-2 p-5 ${style.bg} ${style.border} cursor-pointer hover:shadow-md transition-shadow`} onClick={() => onView(record)}>
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex items-center gap-2">
                                        <span className={style.color}>{style.icon}</span>
                                        <span className={`font-bold text-sm uppercase ${style.color}`}>{record.triage_level || 'N/A'}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-slate-400">
                                        <Clock size={12} />
                                        {new Date(record.createdAt).toLocaleString()}
                                    </div>
                                </div>
                                <p className="mt-3 text-sm text-slate-700 font-medium">Symptoms:</p>
                                <p className="text-sm text-slate-600 mt-1 line-clamp-2">{record.symptoms}</p>
                                {record.assessment && (
                                    <>
                                        <p className="mt-3 text-sm text-slate-700 font-medium">AI Assessment:</p>
                                        <p className="text-sm text-slate-600 mt-1 whitespace-pre-wrap line-clamp-3">{record.assessment}</p>
                                    </>
                                )}
                                {record.cnn_analysis && (
                                    <div className="mt-3 flex gap-4 text-xs text-slate-500">
                                        <span>X-ray: <span className="font-medium text-slate-700">{record.cnn_analysis.prediction}</span></span>
                                        <span>Confidence: <span className="font-medium text-slate-700">{(record.cnn_analysis.confidence * 100).toFixed(1)}%</span></span>
                                    </div>
                                )}
                                <div className="mt-3 flex justify-end">
                                    <button className="flex items-center gap-1.5 text-emerald-600 hover:text-emerald-800 text-xs font-semibold transition-colors">
                                        <Eye size={14} /> View Details
                                    </button>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}

const MedicalReportPage = () => {
    const [history, setHistory] = useState([]);
    const [selectedRecord, setSelected] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('/api/history')
            .then((r) => {
                if (!r.ok) throw new Error('Failed to fetch history');
                return r.json();
            })
            .then((data) => setHistory(data.history || []))
            .catch((e) => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                    <p className="text-slate-500 text-sm">Loading reports...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-4xl mx-auto p-6">
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700">{error}</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <div className="mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {selectedRecord ? (
                    <DetailView record={selectedRecord} onBack={() => setSelected(null)} />
                ) : (
                    <ListView history={history} onView={setSelected} />
                )}
            </div>
        </div>
    );
};

export default MedicalReportPage;