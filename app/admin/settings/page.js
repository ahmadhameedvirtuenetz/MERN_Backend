'use client';

import { useState } from 'react';
import { Database, RefreshCw, AlertTriangle, CheckCircle, Trash2 } from 'lucide-react';

export default function AdminSettingsPage() {
  const [seeding, setSeeding] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSeed = async () => {
    setSeeding(true);
    setMessage(null);
    
    try {
      const res = await fetch('/api/seed', { method: 'POST' });
      const data = await res.json();
      
      if (data.success) {
        setMessage({ 
          type: 'success', 
          text: `Database seeded successfully! Created ${data.data.categories} categories and ${data.data.docs} documents.` 
        });
      } else {
        setMessage({ type: 'error', text: data.message || 'Failed to seed database' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Error seeding database' });
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-zinc-400 mt-1">Configure your documentation site</p>
      </div>

      {/* Message */}
      {message && (
        <div className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
          message.type === 'success' 
            ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
            : 'bg-red-500/10 text-red-400 border border-red-500/20'
        }`}>
          {message.type === 'success' ? (
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
          ) : (
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          )}
          {message.text}
        </div>
      )}

      {/* Database Section */}
      <div className="p-6 bg-zinc-900/50 rounded-xl border border-zinc-800 mb-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Database className="w-5 h-5 text-green-400" />
          Database
        </h2>
        
        <div className="space-y-4">
          <div className="p-4 bg-zinc-800/50 rounded-lg">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-medium mb-1">Seed Database</h3>
                <p className="text-sm text-zinc-400">
                  Populate the database with sample documentation content including Node.js, Express.js, MongoDB, Authentication, API Development, and Deployment guides.
                </p>
              </div>
              <button
                onClick={handleSeed}
                disabled={seeding}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 whitespace-nowrap ml-4"
              >
                <RefreshCw className={`w-4 h-4 ${seeding ? 'animate-spin' : ''}`} />
                {seeding ? 'Seeding...' : 'Seed Now'}
              </button>
            </div>
          </div>

          <div className="p-4 bg-zinc-800/50 rounded-lg border border-yellow-500/20">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-medium mb-1 text-yellow-400">Warning</h3>
                <p className="text-sm text-zinc-400">
                  Seeding will only work if the database is empty. If you have existing data, you'll need to clear it first.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Environment Variables */}
      <div className="p-6 bg-zinc-900/50 rounded-xl border border-zinc-800 mb-6">
        <h2 className="text-lg font-semibold mb-4">Environment Variables</h2>
        
        <div className="space-y-3">
          <div className="p-3 bg-zinc-800/50 rounded-lg font-mono text-sm">
            <span className="text-purple-400">MONGODB_URI</span>
            <span className="text-zinc-600">=</span>
            <span className="text-green-400">mongodb+srv://...</span>
          </div>
          <div className="p-3 bg-zinc-800/50 rounded-lg font-mono text-sm">
            <span className="text-purple-400">NEXTAUTH_SECRET</span>
            <span className="text-zinc-600">=</span>
            <span className="text-green-400">your-secret-key</span>
          </div>
          <div className="p-3 bg-zinc-800/50 rounded-lg font-mono text-sm">
            <span className="text-purple-400">NEXTAUTH_URL</span>
            <span className="text-zinc-600">=</span>
            <span className="text-green-400">http://localhost:3000</span>
          </div>
        </div>
        
        <p className="text-sm text-zinc-500 mt-4">
          Configure these environment variables in your <code className="text-green-400">.env.local</code> file for local development or in your Vercel project settings for production.
        </p>
      </div>

      {/* Deployment Info */}
      <div className="p-6 bg-zinc-900/50 rounded-xl border border-zinc-800">
        <h2 className="text-lg font-semibold mb-4">Deployment</h2>
        
        <div className="space-y-4">
          <div>
            <h3 className="font-medium mb-2">Deploy to Vercel</h3>
            <ol className="text-sm text-zinc-400 space-y-2 list-decimal list-inside">
              <li>Push your code to GitHub</li>
              <li>Import the repository in Vercel</li>
              <li>Add your environment variables</li>
              <li>Deploy!</li>
            </ol>
          </div>
          
          <div className="pt-4 border-t border-zinc-800">
            <h3 className="font-medium mb-2">MongoDB Atlas Setup</h3>
            <ol className="text-sm text-zinc-400 space-y-2 list-decimal list-inside">
              <li>Create a free cluster at <a href="https://mongodb.com/atlas" target="_blank" className="text-green-400 hover:underline">mongodb.com/atlas</a></li>
              <li>Create a database user</li>
              <li>Whitelist your IP (or 0.0.0.0/0 for all IPs)</li>
              <li>Copy the connection string to MONGODB_URI</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
