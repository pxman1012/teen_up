import { prisma } from "@/lib/prisma";

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } },
) {
  const reg = await prisma.classRegistration.findUnique({
    where: { id: Number(params.id) },
    include: { class: true, student: true },
  });

  if (!reg) return Response.json({ error: "Not found" });

  const now = new Date();
  const classTime = new Date(); // fake demo

  const diffHours = (classTime.getTime() - now.getTime()) / (1000 * 60 * 60);

  if (diffHours > 24) {
    const sub = await prisma.subscription.findFirst({
      where: { student_id: reg.student_id },
    });

    if (sub) {
      await prisma.subscription.update({
        where: { id: sub.id },
        data: { used_sessions: { decrement: 1 } },
      });
    }
  }

  await prisma.classRegistration.delete({
    where: { id: reg.id },
  });

  return Response.json({ success: true });
}
