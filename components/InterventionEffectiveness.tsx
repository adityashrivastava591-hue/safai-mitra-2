import React, { useState, useEffect, useCallback } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceArea } from 'recharts';
import type { InterventionDataPoint } from '../types';
import { getInterventionData } from '../services/geminiService';
import Card from './Card';
import ChevronDownIcon from './icons/ChevronDownIcon';

const InterventionEffectiveness: React.FC = () => {
    const [data, setData] = useState<InterventionDataPoint[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [intervention, setIntervention] = useState<string>('Odd-Even Scheme');

    const interventions = ['Odd-Even Scheme', 'Construction Ban', 'GRAP Stage IV', 'Anti-Smog Guns'];

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const result = await getInterventionData(intervention);
            setData(result.data);
        } catch (err) {
            setError('Failed to load intervention data.');
        } finally {
            setLoading(false);
        }
    }, [intervention]);

    useEffect(() => {
        fetchData(); // This handles initial load and filter changes, with a loader.

        const backgroundFetch = async () => {
            try {
                const result = await getInterventionData(intervention);
                setData(result.data);
            } catch (err) {
                // Log polling errors to the console without showing an error message to the user
                console.error('Intervention effectiveness poll failed:', err);
            }
        };

        const intervalId = setInterval(backgroundFetch, 3600000); // Poll every 1 hour (3,600,000 ms)

        return () => clearInterval(intervalId); // Cleanup interval on unmount or when intervention changes
    }, [fetchData, intervention]);

    return (
        <Card title="Intervention Effectiveness Module">
            <div className="max-w-xs mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Select Intervention</label>
                <div className="relative">
                    <select
                        value={intervention}
                        onChange={(e) => setIntervention(e.target.value)}
                        className="appearance-none w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 py-2 px-3 pr-8 rounded-md leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        {interventions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 dark:text-gray-300">
                        <ChevronDownIcon />
                    </div>
                </div>
            </div>

            <div style={{ width: '100%', height: 400 }}>
                {loading && <div className="flex justify-center items-center h-full">Generating Analysis...</div>}
                {error && <div className="text-red-500 text-center h-full flex items-center justify-center">{error}</div>}
                {!loading && !error && data.length > 0 && (
                    <ResponsiveContainer>
                        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                            <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                            <YAxis label={{ value: 'PM2.5 (µg/m³)', angle: -90, position: 'insideLeft' }} />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="pm25" stroke="#3b82f6" strokeWidth={2} name="PM2.5 Level" />
                            <ReferenceArea x1="Day 1" x2="Day 15" stroke="red" strokeOpacity={0.3} label={{ value: "Intervention Period", position: "insideTop", fill: '#ef4444' }} />
                        </LineChart>
                    </ResponsiveContainer>
                )}
            </div>
        </Card>
    );
};

export default InterventionEffectiveness;