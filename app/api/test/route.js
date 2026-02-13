export async function GET() {
  return new Response(JSON.stringify({ message: "Hello Shopify 🚀" }), {
    headers: { "Content-Type": "application/json" }
  });
}