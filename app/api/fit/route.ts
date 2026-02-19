import { NextRequest, NextResponse } from 'next/server';
import { predictFit } from '@/lib/openai';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { measurements, productId } = body;

    // Fetch product from DB
    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: { brand: true }
    });

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const result = await predictFit(measurements, {
      brand: product.brand.name,
      category: product.category,
      name: product.name,
      sizeOptions: product.sizeOptions.sizes || []
    });

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Fit prediction error:', error);
    return NextResponse.json(
      { error: 'Failed to predict fit', details: error.message },
      { status: 500 }
    );
  }
}