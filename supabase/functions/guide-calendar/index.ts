// =====================================================================
// Заетост за наръчниците за гости (guide.html → секция „Проверете заетостта“).
//
// GET ?g=<slug>  →  { ranges: [["2026-12-22","2027-01-01"], ...], checked }
//
// Браузърът не може да чете календара на Airbnb (CORS), затова го чете тази
// функция. Линкът към календара съдържа таен токен и стои само в базата;
// навън излизат само датите — без имена, кодове на резервации и телефони.
//
// Deploy (публична, без вход):
//   npx supabase functions deploy guide-calendar --no-verify-jwt --project-ref upjwsqfrblxzhyuxeumj
// =====================================================================

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
};

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SERVICE_KEY')!, {
  auth: { persistSession: false },
});

// Кеш в паметта на инстанцията: Airbnb не обича чести заявки.
const CACHE_MS = 15 * 60 * 1000;
const cache = new Map<string, { at: number; body: string }>();

function iso(d: string) {
  return `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`;
}

function parseRanges(ics: string) {
  const today = new Date().toISOString().slice(0, 10);
  const ranges: [string, string][] = [];
  for (const event of ics.split('BEGIN:VEVENT').slice(1)) {
    const start = event.match(/DTSTART(?:;VALUE=DATE)?:(\d{8})/);
    const end = event.match(/DTEND(?:;VALUE=DATE)?:(\d{8})/);
    if (start && end && iso(end[1]) > today) ranges.push([iso(start[1]), iso(end[1])]);
  }
  return ranges.sort((a, b) => a[0].localeCompare(b[0]));
}

function json(status: number, body: unknown, maxAge = 0) {
  return new Response(typeof body === 'string' ? body : JSON.stringify(body), {
    status,
    headers: {
      ...cors,
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': maxAge ? `public, max-age=${maxAge}` : 'no-store',
    },
  });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'GET') return json(405, { error: 'method' });

  const slug = (new URL(req.url).searchParams.get('g') ?? '').trim().toLowerCase();
  if (!/^[a-z0-9-]{3,60}$/.test(slug)) return json(400, { error: 'slug' });

  const hit = cache.get(slug);
  if (hit && Date.now() - hit.at < CACHE_MS) return json(200, hit.body, 900);

  const { data: url, error } = await db.rpc('guide_ical_url', { p_slug: slug });
  if (error) return json(500, { error: 'db' });
  if (!url) return json(404, { error: 'no_calendar' });

  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (NFC Bulgaria guide calendar)' } });
    const text = await res.text();
    if (!res.ok || !text.includes('BEGIN:VCALENDAR')) throw new Error('feed ' + res.status);
    const body = JSON.stringify({ ranges: parseRanges(text), checked: new Date().toISOString() });
    cache.set(slug, { at: Date.now(), body });
    return json(200, body, 900);
  } catch (_e) {
    // По-добре стара заетост, отколкото празен календар, който изглежда изцяло свободен.
    if (hit) return json(200, hit.body, 300);
    return json(502, { error: 'feed' });
  }
});
