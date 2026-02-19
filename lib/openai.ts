import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function predictFit(
  measurements: {
    height?: number;
    weight?: number;
    shoeSizeEU?: number;
    danceStyles: string[];
    preferredBrands: string[];
  },
  product: {
    brand: string;
    category: string;
    name: string;
    sizeOptions: string[];
  }
) {
  const prompt = `
You are a dancewear fit prediction AI. Given dancer profile and product details, recommend the perfect size.

Dancer profile:
- Height: ${measurements.height ?? 'not provided'} cm
- Weight: ${measurements.weight ?? 'not provided'} kg
- Shoe size EU: ${measurements.shoeSizeEU ?? 'not provided'}
- Dance styles: ${measurements.danceStyles.join(', ')}
- Preferred brands: ${measurements.preferredBrands.join(', ') || 'none'}

Product:
- Brand: ${product.brand}
- Category: ${product.category}
- Name: ${product.name}
- Available sizes: ${product.sizeOptions.join(', ')}

Consider brand-specific sizing quirks (e.g., Capezio runs true to size, Bloch can be tight, Grishko pointe shoes size half smaller). Provide:
1. Recommended size (one from available sizes)
2. Confidence percentage (0-100)
3. Brief reasoning (1-2 sentences)
`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: "You are a precise dancewear fit specialist." },
      { role: "user", content: prompt }
    ],
    temperature: 0.3,
  });

  const content = completion.choices[0].message.content || '';
  // Parse the response (simple heuristic)
  const sizeMatch = content.match(/size[s]?[:\s]+([A-Z0-9]+)/i);
  const confidenceMatch = content.match(/confidence[s]?[:\s]+(\d+)/i);

  return {
    recommendedSize: sizeMatch ? sizeMatch[1] : product.sizeOptions[0],
    confidence: confidenceMatch ? parseInt(confidenceMatch[1]) : 70,
    reasoning: content.split('\n').slice(0, 2).join(' ').trim(),
    raw: content
  };
}

export async function generateStylistRecommendation(
  description: string,
  budget?: number,
  styles?: string[]
) {
  const prompt = `
You are a dance stylist assistant. The dancer describes what they need.

User request: "${description}"
${budget ? `Budget: $${budget}` : ''}
${styles ? `Preferred styles: ${styles.join(', ')}` : ''}

Provide:
1. Three complete outfit suggestions (each: item name + brand + estimated price)
2. For each, explain why it fits the request
3. Total estimated cost per outfit
`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: "You are an expert dancewear stylist with deep knowledge of brands, fabrics, and performance requirements." },
      { role: "user", content: prompt }
    ],
    temperature: 0.7,
  });

  return completion.choices[0].message.content;
}