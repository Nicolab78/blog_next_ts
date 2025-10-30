'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import CommentSection from '@/components/CommentSection';
import { Post, Comment } from '@/types';

interface PostWithComments extends Post {
  comments: Comment[];
}

export default function PostDetailPage() {
  const params = useParams();
  const postId = params.id as string;
  
  const [post, setPost] = useState<PostWithComments | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPost();
  }, [postId]);

  const fetchPost = async () => {
    try {
      const response = await fetch(`/api/posts/${postId}`);
      const data = await response.json();
      
      if (data.success) {
        setPost(data.data);
      } else {
        setError(data.error || 'Post non trouvé');
      }
    } catch (err) {
      setError('Erreur de connexion au serveur');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg">Chargement du post...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 text-lg mb-4">{error || 'Post non trouvé'}</p>
        <Link href="/" className="text-blue-600 hover:text-blue-800">
          ← Retour à l'accueil
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Link href="/" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
        ← Retour à l'accueil
      </Link>

      <article className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          {post.title}
        </h1>

        <div className="text-gray-500 mb-6 pb-6 border-b border-gray-200">
          <span className="font-semibold text-gray-700">{post.authorName}</span>
          {' • '}
          <span>{formatDate(post.createdAt)}</span>
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
            {post.content}
          </p>
        </div>
      </article>

      <div className="bg-white rounded-lg shadow-md p-8">
        <CommentSection
          postId={postId}
          comments={post.comments}
          onCommentAdded={fetchPost}
        />
      </div>
    </div>
  );
}
