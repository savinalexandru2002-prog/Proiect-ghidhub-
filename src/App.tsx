import React from 'react';
import { useAuth } from './lib/AuthContext';
import { Github, LogOut, MessageSquare } from 'lucide-react';

export default function App() {
  const { user, signInWithGoogle, signOutUser } = useAuth();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-[#202c33] rounded-lg shadow-xl p-8 border border-[#313d45]">
        <h1 className="text-2xl font-bold mb-6 text-center text-[#00a884] flex items-center justify-center gap-2">
          <MessageSquare /> WhatsAI Studio
        </h1>
        {!user ? (
          <button onClick={signInWithGoogle} className="w-full bg-[#00a884] py-3 rounded-md font-semibold hover:bg-[#008f75] transition">
            Conectare cu Google
          </button>
        ) : (
          <div className="text-center">
            <p className="mb-4">Bun venit, {user.displayName}</p>
            <button onClick={signOutUser} className="text-red-400 flex items-center gap-2 mx-auto">
              <LogOut size={16} /> Deconectare
            </button>
          </div>
        )}
      </div>
    </div>
  );
}