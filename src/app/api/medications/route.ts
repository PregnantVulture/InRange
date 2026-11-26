import { NextRequest, NextResponse } from 'next/server';
import { medicationSchema } from '@/lib/validations';
import { getCurrentUser } from '@/lib/auth';
import db from '@/lib/db';

// GET - Fetch user's medications
export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const stmt = db.prepare(`
      SELECT * FROM medications
      WHERE user_id = ? AND active = 1
      ORDER BY created_at DESC
    `);
    const medications = stmt.all(user.id);

    return NextResponse.json({ medications });
  } catch (error) {
    console.error('Get medications error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST - Add a new medication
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
    const result = medicationSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.flatten() },
        { status: 400 }
      );
    }

    const { name, dosage, frequency, times, notes } = result.data;

    const stmt = db.prepare(`
      INSERT INTO medications (user_id, name, dosage, frequency, times, notes)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const insertResult = stmt.run(
      user.id,
      name,
      dosage || null,
      frequency || null,
      times ? JSON.stringify(times) : null,
      notes || null
    );

    // Fetch the inserted medication
    const medStmt = db.prepare('SELECT * FROM medications WHERE id = ?');
    const medication = medStmt.get(insertResult.lastInsertRowid);

    return NextResponse.json({
      message: 'Medication added successfully',
      medication,
    });
  } catch (error) {
    console.error('Add medication error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
