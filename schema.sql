create table if not exists leads (
  place_id text primary key,
  label text not null default '',
  status text not null default 'new',
  note text not null default '',
  follow_up text not null default '',
  created timestamptz not null default now()
);
alter table leads enable row level security;
grant select, insert, update, delete on leads to service_role;
