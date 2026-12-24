export const dynamic = "force-static";

const body = `# Invoice

> Free invoice generator for freelancers and small businesses. Build a clean PDF invoice in the browser: add line items, pick a currency, download. No signup, nothing is uploaded, no watermark.

## Pages

- [Invoice generator](https://invoice.thevibecoder.co.in)
- [Privacy](https://invoice.thevibecoder.co.in/privacy)
`;

export const GET = () => new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
