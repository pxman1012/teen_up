import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const body = await req.json();

  const parent = await prisma.parent.create({
    data: body,
  });

  return Response.json(parent);
}
