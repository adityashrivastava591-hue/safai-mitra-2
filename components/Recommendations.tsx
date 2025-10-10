import React, { useState, useEffect } from 'react';
import type { ForecastAndRecommendation } from '../types';
import { getForecastAndRecommendations } from '../services/geminiService';
import Card from './Card';
import { getAqiColor, getAqiColorHex } from '../constants';
import AIIcon from './icons/AIIcon';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Recommendations: React.FC = () => {
    const [data, setData] = useState<ForecastAndRecommendation | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setError(null);
                const result = await getForecastAndRecommendations();
                setData(result);
            } catch (err) {
                setError('Failed to load forecast and recommendations.');
            } finally {
                setLoading(false);
            }
        };
        
        fetchData(); // Initial fetch
        const intervalId = setInterval(fetchData, 3600000); // Poll every 1 hour (3,600,000 ms)

        return () => clearInterval(intervalId); // Cleanup on unmount
    }, []); // The empty dependency array ensures this effect runs only once on mount

    if (loading) {
        return <div className="flex justify-center items-center h-full">Generating Forecast & Recommendations...</div>;
    }
    if (error) {
        return <div className="text-red-500 text-center">{error}</div>;
    }
    if (!data) {
        return null;
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card title="72-Hour Regional AQI Forecast">
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <BarChart data={data.forecast}>
                            <XAxis dataKey="hour" />
                            <YAxis />
                            <Tooltip 
                                contentStyle={{ backgroundColor: 'rgba(31, 41, 55, 0.8)', border: 'none', borderRadius: '0.5rem' }}
                                labelStyle={{ color: '#d1d5db' }}
                            />
                            <Bar dataKey="predictedAqi" name="Predicted AQI">
                                {data.forecast.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={getAqiColorHex(entry.predictedAqi)} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </Card>

            <Card title="AI-Powered Recommendation">
                <div className="flex flex-col h-full">
                    <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                             <div className="p-2 bg-blue-500/10 rounded-full">
                                <AIIcon className="text-blue-500" />
                            </div>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed">
                            {data.recommendation}
                        </p>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default Recommendations;