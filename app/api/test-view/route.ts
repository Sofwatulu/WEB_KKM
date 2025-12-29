import { NextResponse } from 'next/server';
import { put } from '@vercel/blob';

export async function GET() {
  try {
    const testData = {
      path: '/test',
      timestamp: new Date().toISOString(),
      userAgent: 'Test User Agent',
      referer: 'test',
    };

    const fileName = `page-views/test-${Date.now()}.json`;
    const blob = await put(fileName, JSON.stringify(testData), {
      access: 'public',
    });

    return NextResponse.json({
      success: true,
      message: 'Test view created',
      blobUrl: blob.url,
      data: testData,
    });
  } catch (error) {
    console.error('Test error:', error);
    return NextResponse.json(
      {
        error: 'Test failed',
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
