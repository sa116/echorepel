import { createCodOrder, markOrderAsPaid } from "lib/shopify/admin";
import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

const keySecret = process.env.RAZORPAY_KEY_SECRET!;

export async function POST(req: NextRequest) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      meta,
      existingOrderId,
    } = await req.json();

    // Verify HMAC-SHA256 signature
    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expected = crypto
      .createHmac("sha256", keySecret)
      .update(body)
      .digest("hex");

    if (expected !== razorpay_signature) {
      console.error("[verify] Signature mismatch");
      return NextResponse.json({ success: false, error: "Invalid signature" }, { status: 400 });
    }

    let orderName = "";

    if (existingOrderId) {
      try {
        await markOrderAsPaid(decodeURIComponent(existingOrderId));
      } catch (e) {
        console.error("[verify] markOrderAsPaid failed:", e);
      }
    } else if (meta?.type === "prepaid" && meta.vid) {
      const phone = meta.ph?.startsWith("+") ? meta.ph : `+91${meta.ph}`;
      try {
        const result = await createCodOrder({
          variantId: meta.vid,
          quantity: parseInt(meta.qty || "1", 10),
          firstName: meta.fn || "",
          lastName: meta.ln || "",
          phone,
          ...(meta.em && { email: meta.em }),
          address: meta.addr || "",
          city: meta.city || "",
          province: meta.st || "",
          zip: meta.zip || "",
        });
        orderName = result.orderName;
        await markOrderAsPaid(result.orderId);
      } catch (e) {
        console.error("[verify] createCodOrder/markOrderAsPaid failed:", e);
      }
    }

    return NextResponse.json({ success: true, orderName, paymentId: razorpay_payment_id });
  } catch (err) {
    console.error("[/api/razorpay/verify]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
