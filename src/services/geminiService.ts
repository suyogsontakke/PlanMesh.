import { TripFormData, Itinerary } from '../types';
import { GoogleGenAI, Type } from '@google/genai';

const apiKey = import.meta.env.VITE_API_KEY || import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key' });

export async function generateItinerary(data: TripFormData): Promise<Itinerary> {
  const prompt = `Plan a trip from ${data.origin} to ${data.destination} for ${data.days} days.
Budget: ${data.budget}. Travelers: ${data.travelers}. Transport: ${data.transportMode}.
Styles: ${data.style.join(', ')}.
Provide a rich, highly detailed response matching the requested schema. Ensure the coordinates are accurate.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3.6-flash',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          destinationName: { type: Type.STRING },
          overview: { type: Type.STRING },
          totalEstimatedCost: { type: Type.STRING },
          durationDays: { type: Type.INTEGER },
          transportMode: { type: Type.STRING },
          coordinates: { 
            type: Type.OBJECT, 
            properties: { lat: { type: Type.NUMBER }, lng: { type: Type.NUMBER } } 
          },
          originCoordinates: { 
            type: Type.OBJECT, 
            properties: { lat: { type: Type.NUMBER }, lng: { type: Type.NUMBER } } 
          },
          bookingSuggestions: {
            type: Type.OBJECT,
            properties: { hotelArea: { type: Type.STRING }, transportType: { type: Type.STRING } }
          },
          secretTips: { type: Type.ARRAY, items: { type: Type.STRING } },
          exchangeRateInfo: { type: Type.STRING },
          precautions: { type: Type.ARRAY, items: { type: Type.STRING } },
          youtubeSearchTerms: { type: Type.ARRAY, items: { type: Type.STRING } },
          days: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                dayNumber: { type: Type.INTEGER },
                theme: { type: Type.STRING },
                dailyQuote: { type: Type.STRING },
                summary: { type: Type.STRING },
                activities: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      time: { type: Type.STRING },
                      description: { type: Type.STRING },
                      location: { type: Type.STRING },
                      estimatedCost: { type: Type.STRING }
                    }
                  }
                }
              }
            }
          },
          packingTips: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      }
    }
  });
  
  if (!response.text) throw new Error('No response from Gemini');
  
  const result = JSON.parse(response.text);
  result.transportMode = data.transportMode;
  return result;
}

export async function generateProfileImage(prompt: string): Promise<string> {
    const aiApi = new GoogleGenAI({ apiKey: apiKey || 'dummy-key' });
    const response = await aiApi.models.generateImages({
        model: 'imagen-3.0-generate-002',
        prompt: prompt,
        config: {
            numberOfImages: 1,
            outputMimeType: 'image/jpeg',
            aspectRatio: '1:1'
        }
    });

    const base64Image = response.generatedImages[0].image.imageBytes;
    return `data:image/jpeg;base64,${base64Image}`;
}
