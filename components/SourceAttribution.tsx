import React, { useState, useEffect, useCallback } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { SourceData } from '../types';
import { getSourceAttributionData } from '../services/geminiService';
import Card from './Card';
import { PIE_CHART_COLORS } from '../constants';
import ChevronDownIcon from './icons/ChevronDownIcon';

const FilterDropdown: React.FC<{ label: string, options: string[], selected: string, onChange: (value: string) => void }> = ({ label, options, selected, onChange }) => (
    <div className="relative">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
        <select
            value={selected}
            onChange={(e) => onChange(e.target.value)}
            className="appearance-none w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 py-2 px-3 pr-8 rounded-md leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
            {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 dark:text-gray-300 pt-6">
            <ChevronDownIcon />
        </div>
    </div>
);

const SourceAttribution: React.FC = () => {
    const [data, setData] = useState<SourceData[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [region, setRegion] = useState<string>('Delhi-NCR');
    const [pollutant, setPollutant] = useState<string>('PM2.5');

    const regions = ['Delhi-NCR', 'Gurugram', 'Noida', 'Ghaziabad', 'Faridabad'];
    const pollutants = ['PM2.5', 'PM10', 'NO2', 'CO'];

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const result = await getSourceAttributionData(region, pollutant);
            setData(result.sources);
        } catch (err) {
            setError('Failed to load source attribution data.');
        } finally {
            setLoading(false);
        }
    }, [region, pollutant]);

    useEffect(() => {
        fetchData(); // This handles initial load and filter changes, with a loader.

        const backgroundFetch = async () => {
            try {
                const result = await getSourceAttributionData(region, pollutant);
                setData(result.sources);
            } catch (err) {
                // Log polling errors to the console without showing an error message to the user
                console.error('Source attribution poll failed:', err);
            }
        };

        const intervalId = setInterval(backgroundFetch, 300000); // Poll every 5 minutes (300,000 ms)

        return () => clearInterval(intervalId); // Cleanup interval on unmount or when filters change
    }, [fetchData, region, pollutant]);


    return (
        <Card title="Pollution Source Attribution">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <FilterDropdown label="Region" options={regions} selected={region} onChange={setRegion} />
                <FilterDropdown label="Pollutant" options={pollutants} selected={pollutant} onChange={setPollutant} />
            </div>

            <div style={{ width: '100%', height: 400 }}>
                {loading && <div className="flex justify-center items-center h-full">Generating Chart...</div>}
                {error && <div className="text-red-500 text-center h-full flex items-center justify-center">{error}</div>}
                {!loading && !error && (
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                outerRadius={150}
                                fill="#8884d8"
                                dataKey="value"
                                nameKey="name"
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={PIE_CHART_COLORS[index % PIE_CHART_COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value: number) => `${value.toFixed(1)}%`} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                )}
            </div>
        </Card>
    );
};

export default SourceAttribution;