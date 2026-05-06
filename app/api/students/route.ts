import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const body = await req.json();

  const student = await prisma.student.create({
    data: body,
  });

  return Response.json(student);
}
