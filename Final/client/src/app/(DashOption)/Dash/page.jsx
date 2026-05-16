export const dynamic = 'force-dynamic';

import React from 'react';
import Graph from '../../Components/Dashboard/Graph';
import Cards from '../../Components/Dashboard/Cards';
import Score from '../../Components/Dashboard/Score';
import { HeartPulse } from 'lucide-react';

import Recentscan from '../../Components/Dashboard/Recentscan';
import { dashboard_data, recent_data } from '@/lib/loaddata';
import Link from 'next/link';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';
import { MongoClient } from 'mongodb';

async function getRealHistory() {
    try {
        const session = await auth.api.getSession({ headers: await headers() });
        if (!session?.user) return null;
        
        const uri = process.env.AUTH_DB_URI || "mongodb://mongo:27017/Auth_db";
        const client = new MongoClient(uri);
        await client.connect();
        const db = client.db("Auth_db");
        const history = await db.collection("diagnosis_history")
            .find({ userId: session.user.id })
            .sort({ createdAt: -1 })
            .limit(50)
            .toArray();
        await client.close();
        return history;
    } catch (e) {
        console.error(e);
        return null;
    }
}

const Page = async () => {
    const defaultCards = await dashboard_data();
    const defaultRecent = await recent_data();
    
    const history = await getRealHistory();
    const hasHistory = history && history.length > 0;
    
    // Calculate stats if we have real history
    let loadData = defaultCards;
    let loadData_2 = defaultRecent;
    
    if (hasHistory) {
        const emergencyCount = history.filter(h => h.triage_level === 'Emergency').length;
        const avgConfidence = history.filter(h => h.cnn_analysis).length > 0 
            ? Math.round(history.filter(h => h.cnn_analysis).reduce((acc, curr) => acc + curr.cnn_analysis.confidence, 0) / history.filter(h => h.cnn_analysis).length * 100) 
            : 0;

        loadData = [
            {
                title: "Total Reports",
                value: history.length,
                change: "Actual data",
                icon: "https://cdn-icons-png.flaticon.com/512/14360/14360508.png"
            },
            {
                title: "Emergencies",
                value: emergencyCount,
                change: "Actual data",
                icon: "https://cdn-icons-png.flaticon.com/512/9745/9745728.png"
            },
            {
                title: "Health Score",
                value: emergencyCount > 0 ? 60 : 95,
                change: "Estimated",
                icon: "https://cdn-icons-png.flaticon.com/512/3004/3004458.png"
            },
            {
                title: "Avg Confidence",
                value: avgConfidence > 0 ? `${avgConfidence}%` : "N/A",
                change: "CNN Accuracy",
                icon: "https://cdn-icons-png.flaticon.com/512/11073/11073397.png"
            }
        ];
        
        loadData_2 = history.map(item => ({
            type: "Diagnostic Scan",
            diagnosis: item.assessment?.substring(0, 50) + "...",
            date: new Date(item.createdAt).toLocaleDateString(),
            confidence: item.cnn_analysis ? Math.round(item.cnn_analysis.confidence * 100) : 90,
            status: item.triage_level
        }));
    }

    return (
        <div className="max-w-full md:p-6 text-black flex-1">
            <div className="space-y-4">
                <h1 className="text-2xl md:text-4xl font-bold">
                    Dashboard
                </h1>

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    {/* Changed <p> to <div> to avoid hydration nesting issues */}
                    <div>
                        <h2 className="text-gray-700 font-semibold text-lg md:text-2xl">
                            Welcome Back! Here is your health Overview
                        </h2>
                    </div>

                    <Link href="/SymptomScan" className="bg-[#19bf82] hover:bg-[#16a36f] text-white px-6 py-2 rounded-2xl flex items-center gap-2 w-full md:w-auto justify-center transition-colors">
                        <HeartPulse size={18} />
                        New Diagnosis
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                {loadData.map((item, index) => (
                    <Cards key={index} data={item} />
                ))}
            </div>

            <div className="mt-6 space-y-6">
                <Graph />
                <Recentscan loadData_2={loadData_2} />
                <Score />
            </div>
        </div>
    );
};

export default Page;