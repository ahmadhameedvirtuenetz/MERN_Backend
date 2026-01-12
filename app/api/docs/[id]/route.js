import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Doc from '@/models/Doc';

// GET single doc
export async function GET(request, { params }) {
  try {
    await dbConnect();
    const doc = await Doc.findById(params.id).populate('category', 'name slug');
    
    if (!doc) {
      return NextResponse.json(
        { success: false, error: 'Doc not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true, data: doc });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// PUT update doc
export async function PUT(request, { params }) {
  try {
    await dbConnect();
    const body = await request.json();
    
    const doc = await Doc.findByIdAndUpdate(
      params.id,
      body,
      { new: true, runValidators: true }
    ).populate('category', 'name slug');
    
    if (!doc) {
      return NextResponse.json(
        { success: false, error: 'Doc not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true, data: doc });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}

// DELETE doc
export async function DELETE(request, { params }) {
  try {
    await dbConnect();
    const doc = await Doc.findByIdAndDelete(params.id);
    
    if (!doc) {
      return NextResponse.json(
        { success: false, error: 'Doc not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true, data: {} });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
