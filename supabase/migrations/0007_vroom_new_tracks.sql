-- Vroom: le piste sono state ridisegnate, i tempi di prima non sono confrontabili.
-- Il gioco scarta da solo i vecchi tempi (campo "tracks" del salvataggio); qui si toglie
-- dalla classifica chi non ha ancora riaperto il gioco. updated_at resta com'è.
-- Si può rieseguire senza danni.
update public.game_progress
   set score = null
 where game = 'vroom'
   and coalesce(data->>'tracks', '') <> '2';
