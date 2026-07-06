-- ============================================================
-- Cadence — schéma Supabase
-- À exécuter une fois dans : Dashboard Supabase → SQL Editor → New query
-- Réexécutable sans risque (idempotent).
-- ============================================================

-- Chaque ligne appartient à un utilisateur (auth.users). RLS garantit
-- que personne ne voit ni ne modifie les données d'un autre.

-- ---------- SETTINGS (une ligne par utilisateur) ----------
create table if not exists public.settings (
  user_id uuid primary key references auth.users on delete cascade,
  unite_glycemie text not null default 'mmol/L' check (unite_glycemie in ('mmol/L', 'mg/dL')),
  dexcom_connecte boolean not null default false,
  vue_par_defaut text not null default 'semaine' check (vue_par_defaut in ('semaine', 'mois')),
  updated_at timestamptz not null default now()
);

-- ---------- HABITUDES ----------
create table if not exists public.habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  name text not null,
  sort int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.habit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  habit_id uuid not null references public.habits on delete cascade,
  day date not null,
  done boolean not null default true,
  unique (habit_id, day)
);
create index if not exists habit_logs_user_day_idx on public.habit_logs (user_id, day);

-- ---------- NOTES (brain dump) ----------
create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  text text not null,
  created_at timestamptz not null default now()
);

-- ---------- EVENTS (agenda + séances de sport) ----------
-- tag ∈ nage / velo / course / pro / habit
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  day date not null,
  time text not null default '',
  title text not null,
  subtitle text not null default '',
  tag text not null default 'pro' check (tag in ('nage', 'velo', 'course', 'pro', 'habit')),
  done boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists events_user_day_idx on public.events (user_id, day);

-- ---------- PROJETS (Protiviti) ----------
-- status ∈ cours / bloque / fini
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  title text not null,
  client text not null default '',
  description text not null default '',
  deadline text not null default '',
  pct int not null default 0 check (pct between 0 and 100),
  status text not null default 'cours' check (status in ('cours', 'bloque', 'fini')),
  sort int not null default 0,
  created_at timestamptz not null default now()
);

-- ---------- FINANCES ----------
create table if not exists public.budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  month text not null,          -- ex. '2026-07'
  total numeric not null default 0,
  unique (user_id, month)
);

create table if not exists public.finance_categories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  label text not null,
  spent numeric not null default 0,
  cap numeric not null default 0,
  color text not null default '#826752',
  sort int not null default 0,
  created_at timestamptz not null default now()
);

-- ============================================================
-- Row Level Security
-- ============================================================
do $$
declare t text;
begin
  foreach t in array array[
    'settings','habits','habit_logs','notes','events','projects','budgets','finance_categories'
  ]
  loop
    execute format('alter table public.%I enable row level security;', t);
    execute format('drop policy if exists "own rows select" on public.%I;', t);
    execute format('drop policy if exists "own rows insert" on public.%I;', t);
    execute format('drop policy if exists "own rows update" on public.%I;', t);
    execute format('drop policy if exists "own rows delete" on public.%I;', t);
    execute format('create policy "own rows select" on public.%I for select using (auth.uid() = user_id);', t);
    execute format('create policy "own rows insert" on public.%I for insert with check (auth.uid() = user_id);', t);
    execute format('create policy "own rows update" on public.%I for update using (auth.uid() = user_id) with check (auth.uid() = user_id);', t);
    execute format('create policy "own rows delete" on public.%I for delete using (auth.uid() = user_id);', t);
  end loop;
end $$;

-- ============================================================
-- Seed : données de départ réalistes pour l'utilisateur courant.
-- Appelée depuis l'app via supabase.rpc('seed_demo_data').
-- Ne fait rien si l'utilisateur a déjà des habitudes.
-- ============================================================
create or replace function public.seed_demo_data()
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  h_med uuid; h_etir uuid; h_couch uuid; h_lect uuid; h_journ uuid;
  d date;
