import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const style = searchParams.get('style');

  const where: any = {};
  if (category) where.category = category;
  if (style) where.style = style;

  try {
    const products = await prisma.product.findMany({
      where,
      include: { brand: true },
      orderBy: { createdAt: 'desc' },
      take: 50
    });

    return NextResponse.json(products);
  } catch (error: any) {
    console.error('Products fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}