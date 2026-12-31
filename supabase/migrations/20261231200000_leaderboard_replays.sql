-- leaderboard_scores.replay: optional compact recording of the run behind a score, so
-- other players can race it as a ghost. Null for games without replays and for scores
-- saved before this migration. Publicly readable, like the rest of the row.

alter table public.leaderboard_scores
  add column replay text
  constraint leaderboard_scores_replay_length check (char_length(replay) between 1 and 4096);

-- A replay is public, so stop it being submitted again under another name.
-- Hashed because a long replay could exceed the size limit of a btree entry.
create unique index leaderboard_scores_app_id_replay_idx
  on public.leaderboard_scores (app_id, md5(replay))
  where replay is not null;
