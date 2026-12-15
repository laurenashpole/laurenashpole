import paypal from '@paypal/checkout-server-sdk';

import { getOrderTemplate, getTransporter } from './mailers';
import { fetchFonts } from './sanity';

export async function getOrder(orderId, sendFiles) {
  try {
    const clientId = process.env.PAYPAL_CLIENT_ID;
    const clientSecret = process.env.PAYPAL_CLIENT_SECRET;
    const env = new paypal.core[
      process.env.NODE_ENV === 'production'
        ? 'LiveEnvironment'
        : 'SandboxEnvironment'
    ](clientId, clientSecret);
    const client = new paypal.core.PayPalHttpClient(env);
    const request = new paypal.orders.OrdersGetRequest(orderId);
    const response = (await client.execute(request)).result;
    const purchase = response.purchase_units[0] || {};
    const fonts = await ((purchase.items || []).length
      ? fetchFonts(purchase.items.map((item) => item.sku))
      : Promise.resolve());

    const order = {
      ...purchase,
      orderId: orderId,
      fonts: fonts,
      payer: response.payer,
    };

    if (sendFiles && fonts.length) {
      await fulfillOrder(order);
    }

    return order;
  } catch (err) {
    return { error: err };
  }
}

async function fulfillOrder(order) {
  const transporter = getTransporter();
  const attachments = getAttachments(order.fonts);

  try {
    await transporter.sendMail({
      to: order.payer.email_address,
      from: `"CONTACT FORM" <${process.env.EMAIL}>`,
      subject: 'Thank you for your order!',
      html: getOrderTemplate(order),
      attachments: attachments,
    });

    transporter.close();
  } catch (err) {
    throw new Error(err, { cause: err });
  }
}

function getAttachments(fonts) {
  return fonts.map((font) => {
    const filename = font.downloads.commercial.file.url.split('/').pop();
    const path = `${font.downloads.commercial.file.url}?dl=`;

    return {
      filename,
      path,
    };
  });
}