begin
  if uid is null then
    raise exception 'Not authenticated';
  end if;
  if exists (select 1 from public.habits where user_id = uid) then
    return; -- déjà initialisé
  end if;

  insert into public.settings (user_id) values (uid)
    on conflict (user_id) do nothing;

  -- Habitudes
  insert into public.habits (user_id, name, sort) values
    (uid, 'Méditation 10 min', 0) returning id into h_med;
  insert into public.habits (user_id, name, sort) values
    (uid, 'Étirements du soir', 1) returning id into h_etir;
  insert into public.habits (user_id, name, sort) values
    (uid, 'Coucher avant 23h', 2) returning id into h_couch;
  insert into public.habits (user_id, name, sort) values
    (uid, 'Lecture 20 min', 3) returning id into h_lect;
  insert into public.habits (user_id, name, sort) values
    (uid, 'Journal du soir', 4) returning id into h_journ;

  -- Historique d'habitudes sur ~20 derniers jours (pour streaks + heatmap)
  for d in select generate_series(current_date - 20, current_date - 1, interval '1 day')::date loop
    insert into public.habit_logs (user_id, habit_id, day, done) values (uid, h_med, d, true);
    if extract(dow from d) <> 0 then
      insert into public.habit_logs (user_id, habit_id, day, done) values (uid, h_etir, d, true);
    end if;
    if (d - current_date) % 3 <> 0 then
      insert into public.habit_logs (user_id, habit_id, day, done) values (uid, h_couch, d, true);
    end if;
    if extract(dow from d) in (1,3,5) then
      insert into public.habit_logs (user_id, habit_id, day, done) values (uid, h_lect, d, true);
    end if;
  end loop;
  -- Aujourd'hui : méditation + étirements déjà faits
  insert into public.habit_logs (user_id, habit_id, day, done) values
    (uid, h_med, current_date, true),
    (uid, h_etir, current_date, true)
  on conflict (habit_id, day) do nothing;

  -- Notes
  insert into public.notes (user_id, text, created_at) values
    (uid, 'Réserver le créneau piscine de jeudi avant mercredi midi', now() - interval '2 hours'),
    (uid, 'Idée cadeau pour Camille : un cours de céramique à deux', now() - interval '1 day'),
    (uid, 'Vérifier la pression des pneus avant la sortie longue de samedi', now() - interval '1 day 6 hours'),
    (uid, 'Demander à Karim son retour client sur la carto Valmy', now() - interval '2 days');

  -- Events (semaine en cours, base sur aujourd'hui)
  insert into public.events (user_id, day, time, title, subtitle, tag, done) values
    (uid, current_date,      '06:45', 'Nage technique · 2,4 km', 'Piscine Georges-Vallerey · 1h00', 'nage', true),
    (uid, current_date,      '10:00', 'Cadrage mission Nexterra', 'Visio avec l''équipe audit · 1h00', 'pro', false),
    (uid, current_date,      '19:30', 'Routine du soir', 'Étirements, journal, coucher tôt', 'habit', false),
    (uid, current_date + 1,  '12:15', 'Course : seuil 3×8 min', 'Bois de Vincennes · 45 min', 'course', false),
    (uid, current_date + 1,  '18:00', 'Livrable : cartographie des risques Valmy', 'Relecture finale puis envoi client', 'pro', false),
    (uid, current_date + 2,  '18:00', 'Vélo : endurance Z2', 'Home trainer · 1h30', 'velo', false),
    (uid, current_date + 3,  '06:45', 'Nage : 10×200 m allure', 'Piscine Georges-Vallerey · 1h00', 'nage', false),
    (uid, current_date + 3,  '14:00', 'COPIL Cap Horn Retail', 'Sur site, La Défense · 1h30', 'pro', false),
    (uid, current_date + 4,  '07:00', 'Course : côtes 8×45 s', 'Parc de Saint-Cloud · 1h00', 'course', false),
    (uid, current_date + 5,  '09:00', 'Vélo : sortie longue vallonnée', 'Vallée de Chevreuse · 3h00', 'velo', false),
    (uid, current_date + 6,  '09:30', 'Brick : vélo 1h30 + course 30 min', 'Enchaînement spécifique course', 'course', false);

  -- Projets
  insert into public.projects (user_id, title, client, description, deadline, pct, status, sort) values
    (uid, 'Cartographie des risques', 'Maison Valmy', 'Ateliers terminés, synthèse en relecture. Envoi client demain soir.', 'Échéance : dans 1 jour', 90, 'cours', 0),
    (uid, 'Audit contrôle interne', 'Nexterra', 'Phase de tests en cours sur le cycle achats. Restitution intermédiaire à venir.', 'Échéance : dans 11 jours', 55, 'cours', 1),
    (uid, 'Refonte process achats', 'Cap Horn Retail', 'En attente de la validation du sponsor sur le périmètre. Relance faite au COPIL.', 'Échéance : dans 18 jours', 35, 'bloque', 2),
    (uid, 'Diagnostic CSRD', 'Alba Énergie', 'Rapport final livré et présenté. Clôture administrative faite.', 'Livré', 100, 'fini', 3);

  -- Budget + catégories
  insert into public.budgets (user_id, month, total)
    values (uid, to_char(current_date, 'YYYY-MM'), 3200)
    on conflict (user_id, month) do nothing;
  insert into public.finance_categories (user_id, label, spent, cap, color, sort) values
    (uid, 'Logement', 950, 950, '#826752', 0),
    (uid, 'Courses', 210, 450, '#B08A3E', 1),
    (uid, 'Restos et cafés', 145, 250, '#BA5F41', 2),
    (uid, 'Sport et triathlon', 85, 150, '#4E948B', 3),
    (uid, 'Transport', 60, 120, '#71875F', 4),
    (uid, 'Loisirs', 30, 180, '#C57F76', 5);
end $$;

grant execute on function public.seed_demo_data() to authenticated;
