import { NextRequest, NextResponse } from 'next/server';
import { glucoseLogSchema } from '@/lib/validations';
import { getCurrentUser } from '@/lib/auth';
import db from '@/lib/db';

// GET - Fetch glucose logs for current user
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

    const stmt = db.prepare(`
      SELECT * FROM glucose_logs
      WHERE user_id = ?
      ORDER BY logged_at DESC
      LIMIT ? OFFSET ?
    `);
    const logs = stmt.all(user.id, limit, offset);

    // Get summary stats
    const statsStmt = db.prepare(`
      SELECT
        COUNT(*) as total_readings,
        AVG(value_mg_dl) as avg_glucose,
        MAX(value_mg_dl) as max_glucose,
        MIN(value_mg_dl) as min_glucose
      FROM glucose_logs
      WHERE user_id = ?
    `);
    const stats = statsStmt.get(user.id);

    return NextResponse.json({
      logs,
      stats,
    });
  } catch (error) {
    console.error('Get glucose logs error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST - Log a new glucose reading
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
    const result = glucoseLogSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.flatten() },
        { status: 400 }
      );
    }

    const { value_mg_dl, reading_type, notes } = result.data;

    const stmt = db.prepare(`
      INSERT INTO glucose_logs (user_id, value_mg_dl, reading_type, notes)
      VALUES (?, ?, ?, ?)
    `);

    const insertResult = stmt.run(
      user.id,
      value_mg_dl,
      reading_type || 'Morning Fasting (Empty Stomach)',
      notes || null
    );

    // Fetch the inserted log
    const logStmt = db.prepare('SELECT * FROM glucose_logs WHERE id = ?');
    const log = logStmt.get(insertResult.lastInsertRowid);

    return NextResponse.json({
      message: 'Glucose logged successfully',
      log,
    });
  } catch (error) {
    console.error('Log glucose error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
