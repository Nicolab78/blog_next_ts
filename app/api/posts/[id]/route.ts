import { NextRequest, NextResponse } from 'next/server';
import { findPostById, getCommentsByPost } from '@/lib/db';
import { ApiResponse } from '@/types';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const postId = params.id;
    
    const post = await findPostById(postId);

    if (!post) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Post non trouvé',
      }, { status: 404 });
    }

    // Récupérer les commentaires
    const comments = await getCommentsByPost(postId);

    // Ajouter les commentaires au post
    const postWithComments = {
      ...post,
      comments,
    };

    return NextResponse.json<ApiResponse<typeof postWithComments>>({
      success: true,
      data: postWithComments,
    });

  } catch (error) {
    console.error('Get post error:', error);
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Erreur serveur',
    }, { status: 500 });
  }
}