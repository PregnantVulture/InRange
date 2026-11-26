import { NextRequest, NextResponse } from 'next/server';
import { profileSchema } from '@/lib/validations';
import { getCurrentUser } from '@/lib/auth';
import db from '@/lib/db';

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const stmt = db.prepare('SELECT * FROM user_profiles WHERE user_id = ?');
    const profile = stmt.get(user.id);

    return NextResponse.json({ profile });
  } catch (error) {
    console.error('Get profile error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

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
    const result = profileSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.flatten() },
        { status: 400 }
      );
    }

    const data = result.data;

    // Check if profile exists
    const existingStmt = db.prepare('SELECT id FROM user_profiles WHERE user_id = ?');
    const existing = existingStmt.get(user.id);

    if (existing) {
      // Update existing profile
      const updateStmt = db.prepare(`
        UPDATE user_profiles
        SET
          full_name = COALESCE(?, full_name),
          age = COALESCE(?, age),
          gender = COALESCE(?, gender),
          weight_kg = COALESCE(?, weight_kg),
          height_cm = COALESCE(?, height_cm),
          diabetes_type = COALESCE(?, diabetes_type),
          diagnosis_years = COALESCE(?, diagnosis_years),
          updated_at = CURRENT_TIMESTAMP
        WHERE user_id = ?
      `);

      updateStmt.run(
        data.full_name || null,
        data.age || null,
        data.gender || null,
        data.weight_kg || null,
        data.height_cm || null,
        data.diabetes_type || null,
        data.diagnosis_years || null,
        user.id
      );
    } else {
      // Create new profile
      const insertStmt = db.prepare(`
        INSERT INTO user_profiles (user_id, full_name, age, gender, weight_kg, height_cm, diabetes_type, diagnosis_years)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);

      insertStmt.run(
        user.id,
        data.full_name || null,
        data.age || null,
        data.gender || null,
        data.weight_kg || null,
        data.height_cm || null,
        data.diabetes_type || null,
        data.diagnosis_years || null
      );
    }

    // Fetch updated profile
    const profileStmt = db.prepare('SELECT * FROM user_profiles WHERE user_id = ?');
    const profile = profileStmt.get(user.id);

    return NextResponse.json({
      message: 'Profile saved successfully',
      profile,
    });
  } catch (error) {
    console.error('Save profile error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
