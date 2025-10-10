import { GoogleGenAI, Type } from "@google/genai";
import type { DashboardData, SourceData, InterventionDataPoint, ForecastAndRecommendation } from '../types';

// The Vite config (`vite.config.js`) handles replacing `process.env.API_KEY` with the actual key from the `.env` file at build time.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const generateJson = async <T,>(prompt: string, schema: any): Promise<T> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: schema,
            },
        });
        const text = response.text.trim();
        return JSON.parse(text) as T;
    } catch (error) {
        console.error("Error generating content from Gemini:", error);
        throw new Error("Failed to fetch data from AI service.");
    }
};


export const getDashboardData = (): Promise<DashboardData> => {
    const prompt = `Generate mock JSON data for the Vayu-Darpan policymaker dashboard. I need:
1. 'regionalAqi': An integer between 50 and 500 for Delhi-NCR.
2. 'trend': A string, either 'improving', 'stable', or 'worsening'.
3. 'dominantSource': A string (e.g., 'Vehicular Emissions').
4. 'communityReports': An integer between 10 and 200.
5. 'mapData': An array of exactly 5 objects for the following locations: 'Anand Vihar', 'Mundka', 'IGI Airport', 'Noida Sector 62', 'Gurugram Sector 51'. Each object must have an 'id' (string, e.g., 'loc1'), 'name' (the location name), 'aqi' (integer between 50-500), and precise 'lat' (latitude) and 'lng' (longitude) coordinates.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            regionalAqi: { type: Type.INTEGER },
            trend: { type: Type.STRING },
            dominantSource: { type: Type.STRING },
            communityReports: { type: Type.INTEGER },
            mapData: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        id: { type: Type.STRING },
                        name: { type: Type.STRING },
                        aqi: { type: Type.INTEGER },
                        lat: { type: Type.NUMBER },
                        lng: { type: Type.NUMBER },
                    },
                    required: ['id', 'name', 'aqi', 'lat', 'lng'],
                },
            },
        },
        required: ['regionalAqi', 'trend', 'dominantSource', 'communityReports', 'mapData'],
    };
    return generateJson<DashboardData>(prompt, schema);
};

export const getSourceAttributionData = (region: string, pollutant: string): Promise<{ sources: SourceData[] }> => {
    const prompt = `Generate mock JSON data for a pie chart representing air pollution source attribution in ${region} for the pollutant ${pollutant}. The output should be an array of objects under a 'sources' key. Each object should have a 'name' (e.g., 'Vehicular', 'Industrial', 'Stubble Burning', 'Dust', 'Biomass Burning') and a 'value' (percentage as a number). The percentages must sum to 100. Provide 4-5 sources.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            sources: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        value: { type: Type.NUMBER },
                    },
                    required: ['name', 'value'],
                },
            },
        },
        required: ['sources'],
    };
    return generateJson<{ sources: SourceData[] }>(prompt, schema);
};


export const getInterventionData = (intervention: string): Promise<{ data: InterventionDataPoint[] }> => {
    const prompt = `Generate mock JSON data for a time-series line chart showing the effectiveness of the '${intervention}' policy on PM2.5 levels in Delhi. The data should be in an array under a 'data' key. It should cover 10 days before the intervention, the 15 days of the intervention, and 10 days after. The output should be an array of 35 objects, each with a 'day' (e.g., 'Day -10', 'Day 1', 'Day 16') and a 'pm25' value (integer). Show a clear dip in PM2.5 during the intervention period ('Day 1' to 'Day 15') and a slight rise after.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            data: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        day: { type: Type.STRING },
                        pm25: { type: Type.INTEGER },
                    },
                    required: ['day', 'pm25'],
                },
            },
        },
        required: ['data'],
    };
    return generateJson<{ data: InterventionDataPoint[] }>(prompt, schema);
};

export const getForecastAndRecommendations = (): Promise<ForecastAndRecommendation> => {
    const prompt = `Generate a mock 72-hour AQI forecast for Delhi-NCR and provide an AI-powered policy recommendation. The output should be a JSON object with two keys: 'forecast' and 'recommendation'. 'forecast' should be an array of objects, covering the next 72 hours at 12-hour intervals (e.g., '+12h', '+24h', etc.). Each object should have 'hour' and 'predictedAqi' (integer). 'recommendation' should be a string of about 50-70 words suggesting a proactive policy measure based on the forecast data, especially if a spike is predicted.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            forecast: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        hour: { type: Type.STRING },
                        predictedAqi: { type: Type.INTEGER },
                    },
                    required: ['hour', 'predictedAqi'],
                },
            },
            recommendation: { type: Type.STRING },
        },
        required: ['forecast', 'recommendation'],
    };
    return generateJson<ForecastAndRecommendation>(prompt, schema);
};