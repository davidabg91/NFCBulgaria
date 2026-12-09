// =====================================================================
// Наръчници за гости — действия на админа, които искат service ключ
// (създаване на акаунт на домакин, смяна на паролата му).
//
// POST, Authorization: Bearer <access_token на админ>
//   create        {slug, title, email?, password?, template?}
//                 → нов наръчник (копие на шаблона, по подразбиране demo).
//                   Ако има имейл и няма такъв акаунт, създава го. Паролата
//                   се генерира, ако не е подадена, и се връща само веднъж.
//   set_password  {email, password}
//
// Deploy:
//   npx supabase functions deploy guide-admin --project-ref upjwsqfrblxzhyuxeumj
// =====================================================================

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0';

const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SITE_URL = Deno.env.get('SITE_URL') ?? 'https://nfcbulgaria.com';
const ALLOWED_ORIGINS = [SITE_URL, 'https://www.nfcbulgaria.com', 'http://localhost:5599', 'http://127.0.0.1:5599'];

const service = createClient(SUPABASE_URL, Deno.env.get('SERVICE_KEY')!, {
  auth: { persistSession: false, autoRefreshToken: false },
});

function corsFor(req: Request) {
  const origin = req.headers.get('origin') ?? '';
  return {
    'Access-Control-Allow-Origin': ALLOWED_ORIGINS.includes(origin) ? origin : SITE_URL,
    'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Vary': 'Origin',
  };
}

function makePassword() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  return Array.from(bytes, (b) => chars[b % chars.length]).join('');
}

Deno.serve(async (req) => {
  const cors = corsFor(req);
  const reply = (status: number, body: unknown) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return reply(405, { error: 'Методът не е позволен' });

  // Проверка за админ със собствения токен на потребителя
  const auth = req.headers.get('Authorization') ?? '';
  const asUser = createClient(SUPABASE_URL, Deno.env.get('SUPABASE_ANON_KEY')!, {
    global: { headers: { Authorization: auth } },
    auth: { persistSession: false },
  });
  const { data: isAdmin, error: adminErr } = await asUser.rpc('is_app_admin');
  if (adminErr || isAdmin !== true) return reply(403, { error: 'Нямате достъп' });

  let body: Record<string, string> = {};
  try { body = await req.json(); } catch { return reply(400, { error: 'Невалидна заявка' }); }

  const email = (body.email ?? '').trim().toLowerCase();
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return reply(400, { error: 'Невалиден имейл' });

  if (body.action === 'create') {
    const slug = (body.slug ?? '').trim().toLowerCase();
    if (!/^[a-z0-9][a-z0-9-]{1,58}[a-z0-9]$/.test(slug)) {
      return reply(400, { error: 'Адресът може да съдържа само малки латински букви, цифри и тире (3–60 знака)' });
    }

    let ownerId: string | null = null;
    let createdPassword: string | null = null;
    if (email) {
      const { data: existing } = await service.rpc('guide_user_id_by_email', { p_email: email });
      if (existing) {
        ownerId = existing as string;
      } else {
        const password = (body.password ?? '').trim() || makePassword();
        if (password.length < 8) return reply(400, { error: 'Паролата трябва да е поне 8 знака' });
        const { data: created, error: createErr } = await service.auth.admin.createUser({
          email, password, email_confirm: true,
        });
        if (createErr || !created?.user) return reply(400, { error: 'Акаунтът не е създаден: ' + (createErr?.message ?? '') });
        ownerId = created.user.id;
        createdPassword = password;
      }
    }

    const { data: guideId, error: guideErr } = await service.rpc('admin_create_guide', {
      p_slug: slug,
      p_title: body.title ?? '',
      p_owner_id: ownerId,
      p_template_slug: body.template || 'demo',
    });
    if (guideErr) return reply(400, { error: guideErr.message });

    return reply(200, { id: guideId, slug, owner_id: ownerId, account_created: !!createdPassword, password: createdPassword });
  }

  if (body.action === 'set_password') {
    const password = (body.password ?? '').trim();
    if (!email) return reply(400, { error: 'Липсва имейл' });
    if (password.length < 8) return reply(400, { error: 'Паролата трябва да е поне 8 знака' });
    const { data: userId } = await service.rpc('guide_user_id_by_email', { p_email: email });
    if (!userId) return reply(404, { error: 'Няма акаунт с този имейл' });
    const { error } = await service.auth.admin.updateUserById(userId as string, { password });
    if (error) return reply(400, { error: error.message });
    return reply(200, { ok: true });
  }

  return reply(400, { error: 'Непознато действие' });
});
