import type { APIRoute } from 'astro';
import { buildOraclePool } from '../lib/oracle';

/**
 * The Receive button's pool, fetched when the button is first reached for.
 * It used to be inlined in the homepage, where it was nine tenths of the page
 * and every visitor paid for it whether or not they pressed the button.
 */
export const GET: APIRoute = () =>
  new Response(JSON.stringify(buildOraclePool()), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
