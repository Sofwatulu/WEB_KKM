import { list } from '@vercel/blob';
import { NextResponse } from 'next/server';

interface PageViewData {
  path: string;
  timestamp: string;
  userAgent?: string;
  referer?: string;
}

interface CacheData {
  views: PageViewData[];
  stats: {
    totalViews: number;
    uniquePaths: number;
    uniqueReferers: number;
  };
  timestamp: number;
}

const cache: { data: CacheData | null } = { data: null };
const CACHE_TTL = 60 * 1000; // 60 detik

function isCacheValid(): boolean {
  if (!cache.data) return false;
  return Date.now() - cache.data.timestamp < CACHE_TTL;
}

export async function GET() {
  if (isCacheValid() && cache.data) {
    return NextResponse.json({
      views: cache.data.views,
      stats: cache.data.stats,
      cached: true,
    });
  }

  try {
    let blobs = [];
    try {
      const result = await list({ prefix: 'page-views/' });
      blobs = result.blobs || [];
    } catch (error) {
      console.error('Error listing blobs:', error);
      if (cache.data) {
        return NextResponse.json({
          views: cache.data.views,
          stats: cache.data.stats,
          cached: true,
          stale: true,
        });
      }
      return NextResponse.json({
        views: [],
        stats: {
          totalViews: 0,
          uniquePaths: 0,
          uniqueReferers: 0,
        },
      });
    }

    if (blobs.length === 0) {
      const emptyResult = {
        views: [],
        stats: {
          totalViews: 0,
          uniquePaths: 0,
          uniqueReferers: 0,
        },
      };
      cache.data = { ...emptyResult, timestamp: Date.now() };
      return NextResponse.json(emptyResult);
    }

    const views: PageViewData[] = [];
    const uniquePaths = new Set<string>();
    const uniqueReferers = new Set<string>();

    const recentBlobs = blobs.slice(Math.max(0, blobs.length - 30));
    
    const fetchPromises = recentBlobs.map(async (blob) => {
      try {
        const response = await fetch(blob.url);
        if (!response.ok) {
          console.warn(`Blob fetch failed for ${blob.pathname}: ${response.status}`);
          return null;
        }
        return (await response.json()) as PageViewData;
      } catch (error) {
        console.error(`Error fetching blob ${blob.pathname}:`, error);
        return null;
      }
    });

    const results = await Promise.all(fetchPromises);
    
    for (const data of results) {
      if (data) {
        views.push(data);
        uniquePaths.add(data.path);
        uniqueReferers.add(data.referer || 'direct');
      }
    }

    views.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    const responseData = {
      views,
      stats: {
        totalViews: blobs.length,
        uniquePaths: uniquePaths.size,
        uniqueReferers: uniqueReferers.size,
      },
    };

    cache.data = { ...responseData, timestamp: Date.now() };

    return NextResponse.json(responseData);
  } catch (error) {
    console.error('Error fetching statistics:', error);
    return NextResponse.json(
      {
        error: 'Failed to fetch statistics',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
