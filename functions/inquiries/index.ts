/**
 * Neon Function: Inquiry Processor
 * Processes and validates incoming project inquiries and status checks
 */
const inquiriesHandler = {
  async fetch(request: Request): Promise<Response> {
    if (request.method === "GET") {
      return new Response(
        JSON.stringify({
          status: "healthy",
          service: "Neon Function - Inquiry Processor",
          timestamp: new Date().toISOString(),
        }),
        {
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    if (request.method === "POST") {
      try {
        const body = await request.json();
        return new Response(
          JSON.stringify({
            received: true,
            inquiry: body,
            processedAt: new Date().toISOString(),
          }),
          {
            headers: { "Content-Type": "application/json" },
          }
        );
      } catch {
        return new Response(
          JSON.stringify({ error: "Invalid JSON body" }),
          {
            status: 400,
            headers: { "Content-Type": "application/json" },
          }
        );
      }
    }

    return new Response("Method not allowed", { status: 405 });
  },
};

export default inquiriesHandler;
