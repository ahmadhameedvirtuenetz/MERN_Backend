'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  FileText, 
  FolderOpen, 
  Eye, 
  Plus,
  RefreshCw,
  Database,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    docs: 0,
    categories: 0,
    published: 0,
    drafts: 0
  });
  const [recentDocs, setRecentDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [docsRes, catsRes] = await Promise.all([
        fetch('/api/docs'),
        fetch('/api/categories')
      ]);
      
      const docsData = await docsRes.json();
      const catsData = await catsRes.json();
      
      const docs = docsData.data || [];
      const categories = catsData.data || [];
      
      setStats({
        docs: docs.length,
        categories: categories.length,
        published: docs.filter(d => d.isPublished).length,
        drafts: docs.filter(d => !d.isPublished).length
      });
      
      setRecentDocs(docs.slice(0, 5));
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSeed = async () => {
    setSeeding(true);
    setMessage(null);
    
    try {
      const res = await fetch('/api/seed', { method: 'POST' });
      const data = await res.json();
      
      if (data.success) {
        setMessage({ type: 'success', text: 'Database seeded successfully!' });
        fetchData();
      } else {
        setMessage({ type: 'error', text: data.message || 'Failed to seed database' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Error seeding database' });
    } finally {
      setSeeding(false);
    }
  };

  const statCards = [
    { name: 'Total Documents', value: stats.docs, icon: FileText, color: 'from-blue-500 to-cyan-500' },
    { name: 'Categories', value: stats.categories, icon: FolderOpen, color: 'from-purple-500 to-pink-500' },
    { name: 'Published', value: stats.published, icon: Eye, color: 'from-green-500 to-emerald-500' },
    { name: 'Drafts', value: stats.drafts, icon: AlertCircle, color: 'from-yellow-500 to-orange-500' },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-zinc-400 mt-1">Manage your documentation</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleSeed}
            disabled={seeding}
            className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
          >
            <Database className={`w-4 h-4 ${seeding ? 'animate-spin' : ''}`} />
            {seeding ? 'Seeding...' : 'Seed Database'}
          </button>
          <Link
            href="/admin/docs/new"
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Document
          </Link>
        </div>
      </div>

      {/* Message */}
      {message && (
        <div className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
          message.type === 'success' 
            ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
            : 'bg-red-500/10 text-red-400 border border-red-500/20'
        }`}>
          {message.type === 'success' ? (
            <CheckCircle className="w-5 h-5" />
          ) : (
            <AlertCircle className="w-5 h-5" />
          )}
          {message.text}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat) => (
          <div
            key={stat.name}
            className="p-6 bg-zinc-900/50 rounded-xl border border-zinc-800"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              {loading ? (
                <div className="w-8 h-8 bg-zinc-800 rounded animate-pulse" />
              ) : (
                <span className="text-2xl font-bold">{stat.value}</span>
              )}
            </div>
            <p className="text-sm text-zinc-400">{stat.name}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="p-6 bg-zinc-900/50 rounded-xl border border-zinc-800">
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/admin/docs/new"
              className="p-4 bg-zinc-800/50 hover:bg-zinc-800 rounded-lg text-center transition-colors"
            >
              <FileText className="w-6 h-6 mx-auto mb-2 text-green-400" />
              <span className="text-sm">New Document</span>
            </Link>
            <Link
              href="/admin/categories/new"
              className="p-4 bg-zinc-800/50 hover:bg-zinc-800 rounded-lg text-center transition-colors"
            >
              <FolderOpen className="w-6 h-6 mx-auto mb-2 text-purple-400" />
              <span className="text-sm">New Category</span>
            </Link>
            <Link
              href="/admin/docs"
              className="p-4 bg-zinc-800/50 hover:bg-zinc-800 rounded-lg text-center transition-colors"
            >
              <Eye className="w-6 h-6 mx-auto mb-2 text-blue-400" />
              <span className="text-sm">View All Docs</span>
            </Link>
            <Link
              href="/"
              className="p-4 bg-zinc-800/50 hover:bg-zinc-800 rounded-lg text-center transition-colors"
            >
              <RefreshCw className="w-6 h-6 mx-auto mb-2 text-yellow-400" />
              <span className="text-sm">Preview Site</span>
            </Link>
          </div>
        </div>

        {/* Recent Documents */}
        <div className="p-6 bg-zinc-900/50 rounded-xl border border-zinc-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Recent Documents</h2>
            <Link href="/admin/docs" className="text-sm text-green-400 hover:text-green-300">
              View all
            </Link>
          </div>
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-12 bg-zinc-800 rounded animate-pulse" />
              ))}
            </div>
          ) : recentDocs.length > 0 ? (
            <div className="space-y-2">
              {recentDocs.map((doc) => (
                <Link
                  key={doc._id}
                  href={`/admin/docs/${doc._id}`}
                  className="flex items-center justify-between p-3 bg-zinc-800/50 hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-zinc-500" />
                    <span className="text-sm font-medium truncate">{doc.title}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    doc.isPublished 
                      ? 'bg-green-500/10 text-green-400' 
                      : 'bg-yellow-500/10 text-yellow-400'
                  }`}>
                    {doc.isPublished ? 'Published' : 'Draft'}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-zinc-500">
              <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No documents yet</p>
              <Link href="/admin/docs/new" className="text-green-400 text-sm hover:underline">
                Create your first document
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
