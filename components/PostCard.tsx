import Link from 'next/link';
import { Post } from '@/types';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <Link href={`/post/${post.id}`}>
        <h2 className="text-2xl font-bold text-gray-800 mb-2 hover:text-blue-600">
          {post.title}
        </h2>
      </Link>
      
      <div className="text-sm text-gray-500 mb-3">
        Par <span className="font-semibold">{post.authorName}</span> • {formatDate(post.createdAt)}
      </div>
      
      <p className="text-gray-700 line-clamp-3">
        {post.content}
      </p>
      
      <Link
        href={`/post/${post.id}`}
        className="inline-block mt-4 text-blue-600 hover:text-blue-800 font-semibold"
      >
        Lire la suite →
      </Link>
    </div>
  );
}
