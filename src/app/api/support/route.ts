import { NextResponse } from 'next/server';
import { getTapTapCreateDb } from '@/lib/mongodb';

const MAX_SCREENSHOT_BYTES = 4 * 1024 * 1024; // 4 MB raw file cap (~5.3 MB base64, safely inside MongoDB 16 MB BSON limit)
const ALLOWED_MIME_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);

interface ScreenshotPayload {
  fileName: string;
  mimeType: string;
  size: number;
  dataUrl: string;
}

export async function GET() {
  if (!process.env.MONGODB_URI) {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
  try {
    await getTapTapCreateDb();
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const app = typeof body?.app === 'string' ? body.app.trim() : '';
    const topic = typeof body?.topic === 'string' ? body.topic.trim() : 'Question';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    const screenshot = body?.screenshot as ScreenshotPayload | null | undefined;

    if (!name || name.length < 2) {
      return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (!app) {
      return NextResponse.json({ error: 'Please select an app.' }, { status: 400 });
    }
    if (!message || message.length < 5) {
      return NextResponse.json(
        { error: 'Please enter a message describing your issue or question.' },
        { status: 400 },
      );
    }

    let validatedScreenshot: ScreenshotPayload | null = null;
    if (screenshot) {
      if (
        !ALLOWED_MIME_TYPES.has(screenshot.mimeType) ||
        typeof screenshot.dataUrl !== 'string' ||
        !screenshot.dataUrl.startsWith(`data:${screenshot.mimeType};base64,`)
      ) {
        return NextResponse.json(
          { error: 'Screenshot must be a valid PNG, JPG, or WebP image.' },
          { status: 400 },
        );
      }
      if (typeof screenshot.size !== 'number' || screenshot.size > MAX_SCREENSHOT_BYTES) {
        return NextResponse.json(
          { error: 'Screenshot file size must be 4 MB or smaller.' },
          { status: 400 },
        );
      }
      validatedScreenshot = {
        fileName: String(screenshot.fileName || 'screenshot').slice(0, 140),
        mimeType: screenshot.mimeType,
        size: screenshot.size,
        dataUrl: screenshot.dataUrl,
      };
    }

    if (!process.env.MONGODB_URI) {
      return NextResponse.json(
        {
          error:
            'Database connection is not configured yet. Add MONGODB_URI to .env.local to store submissions in MongoDB Atlas.',
        },
        { status: 503 },
      );
    }

    const db = await getTapTapCreateDb();
    const doc = {
      name,
      email,
      app,
      topic,
      message,
      screenshot: validatedScreenshot,
      status: 'open',
      createdAt: new Date(),
    };

    const result = await db.collection('ticket').insertOne(doc);

    return NextResponse.json(
      {
        ok: true,
        id: result.insertedId.toString(),
        createdAt: doc.createdAt.toISOString(),
      },
      { status: 201 },
    );
  } catch (err) {
    console.error('[POST /api/support] Error:', err);
    return NextResponse.json(
      { error: 'Could not save support request. Please check your MongoDB connection or try email.' },
      { status: 500 },
    );
  }
}
