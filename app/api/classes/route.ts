import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const body = await req.json();

  const newClass = await prisma.class.create({
    data: body,
  });

  return Response.json(newClass);
}
