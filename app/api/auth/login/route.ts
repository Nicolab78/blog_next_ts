import { NextRequest, NextResponse } from 'next/server';
import { findUserByEmail } from '@/lib/db';
import { LoginCredentials, ApiResponse, AuthUser } from '@/types';
import bcrypt from 'bcrypt';

export async function POST(request: NextRequest) {
  try {
    const body: LoginCredentials = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Email et mot de passe requis',
      }, { status: 400 });
    }

    // Find user
    const user = await findUserByEmail(email);
    
    if (!user) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Email ou mot de passe incorrect',
      }, { status: 401 });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    
    if (!isPasswordValid) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Email ou mot de passe incorrect',
      }, { status: 401 });
    }

    const authUser: AuthUser = {
      id: user.id,
      username: user.username,
      email: user.email,
    };

    return NextResponse.json<ApiResponse<AuthUser>>({
      success: true,
      data: authUser,
    });

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Erreur serveur',
    }, { status: 500 });
  }
}