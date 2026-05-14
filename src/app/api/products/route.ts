import { NextResponse } from 'next/server';
import { products } from '@/lib/products';

export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json({
    count: products.length,
    products,
  });
}
