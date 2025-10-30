import { NextRequest, NextResponse } from 'next/server';
import { getAllPosts, findUserById, createPost } from '@/lib/db';
import { CreatePostData, ApiResponse } from '@/types';

// GET all posts
export async function GET() {
  try {
    const posts = await getAllPosts();

    return NextResponse.json<ApiResponse<typeof posts>>({
      success: true,
      data: posts,
    });
  } catch (error) {
    console.error('Get posts error:', error);
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Erreur serveur',
    }, { status: 500 });
  }
}

// POST new post
export async function POST(request: NextRequest) {
  try {
    const body: CreatePostData & { authorId: string } = await request.json();
    const { title, content, authorId } = body;

    // Validate input
    if (!title || !content || !authorId) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Titre, contenu et auteur requis',
      }, { status: 400 });
    }

    // Find author
    const author = await findUserById(authorId);
    if (!author) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Utilisateur non trouvé',
      }, { status: 404 });
    }

    // Create new post
    const newPost = await createPost({
      title,
      content,
      authorId,
    });

    return NextResponse.json<ApiResponse<typeof newPost>>({
      success: true,
      data: newPost,
    }, { status: 201 });

  } catch (error) {
    console.error('Create post error:', error);
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Erreur serveur',
    }, { status: 500 });
  }
}