import Stripe from "stripe";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

import { stripe } from "@/lib/stripe";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = (await headers()).get("stripe-signature") as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error: any) {
    return new NextResponse(`[Webhook Error: ${error.message}]`, {
      status: 400,
    });
  }

  if (
    event.type === "checkout.session.completed" ||
    event.type === "checkout.session.async_payment_succeeded"
  ) {
    const session = event.data.object;
    const userId = session.metadata?.userId;
    const courseId = session.metadata?.courseId;

    // Delayed payment methods emit async_payment_succeeded once funds clear.
    if (session.payment_status !== "paid") {
      return new NextResponse(null, { status: 200 });
    }

    if (!userId || !courseId) {
      return new NextResponse("Webhook Error: Missing Metadata", {
        status: 400,
      });
    }

    // Stripe can retry a webhook, so recording a purchase must be idempotent.
    await db.purchase.upsert({
      where: {
        userId_courseId: {
          courseId,
          userId,
        },
      },
      create: {
        courseId,
        userId,
      },
      update: {},
    });
  }

  return new NextResponse(null, { status: 200 });
}
