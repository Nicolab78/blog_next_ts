import { NextRequest, NextResponse } from 'next/server';
import { findUserById, findPostById, createComment } from '@/lib/db';
import { CreateCommentData, ApiResponse } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body: CreateCommentData & { authorId: string } = await request.json();
    const { content, postId, authorId } = body;

    if (!content || !postId || !authorId) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Contenu, post et auteur requis',
      }, { status: 400 });
    }

    // Check if post exists
    const post = await findPostById(postId);
    if (!post) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Post non trouvé',
      }, { status: 404 });
    }

    // Find author
    const author = await findUserById(authorId);
    if (!author) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Utilisateur non trouvé',
      }, { status: 404 });
    }

    // Create new comment
    const newComment = await createComment({
      content,
      postId,
      authorId,
    });

    // ✅ Utilise typeof au lieu de Comment
    return NextResponse.json<ApiResponse<typeof newComment>>({
      success: true,
      data: newComment,
    }, { status: 201 });

  } catch (error) {
    console.error('Create comment error:', error);
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Erreur serveur',
    }, { status: 500 });
  }
}