'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getAuthUser, clearAuthUser } from '@/lib/auth';
import { AuthUser } from '@/types';

export default function Header() {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    setUser(getAuthUser());
  }, []);

  const handleLogout = () => {
    clearAuthUser();
    setUser(null);
    window.location.href = '/';
  };

  return (
    <header className="bg-blue-600 text-white shadow-md">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold hover:text-blue-200">
            📝 Mon Blog
          </Link>
          
          <div className="flex gap-4 items-center">
            <Link href="/" className="hover:text-blue-200">
              Accueil
            </Link>
            
            {user ? (
              <>
                <Link href="/create-post" className="hover:text-blue-200">
                  Créer un post
                </Link>
                <span className="text-blue-200">
                  Bonjour, {user.username}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded"
                >
                  Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="hover:text-blue-200">
                  Connexion
                </Link>
                <Link
                  href="/register"
                  className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded"
                >
                  Inscription
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
