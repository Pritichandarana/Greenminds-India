import type { NextRequest } from "next/server";
import type { Prisma } from "@prisma/client";
import { getCurrentAdmin } from "@/lib/auth";
import { csvResponse, toCsv } from "@/lib/csv";
import { db } from "@/lib/db";
import { SUBSCRIBER_STATUSES } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest): Promise<Response> {
  const admin = await getCurrentAdmin();
  if (!admin) return new Response("Unauthorized", { status: 401 });

  const params = request.nextUrl.searchParams;
  const q = params.get("q")?.trim() ?? "";
  const statusParam = params.get("status") ?? "";
  const status = SUBSCRIBER_STATUSES.includes(statusParam as never) ? statusParam : "";

  const where: Prisma.SubscriberWhereInput = {
    ...(q ? { email: { contains: q } } : {}),
    ...(status ? { status } : {}),
  };

  const subscribers = await db.subscriber.findMany({
    where,
    orderBy: { subscribedAt: "desc" },
    take: 10000,
  });

  const csv = toCsv(
    ["Email", "Status", "Source", "Subscribed At", "Unsubscribed At"],
    subscribers.map((s) => [
      s.email,
      s.status,
      s.source,
      s.subscribedAt.toISOString(),
      s.unsubscribedAt?.toISOString() ?? "",
    ])
  );
  return csvResponse(`subscribers-${new Date().toISOString().slice(0, 10)}.csv`, csv);
}
