"use client";

import { useState, useEffect } from "react";
import {
    FileText, CheckCircle, Activity, Calendar,
    Search, SlidersHorizontal, ArrowLeft, Download,
    Share2, User, AlertTriangle, Info,
    Eye,
} from "lucide-react";
import Image from "next/image";

function RiskBadge({ risk, large = false }) {
    const map = {
        Low: "bg-emerald-100 text-emerald-700 border-emerald-200",
        Medium: "bg-amber-100   text-amber-700   border-amber-200",
        High: "bg-red-100     text-red-700     border-red-200",
    };
    return (
        <span className={`border font-semibold rounded-full
      ${large ? "text-sm px-3 py-1" : "text-xs px-2.5 py-0.5"}
      ${map[risk] ?? map.Low}`}>
            {risk}
        </span>
    );
}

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


function ProgressBar({ value, color = "bg-slate-800" }) {
    return (
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
                className={`h-full ${color} rounded-full transition-all duration-700`}
                style={{ width: `${value}%` }}
            />
        </div>
    );
}

function DetailView({ report, onBack }) {
    const riskColors = {
        Low: { pill: "bg-emerald-500", text: "text-emerald-600", light: "bg-emerald-50 border-emerald-200" },
        Medium: { pill: "bg-amber-500", text: "text-amber-600", light: "bg-amber-50   border-amber-200" },
        High: { pill: "bg-red-500", text: "text-red-600", light: "bg-red-50     border-red-200" },
    };
    const rc = riskColors[report.healthRisk] ?? riskColors.Low;
    const [imgError, setImgError] = useState(false);

    // placeholder if the original image fails
    const imageUrl = imgError || !report.scanImage
        ? "https://placehold.co/800x600?text=Medical+Scan"
        : report.scanImage;

    return (
        <div className="flex flex-col gap-6">

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3">
                    <button
                        onClick={onBack}
                        className="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center
              hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                        <ArrowLeft size={16} className="text-slate-600" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">AI Diagnosis Result</h1>
                        <p className="text-slate-500 text-sm">Analysis ID: #{report.id}</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-emerald-500
            text-emerald-600 text-sm font-semibold hover:bg-emerald-50 transition-colors cursor-pointer">
                        <Share2 size={15} /> Share
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500
            hover:bg-emerald-600 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer">
                        <Download size={15} /> Download Report
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                    {[
                        { icon: User, label: "Patient", value: report.patient },
                        { icon: Activity, label: "Scan Type", value: report.scanType },
                        { icon: Calendar, label: "Date", value: report.date },
                        { icon: FileText, label: "Age", value: `${report.age} years` },
                    ].map(({ icon: Icon, label, value }) => (
                        <div key={label} className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                <Icon size={18} className="text-emerald-600" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-500">{label}</p>
                                <p className="text-sm font-semibold text-slate-800">{value}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                <div className="flex flex-col gap-6">
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                        <h2 className="text-base font-bold text-slate-900 mb-4">Uploaded Medical Scan</h2>
                        <div className="relative rounded-xl overflow-hidden bg-slate-100 aspect-[4/3] flex items-center justify-center">
                            <Image
                                src={imageUrl}
                                alt={`${report.scanType} scan`}
                                className="w-full h-full object-cover"
                                onError={() => setImgError(true)}
                                loading="lazy"
                                width={800}
                                height={500}
                            />
                            <div className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                                AI Analyzed
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                        <h2 className="text-base font-bold text-slate-900 mb-5">Detected Parameters</h2>
                        <div className="flex flex-col gap-5">
                            {report.detectedParameters.map((param) => {
                                const statusColor =
                                    param.status === "Normal" ? "text-emerald-600" :
                                        param.status === "Low" || param.status === "Borderline" || param.status.includes("Mild") ? "text-amber-600" :
                                            "text-red-600";
                                const barColor =
                                    param.value >= 85 ? "bg-slate-800" :
                                        param.value >= 65 ? "bg-amber-500" :
                                            "bg-red-500";
                                return (
                                    <div key={param.name}>
                                        <div className="flex items-center justify-between mb-1.5">
                                            <span className="text-sm font-medium text-slate-700">{param.name}</span>
                                            <span className={`text-sm font-semibold ${statusColor}`}>{param.status}</span>
                                        </div>
                                        <ProgressBar value={param.value} color={barColor} />
                                        <p className="text-right text-xs text-slate-400 mt-1">{param.value}%</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-6">

                    <div className={`rounded-2xl border p-6 ${rc.light}`}>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center">
                                <CheckCircle size={24} className="text-white" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 font-medium">AI Diagnosis</p>
                                <p className="text-base font-bold text-slate-900">{report.diagnosisDetail}</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white rounded-xl p-4 border border-slate-200">
                                <p className="text-xs text-slate-500 mb-1">Confidence Level</p>
                                <p className="text-2xl font-bold text-slate-900">
                                    {report.confidence}%{" "}
                                    <span className="text-sm font-semibold text-emerald-600">
                                        {report.confidence >= 90 ? "Very High" : report.confidence >= 80 ? "High" : "Moderate"}
                                    </span>
                                </p>
                            </div>
                            <div className="bg-white rounded-xl p-4 border border-slate-200">
                                <p className="text-xs text-slate-500 mb-1">Risk Level</p>
                                <p className={`text-3xl font-bold ${rc.text}`}>{report.healthRisk}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                        <h2 className="text-base font-bold text-slate-900 mb-4">
                            Possible Diagnoses (Ranked by AI)
                        </h2>
                        <div className="flex flex-col gap-4">
                            {report.possibleDiagnoses.map((d) => (
                                <div key={d.name} className="border border-slate-100 rounded-xl p-4">
                                    <div className="flex items-center gap-2 flex-wrap mb-1.5">
                                        <span className="text-sm font-bold text-slate-900">{d.name}</span>
                                        <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{d.risk}</span>
                                    </div>
                                    <p className="text-xs text-slate-500 leading-relaxed mb-3">{d.description}</p>
                                    <div className="flex items-center justify-between mb-1.5">
                                        <span className="text-xs text-slate-500">Probability</span>
                                        <span className="text-xs font-semibold text-slate-800">{d.probability}%</span>
                                    </div>
                                    <ProgressBar value={d.probability} color="bg-slate-800" />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                        <h2 className="text-base font-bold text-slate-900 mb-4">Health Risk Indicator</h2>
                        <div className="grid grid-cols-3 rounded-xl overflow-hidden mb-4">
                            <div className={`py-2.5 text-center text-sm font-bold ${report.healthRisk === "Low" ? "bg-emerald-500 text-white" : "bg-emerald-100 text-emerald-700"}`}>Low</div>
                            <div className={`py-2.5 text-center text-sm font-bold ${report.healthRisk === "Medium" ? "bg-emerald-500 text-white" : "bg-emerald-100 text-emerald-700"}`}>Medium</div>
                            <div className={`py-2.5 text-center text-sm font-bold ${report.healthRisk === "High" ? "bg-red-500 text-white" : "bg-red-100 text-red-400"}`}>High</div>
                        </div>
                        <div className={`flex items-start gap-2.5 rounded-xl p-3 border ${rc.light}`}>
                            <CheckCircle size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                            <p className="text-sm text-slate-700 leading-relaxed">
                                Current risk assessment indicates{" "}
                                <span className={`font-semibold ${rc.text}`}>{report.healthRisk.toLowerCase()} risk</span>{" "}
                                for any serious medical conditions. Continue with regular monitoring.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-9 h-9 bg-emerald-100 rounded-xl flex items-center justify-center">
                            <Info size={18} className="text-emerald-600" />
                        </div>
                        <h2 className="text-base font-bold text-slate-900">Suggested Next Steps</h2>
                    </div>
                    <div className="flex flex-col gap-3">
                        {report.suggestedNextSteps.map((step, i) => (
                            <div key={step} className="flex items-start gap-3">
                                <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <span className="text-xs font-bold text-white">{i + 1}</span>
                                </div>
                                <p className="text-sm text-slate-600 leading-relaxed">{step}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-gradient-to-br from-slate-800 to-emerald-800 rounded-2xl p-6 text-white">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center">
                            <Activity size={18} className="text-white" />
                        </div>
                        <h2 className="text-base font-bold">AI Analysis Insights</h2>
                    </div>
                    <div className="flex flex-col gap-3">
                        {report.aiInsights.map((insight) => (
                            <div key={insight} className="flex items-start gap-3">
                                <CheckCircle size={16} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                                <p className="text-sm text-slate-200 leading-relaxed">{insight}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h3 className="text-base font-bold text-slate-900 mb-1">Need Further Assistance?</h3>
                    <p className="text-sm text-slate-500">Consult with our medical professionals for detailed analysis</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <button className="px-5 py-2.5 rounded-xl border border-emerald-500 text-emerald-600
            text-sm font-semibold hover:bg-emerald-50 transition-colors cursor-pointer">
                        Schedule Consultation
                    </button>
                    <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-500
            hover:bg-red-600 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer">
                        <AlertTriangle size={15} /> Report Emergency
                    </button>
                </div>
            </div>
        </div>
    );
}

function ListView({ reports, onView }) {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatus] = useState("All Status");

    const filtered = reports.filter((r) => {
        const matchSearch =
            r.scanType.toLowerCase().includes(search.toLowerCase()) ||
            r.aiDiagnosis.toLowerCase().includes(search.toLowerCase());
        const matchStatus = statusFilter === "All Status" || r.status === statusFilter;
        return matchSearch && matchStatus;
    });

    const totalReports = reports.length;
    const completed = reports.filter((r) => r.status === "Completed").length;
    const avgConfidence = Math.round(reports.reduce((s, r) => s + r.confidence, 0) / reports.length);
    const thisMonth = reports.filter((r) => r.date.startsWith("2026-03")).length;

    return (
        <div className="flex flex-col gap-6">

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Medical Reports History</h1>
                    <p className="text-slate-500 mt-1">View and manage all your AI diagnostic reports</p>
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500
          hover:bg-emerald-600 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer self-start sm:self-auto">
                    <Activity size={16} /> New Report
                </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={FileText} label="Total Reports" value={totalReports} iconBg="bg-emerald-100" iconColor="text-emerald-600" />
                <StatCard icon={CheckCircle} label="Completed" value={completed} iconBg="bg-emerald-100" iconColor="text-emerald-600" />
                <StatCard icon={Activity} label="Avg Confidence" value={`${avgConfidence}%`} iconBg="bg-slate-100" iconColor="text-slate-600" />
                <StatCard icon={Calendar} label="This Month" value={thisMonth} iconBg="bg-emerald-100" iconColor="text-emerald-600" />
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by scan type or diagnosis..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm
              text-slate-700 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100
              transition-all placeholder:text-slate-400"
                    />
                </div>
                <div className="flex gap-3">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatus(e.target.value)}
                        className="appearance-none px-4 py-2.5 rounded-xl border border-slate-200 text-sm
              text-slate-700 outline-none focus:border-emerald-400 cursor-pointer bg-white"
                    >
                        <option>All Status</option>
                        <option>Completed</option>
                        <option>Pending</option>
                        <option>Under Review</option>
                    </select>
                    <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200
            text-sm text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer font-medium">
                        <SlidersHorizontal size={15} /> More Filters
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

                <div className="grid grid-cols-[110px_1fr_1fr_130px_100px_130px_120px] gap-4 px-5 py-3.5
          bg-gradient-to-r from-slate-800 to-emerald-700 text-white text-xs font-semibold">
                    <span>Date</span>
                    <span>Scan Type</span>
                    <span>AI Diagnosis</span>
                    <span>Confidence</span>
                    <span>Risk Level</span>
                    <span>Status</span>
                    <span>Actions</span>
                </div>

                {filtered.length === 0 ? (
                    <div className="py-16 text-center text-slate-400 text-sm">No reports found.</div>
                ) : (
                    filtered.map((report, idx) => (
                        <div
                            key={report.id}
                            className={`grid grid-cols-[110px_1fr_1fr_130px_100px_130px_120px] gap-4 px-5 py-4
                items-center text-sm border-b border-slate-100 last:border-0 transition-colors
                ${idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"} hover:bg-emerald-50/40`}
                        >
                            <div className="flex items-center gap-2 text-slate-600">
                                <Calendar size={13} className="text-slate-400 flex-shrink-0" />
                                <span className="text-xs leading-tight">{report.date}</span>
                            </div>

                            <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <FileText size={14} className="text-emerald-600" />
                                </div>
                                <span className="font-semibold text-slate-800 text-xs leading-tight">{report.scanType}</span>
                            </div>

                            <span className="text-slate-600 text-xs">{report.aiDiagnosis}</span>

                            <div className="flex items-center gap-2">
                                <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-emerald-500 rounded-full"
                                        style={{ width: `${report.confidence}%` }}
                                    />
                                </div>
                                <span className="text-xs font-semibold text-slate-700 w-8 flex-shrink-0">{report.confidence}%</span>
                            </div>

                            <RiskBadge risk={report.riskLevel} />

                            <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                                <CheckCircle size={13} className="text-emerald-500" />
                                <span className="bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                                    {report.status}
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => onView(report)}
                                    className="flex items-center gap-1.5 text-emerald-600 hover:text-emerald-800
                    text-xs font-semibold transition-colors cursor-pointer"
                                >
                                    <Eye size={14} /> View
                                </button>
                                <button className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer">
                                    <Download size={14} />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

const MedicalReportPage = () => {
    const [reports, setReports] = useState([]);
    const [selectedReport, setSelected] = useState(null);
    const [loadingData, setLoadingData] = useState(true);

    useEffect(() => {
        fetch("/db/medical_reports.json")
            .then((res) => res.json())
            .then((data) => { setReports(data); setLoadingData(false); })
            .catch((err) => { console.error("Failed to load reports:", err); setLoadingData(false); });
    }, []);

    if (loadingData) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                    <p className="text-slate-500 text-sm">Loading reports…</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <div className="mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {selectedReport ? (
                    <DetailView report={selectedReport} onBack={() => setSelected(null)} />
                ) : (
                    <ListView reports={reports} onView={setSelected} />
                )}
            </div>
        </div>
    );
};

export default MedicalReportPage;