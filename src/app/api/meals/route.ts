import { NextRequest, NextResponse } from 'next/server';
import { mealLogSchema } from '@/lib/validations';
import { getCurrentUser } from '@/lib/auth';
import db from '@/lib/db';

// GET - Fetch meal logs for current user
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '30');
    const offset = parseInt(searchParams.get('offset') || '0');
    const date = searchParams.get('date'); // Filter by specific date

    let query = `
      SELECT * FROM meal_logs
      WHERE user_id = ?
    `;
    const params: (number | string)[] = [user.id];

    if (date) {
      query += ` AND DATE(logged_at) = ?`;
      params.push(date);
    }

    query += ` ORDER BY logged_at DESC LIMIT ? OFFSET ?`;
    params.push(limit, offset);

    const stmt = db.prepare(query);
    const logs = stmt.all(...params);

    // Get daily carb summary (last 7 days)
    const carbStmt = db.prepare(`
      SELECT
        DATE(logged_at) as date,
        SUM(estimated_carbs_g) as total_carbs,
        COUNT(*) as meal_count
      FROM meal_logs
      WHERE user_id = ? AND logged_at >= DATE('now', '-7 days')
      GROUP BY DATE(logged_at)
      ORDER BY date DESC
    `);
    const carbSummary = carbStmt.all(user.id);

    return NextResponse.json({
      logs,
      carbSummary,
    });
  } catch (error) {
    console.error('Get meal logs error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST - Log a new meal
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const body = await request.json();

    // Validate input
    const result = mealLogSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.flatten() },
        { status: 400 }
      );
    }

    const { meal_type, description, estimated_carbs_g, foods } = result.data;

    const stmt = db.prepare(`
      INSERT INTO meal_logs (user_id, meal_type, description, estimated_carbs_g, foods)
      VALUES (?, ?, ?, ?, ?)
    `);

    const insertResult = stmt.run(
      user.id,
      meal_type,
      description || null,
      estimated_carbs_g || null,
      foods ? JSON.stringify(foods) : null
    );

    // Fetch the inserted log
    const logStmt = db.prepare('SELECT * FROM meal_logs WHERE id = ?');
    const log = logStmt.get(insertResult.lastInsertRowid);

    return NextResponse.json({
      message: 'Meal logged successfully',
      log,
    });
  } catch (error) {
    console.error('Log meal error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
