import type { NextRequest } from "next/server";
import type { Prisma } from "@prisma/client";
import { getCurrentAdmin } from "@/lib/auth";
import { csvResponse, toCsv } from "@/lib/csv";
import { db } from "@/lib/db";
import { ENQUIRY_STATUSES } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest): Promise<Response> {
  const admin = await getCurrentAdmin();
  if (!admin) return new Response("Unauthorized", { status: 401 });

  const params = request.nextUrl.searchParams;
  const q = params.get("q")?.trim() ?? "";
  const statusParam = params.get("status") ?? "";
  const status = ENQUIRY_STATUSES.includes(statusParam as never) ? statusParam : "";
  const from = params.get("from") ?? "";
  const to = params.get("to") ?? "";

  const createdAt: Prisma.DateTimeFilter = {};
  if (from && !Number.isNaN(new Date(from).getTime())) createdAt.gte = new Date(from);
  if (to && !Number.isNaN(new Date(to).getTime())) {
    const end = new Date(to);
    end.setHours(23, 59, 59, 999);
    createdAt.lte = end;
  }

  const where: Prisma.EnquiryWhereInput = {
    ...(q
      ? {
          OR: [
            { name: { contains: q } },
            { email: { contains: q } },
            { company: { contains: q } },
            { subject: { contains: q } },
          ],
        }
      : {}),
    ...(status ? { status } : {}),
    ...(createdAt.gte || createdAt.lte ? { createdAt } : {}),
  };

  const enquiries = await db.enquiry.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 5000,
  });

  const csv = toCsv(
    ["Name", "Email", "Phone", "Company", "Subject", "Message", "Source Page", "Status", "Received"],
    enquiries.map((e) => [
      e.name,
      e.email,
      e.phone,
      e.company,
      e.subject,
      e.message,
      e.sourcePage,
      e.status,
      e.createdAt.toISOString(),
    ])
  );
  return csvResponse(`enquiries-${new Date().toISOString().slice(0, 10)}.csv`, csv);
}
