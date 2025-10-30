import { NextRequest, NextResponse } from 'next/server';
import { findUserByEmail, createUser } from '@/lib/db';
import { RegisterCredentials, ApiResponse, AuthUser } from '@/types';
import bcrypt from 'bcrypt';

export async function POST(request: NextRequest) {
  try {
    const body: RegisterCredentials = await request.json();
    const { username, email, password } = body;

    // Validate input
    if (!username || !email || !password) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Tous les champs sont requis',
      }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Le mot de passe doit contenir au moins 6 caractères',
      }, { status: 400 });
    }

    const existingUser = await findUserByEmail(email);
    
    if (existingUser) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Cet email est déjà utilisé',
      }, { status: 409 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user in database
    const newUser = await createUser({
      username,
      email,
      password: hashedPassword,
    });

    // Return user data (without password)
    const authUser: AuthUser = {
      id: newUser.id,
      username: newUser.username,
      email: newUser.email,
    };

    return NextResponse.json<ApiResponse<AuthUser>>({
      success: true,
      data: authUser,
    }, { status: 201 });

  } catch (error) {
    console.error('Register error:', error);
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Erreur serveur',
    }, { status: 500 });
  }
}