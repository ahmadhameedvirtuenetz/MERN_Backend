import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Doc from '@/models/Doc';

// GET all docs
export async function GET(request) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const published = searchParams.get('published');
    
    let query = {};
    if (category) query.category = category;
    if (published === 'true') query.isPublished = true;
    if (published === 'false') query.isPublished = false;
    
    const docs = await Doc.find(query)
      .populate('category', 'name slug')
      .sort({ category: 1, order: 1 });
    
    return NextResponse.json({ success: true, data: docs });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// POST create new doc
export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    
    // Generate slug from title if not provided
    if (!body.slug) {
      body.slug = body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    }

    const doc = await Doc.create(body);
    const populatedDoc = await Doc.findById(doc._id).populate('category', 'name slug');
    
    return NextResponse.json({ success: true, data: populatedDoc }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}
