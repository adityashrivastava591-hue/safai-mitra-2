import React, { useState, useEffect } from 'react';
import type { DashboardData } from '../types';
import { getDashboardData } from '../services/geminiService';
import Card from './Card';
import { getAqiColor } from '../constants';

// FIX: Changed KPICard's `value` prop type from `string | number` to `React.ReactNode`.
// This allows passing React components (like the trend arrow span) as values, resolving the type error.
const KPICard: React.FC<{ title: string; value: React.ReactNode; subtext?: string; valueClass?: string }> = ({ title, value, subtext, valueClass }) => (
    <Card title={title}>
        <p className={`text-4xl font-bold ${valueClass}`}>{value}</p>
        {subtext && <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{subtext}</p>}
    </Card>
);

const Dashboard: React.FC = () => {
    const [data, setData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);
                const result = await getDashboardData();
                setData(result);
            } catch (err) {
                setError('Failed to load dashboard data. Please try again later.');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return <div className="flex justify-center items-center h-full">Loading Dashboard...</div>;
    }
    if (error) {
        return <div className="text-red-500 text-center">{error}</div>;
    }
    if (!data) {
        return null;
    }

    const trendArrow = () => {
        switch (data.trend) {
            case 'improving': return <span className="text-green-500">↓ Improving</span>;
            case 'worsening': return <span className="text-red-500">↑ Worsening</span>;
            default: return <span className="text-yellow-500">→ Stable</span>;
        }
    };
    
    const aqiColorClass = getAqiColor(data.regionalAqi).replace('bg-opacity-10', '');

    return (
        <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <KPICard title="Regional Average AQI" value={data.regionalAqi} subtext="Delhi-NCR" valueClass={aqiColorClass} />
                <KPICard title="24-Hour Trend" value={trendArrow()} />
                <KPICard title="Dominant Source" value={data.dominantSource} valueClass="text-3xl text-gray-800 dark:text-gray-100" />
                <KPICard title="Community Reports" value={data.communityReports} subtext="Past 24 hours" valueClass="text-blue-500"/>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card title="Real-time AQI Map" className="lg:col-span-2 h-96">
                    <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-md flex items-center justify-center">
                        <p className="text-gray-500 dark:text-gray-400">Map Visualization Placeholder</p>
                    </div>
                </Card>
                <Card title="Community Reports Heatmap" className="h-96">
                     <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-md flex items-center justify-center">
                        <p className="text-gray-500 dark:text-gray-400">Heatmap Placeholder</p>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;