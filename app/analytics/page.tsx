'use client';

import { useEffect, useState } from 'react';
import { BarChart3, Eye, Globe, TrendingUp, Activity, Zap } from 'lucide-react';

interface PageView {
  path: string;
  timestamp: string;
  userAgent?: string;
  referer?: string;
}

export default function PageViewsPage() {
  const [views, setViews] = useState<PageView[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState({
    totalViews: 0,
    uniquePaths: 0,
    uniqueReferers: 0,
  });

  useEffect(() => {
    const fetchViews = async () => {
      try {
        setError(null);
        const response = await fetch('/api/views-stats');
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        
        if (data.error) {
          throw new Error(data.error);
        }
        
        setViews(data.views || []);
        setStats(data.stats || {
          totalViews: 0,
          uniquePaths: 0,
          uniqueReferers: 0,
        });
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error occurred';
        console.error('Error fetching page views:', message);
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchViews();
    const interval = setInterval(fetchViews, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="py-20 bg-background min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <span
            className="inline-block text-accent font-medium text-sm uppercase tracking-wider animate-fade-in-up opacity-0"
            style={{ animationDelay: "0ms", animationFillMode: "forwards" }}
          >
            Statistik dan Laporan
          </span>
          <h1
            className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-2 text-balance animate-fade-in-up opacity-0 flex items-center justify-center gap-3"
            style={{ animationDelay: "100ms", animationFillMode: "forwards" }}
          >
            <BarChart3 className="w-8 h-8" />
            Analisis Tampilan Halaman
          </h1>
        </div>

        {/* Stats Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Card 1: Total Views */}
          <div className="group relative rounded-lg overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative bg-card border border-border rounded-lg p-6 hover:border-blue-500/50 transition-all duration-300 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-muted-foreground text-sm font-semibold uppercase tracking-wider">Total Tampilan</p>
                  <p className="text-4xl font-bold text-foreground mt-2">{stats.totalViews}</p>
                </div>
                <Eye className="w-8 h-8 text-blue-500 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <TrendingUp className="w-4 h-4" />
                <span>Real-time tracking</span>
              </div>
            </div>
          </div>

          {/* Card 2: Unique Pages */}
          <div className="group relative rounded-lg overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-blue-500/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative bg-card border border-border rounded-lg p-6 hover:border-blue-500/50 transition-all duration-300 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-muted-foreground text-sm font-semibold uppercase tracking-wider">Halaman Unik</p>
                  <p className="text-4xl font-bold text-foreground mt-2">{stats.uniquePaths}</p>
                </div>
                <Globe className="w-8 h-8 text-blue-500 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Zap className="w-4 h-4" />
                <span>Berbagai halaman</span>
              </div>
            </div>
          </div>

          {/* Card 3: Referrers */}
          <div className="group relative rounded-lg overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-rose-500/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative bg-card border border-border rounded-lg p-6 hover:border-blue-500/50 transition-all duration-300 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-muted-foreground text-sm font-semibold uppercase tracking-wider">Sumber Rujukan</p>
                  <p className="text-4xl font-bold text-foreground mt-2">{stats.uniqueReferers}</p>
                </div>
                <Activity className="w-8 h-8 text-blue-500 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <TrendingUp className="w-4 h-4" />
                <span>Sumber pengunjung</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
