import { put } from '@vercel/blob';
import { NextRequest, NextResponse } from 'next/server';

interface PageView {
  path: string;
  timestamp: string;
  userAgent?: string;
  referer?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as PageView;
    const { path, timestamp, userAgent, referer } = body;

    if (!path || !timestamp) {
      return NextResponse.json(
        { error: 'Missing required fields: path, timestamp' },
        { status: 400 }
      );
    }

    const date = new Date(timestamp);
    const dateStr = date.toISOString().split('T')[0];
    const pathClean = path.replace(/\//g, '-').slice(0, -1) || 'home';
    const fileName = `page-views/${dateStr}/${pathClean}-${Date.now()}.json`;

    const viewData = {
      path,
      timestamp,
      userAgent: userAgent || 'unknown',
      referer: referer || 'direct',
    };

    const blob = await put(fileName, JSON.stringify(viewData), {
      access: 'public',
    });

    return NextResponse.json({
      success: true,
      blobUrl: blob.url,
      fileName,
    });
  } catch (error) {
    console.error('Error tracking page view:', error);
    return NextResponse.json(
      { error: 'Failed to track page view' },
      { status: 500 }
    );
  }
}
