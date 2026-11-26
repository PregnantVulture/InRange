import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import db from '@/lib/db';

// POST - Mark medication as taken or skipped
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const { id } = await params;
    const medicationId = parseInt(id);

    if (isNaN(medicationId)) {
      return NextResponse.json(
        { error: 'Invalid medication ID' },
        { status: 400 }
      );
    }

    // Verify medication belongs to user
    const medStmt = db.prepare('SELECT * FROM medications WHERE id = ? AND user_id = ?');
    const medication = medStmt.get(medicationId, user.id);

    if (!medication) {
      return NextResponse.json(
        { error: 'Medication not found' },
        { status: 404 }
      );
    }

    const body = await request.json();
    const { scheduled_time, skipped, notes } = body;

    const stmt = db.prepare(`
      INSERT INTO medication_logs (user_id, medication_id, scheduled_time, taken_at, skipped, notes)
      VALUES (?, ?, ?, CURRENT_TIMESTAMP, ?, ?)
    `);

    const result = stmt.run(
      user.id,
      medicationId,
      scheduled_time || null,
      skipped ? 1 : 0,
      notes || null
    );

    return NextResponse.json({
      message: skipped ? 'Medication marked as skipped' : 'Medication marked as taken',
      logId: result.lastInsertRowid,
    });
  } catch (error) {
    console.error('Log medication error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// GET - Get medication logs for today
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const { id } = await params;
    const medicationId = parseInt(id);

    if (isNaN(medicationId)) {
      return NextResponse.json(
        { error: 'Invalid medication ID' },
        { status: 400 }
      );
    }

    const stmt = db.prepare(`
      SELECT * FROM medication_logs
      WHERE user_id = ? AND medication_id = ? AND DATE(created_at) = DATE('now')
      ORDER BY created_at DESC
    `);
    const logs = stmt.all(user.id, medicationId);

    return NextResponse.json({ logs });
  } catch (error) {
    console.error('Get medication logs error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
