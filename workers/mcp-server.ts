/**
 * Optional zero-dependency Cloudflare Worker implementing a Streamable HTTP
 * Model Context Protocol (MCP) JSON-RPC 2.0 server for disha.dev.
 *
 * Deploy free on Cloudflare Workers (`npx wrangler deploy workers/mcp-server.ts`)
 * and route `mcp.disha.dev/mcp` (or `disha.dev/mcp` via Cloudflare proxy) to allow
 * Claude Desktop, Cursor, and any MCP client to connect directly to Disha's site.
 */

const SITE_ORIGIN = 'https://disha.dev';

const TOOLS = [
  {
    name: 'get_profile',
    description: 'Return Disha bio, career highlights, and links.',
    endpoint: '/api/profile.json',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'get_coaching',
    description:
      'Return 1:1 coaching offerings, mentoring distinction, metrics, calendars, testimonials, and group session slides.',
    endpoint: '/api/coaching.json',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'list_writing',
    description: 'Return essays from disha.dev (with full Markdown) and Substack posts.',
    endpoint: '/api/writing.json',
    inputSchema: {
      type: 'object',
      properties: {
        slug: {
          type: 'string',
          description: 'Optional essay slug to fetch a single essay.',
        },
      },
    },
  },
  {
    name: 'get_bookshelf',
    description: 'Return Goodreads Currently Reading shelf, summaries, and novel in progress.',
    endpoint: '/api/books.json',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'list_art',
    description: 'Return art mediums and original works catalog.',
    endpoint: '/api/art.json',
    inputSchema: {
      type: 'object',
      properties: {
        medium: {
          type: 'string',
          description: 'Optional medium slug (watercolor, block-print, acrylic, digital, tattoo, etc).',
        },
      },
    },
  },
] as const;

function jsonRpc(id: unknown, result: unknown) {
  return new Response(JSON.stringify({ jsonrpc: '2.0', id, result }), {
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
  });
}

function jsonRpcError(id: unknown, code: number, message: string) {
  return new Response(JSON.stringify({ jsonrpc: '2.0', id, error: { code, message } }), {
    status: 400,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
  });
}

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id',
        },
      });
    }

    if (request.method !== 'POST') {
      return Response.redirect(`${SITE_ORIGIN}/agent/`, 302);
    }

    const body = (await request.json().catch(() => null)) as {
      id?: unknown;
      method?: string;
      params?: Record<string, unknown>;
    } | null;

    if (!body || !body.method) {
      return jsonRpcError(null, -32600, 'Invalid JSON-RPC request');
    }

    const { id = null, method, params = {} } = body;

    if (method === 'initialize') {
      return jsonRpc(id, {
        protocolVersion: '2025-03-26',
        capabilities: { tools: {} },
        serverInfo: { name: 'disha-dev-mcp', version: '1.0.0' },
      });
    }

    if (method === 'tools/list') {
      return jsonRpc(id, {
        tools: TOOLS.map(({ name, description, inputSchema }) => ({
          name,
          description,
          inputSchema,
        })),
      });
    }

    if (method === 'tools/call') {
      const name = String(params.name || '');
      const args = (params.arguments || {}) as Record<string, string>;
      const tool = TOOLS.find((t) => t.name === name);
      if (!tool) return jsonRpcError(id, -32602, `Unknown tool: ${name}`);

      const upstream = await fetch(`${SITE_ORIGIN}${tool.endpoint}`);
      let data: any = await upstream.json();

      if (name === 'list_writing' && args.slug) {
        data = data.essays?.find((e: any) => e.slug === args.slug) || { error: 'Not found' };
      }
      if (name === 'list_art' && args.medium) {
        data = data.mediums?.find((m: any) => m.slug === args.medium) || { error: 'Not found' };
      }

      return jsonRpc(id, {
        content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
      });
    }

    return jsonRpcError(id, -32601, `Method not found: ${method}`);
  },
};
