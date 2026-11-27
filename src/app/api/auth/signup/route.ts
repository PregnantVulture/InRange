import { NextRequest, NextResponse } from 'next/server';
import { signupSchema } from '@/lib/validations';
import { createUser, getUserByEmail, hashPassword, setAuthCookie, generateToken } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Clean email if provided
    if (body.email) {
      body.email = body.email.trim().toLowerCase();
    }

    // Validate input
    const result = signupSchema.safeParse(body);
    if (!result.success) {
      const firstError = Object.values(result.error.flatten().fieldErrors)[0]?.[0] || 'Validation failed';
      return NextResponse.json(
        { error: firstError, details: result.error.flatten() },
        { status: 400 }
      );
    }

    const { email, password, phone } = result.data;

    // Check if user already exists
    const existingUser = getUserByEmail(email);
    if (existingUser) {
      return NextResponse.json(
        { error: 'An account with this email already exists' },
        { status: 409 }
      );
    }

    // Hash password
    const passwordHash = await hashPassword(password);

    // Create user
    const user = createUser(email, passwordHash, phone || undefined);

    // Generate token and set cookie
    const token = generateToken(user.id);
    await setAuthCookie(token);

    return NextResponse.json({
      message: 'Account created successfully',
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
