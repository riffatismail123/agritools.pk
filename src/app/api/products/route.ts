import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, price, image, stock, description } = body;

    const product = await prisma.product.create({
      data: {
        name,
        description: description || null, // Ensures compatibility with String?
        price: parseFloat(price),
        image,
        stock: parseInt(stock),
      },
    });

    return NextResponse.json(product);
  } catch (error: any) {
    console.error("Prisma Error:", error.message);
    return NextResponse.json(
      { error: "Check if you ran 'npx prisma db push'" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}