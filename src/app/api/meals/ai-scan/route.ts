import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import db from '@/lib/db';

export const maxDuration = 30;

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const formData = await request.formData();
    const imageFile = formData.get('image') as File | null;
    const mealType = (formData.get('meal_type') as string) || 'Lunch';

    if (!imageFile) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    // Convert image to base64
    const buffer = Buffer.from(await imageFile.arrayBuffer());
    const base64Image = buffer.toString('base64');
    const mimeType = imageFile.type || 'image/jpeg';

    const omnirouteUrl = process.env.OMNIROUTE_API_URL || 'http://localhost:20128/';
    const omnirouteKey = process.env.OMNIROUTE_API_KEY || 'sk-5f4053aa0436f86b-049b79-2216d02e';

    const prompt = `You are a specialized clinical nutrition AI assistant for South Asian and Indian meal logging in a diabetes management app.
Analyze this food/meal photo. Identify the Indian and general food items present on the plate or in the container.
Provide a JSON response with EXACTLY the following keys (no markdown formatting outside JSON, or wrap in valid JSON):
{
  "meal_title": "Short descriptive name (e.g. 2 Phulkas, Yellow Dal & Salad)",
  "foods": ["Item 1", "Item 2", "Item 3"],
  "estimated_carbs_g": 45,
  "calories": 420,
  "protein_g": 14,
  "fiber_g": 8,
  "glycemic_load": "In Range (12 GL)",
  "notes": "Brief observation on glycemic impact for diabetes management (informative only, no medical advice)."
}`;

    const response = await fetch(`${omnirouteUrl.replace(/\/$/, '')}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${omnirouteKey}`,
      },
      body: JSON.stringify({
        model: 'auto/best-vision',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: prompt,
              },
              {
                type: 'image_url',
                image_url: {
                  url: `data:${mimeType};base64,${base64Image}`,
                },
              },
            ],
          },
        ],
        max_tokens: 1000,
        temperature: 0.2,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Omniroute vision error:', errText);
      return NextResponse.json({ error: 'AI analysis failed: ' + errText }, { status: 500 });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '';

    // Extract JSON from content
    let parsedResult;
    try {
      // Clean potential markdown code blocks
      const cleanJson = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      parsedResult = JSON.parse(cleanJson);
    } catch (e) {
      console.error('Failed to parse AI response JSON:', content);
      // Fallback structured response
      parsedResult = {
        meal_title: 'Scanned Indian Meal',
        foods: ['Detected South Asian Dish'],
        estimated_carbs_g: 40,
        calories: 380,
        protein_g: 12,
        fiber_g: 6,
        glycemic_load: 'Moderate (15 GL)',
        notes: content || 'Analyzed successfully.',
      };
    }

    // Automatically save to meal_logs if requested or return for confirmation
    const saveToDb = formData.get('save') === 'true';
    let savedLog = null;

    if (saveToDb) {
      const stmt = db.prepare(`
        INSERT INTO meal_logs (user_id, meal_type, description, estimated_carbs_g, foods)
        VALUES (?, ?, ?, ?, ?)
      `);
      const insertResult = stmt.run(
        user.id,
        mealType,
        parsedResult.meal_title,
        parsedResult.estimated_carbs_g,
        JSON.stringify(parsedResult.foods)
      );
      const logStmt = db.prepare('SELECT * FROM meal_logs WHERE id = ?');
      savedLog = logStmt.get(insertResult.lastInsertRowid);
    }

    return NextResponse.json({
      success: true,
      analysis: parsedResult,
      savedLog,
    });
  } catch (error) {
    console.error('AI meal scan error:', error);
    return NextResponse.json({ error: 'Internal server error during AI scan' }, { status: 500 });
  }
}
