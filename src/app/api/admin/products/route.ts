import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, price, image, stock } = await req.json();

    const product = await prisma.product.create({
      data: {
        name,
        price: Number(price),
        image,
        stock: Number(stock),
      },
    });

    return NextResponse.json(product);

  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();

    const product = await prisma.product.delete({
      where: { id },
    });

    return NextResponse.json(product);

  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 }
    );
  }
}