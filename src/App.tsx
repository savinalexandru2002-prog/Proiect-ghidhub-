import React, { useState } from 'react';
import { Github, LogOut, Loader2 } from 'lucide-react';

export default function App() {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<{ email: string } | null>(null);

  const signInWithGoogle = () => {
    setLoading(true);
    setTimeout(() => {
      setUser({ email: 'user@example.com' });
      setLoading(false);
    }, 1000);
  };

  const signOutUser = () => setUser(null);

  if (loading) return <div className='h-screen flex items-center justify-center'><Loader2 className='animate-spin' /></div>;

  return (
    <div className='min-h-screen bg-gray-50 p-8'>
      <header className='flex justify-between items-center mb-8'>
        <h1 className='text-2xl font-bold flex items-center gap-2'><Github /> WhatsAI Studio</h1>
        {user ? (
          <button onClick={signOutUser} className='bg-red-500 text-white px-4 py-2 rounded flex items-center gap-2'><LogOut size={16}/> Logout</button>
        ) : (
          <button onClick={signInWithGoogle} className='bg-blue-600 text-white px-4 py-2 rounded'>Sign In</button>
        )}
      </header>
      <main className='bg-white p-6 rounded-lg shadow'>
        {user ? <p>Welcome, {user.email}</p> : <p>Please sign in to manage projects.</p>}
      </main>
    </div>
  );
}