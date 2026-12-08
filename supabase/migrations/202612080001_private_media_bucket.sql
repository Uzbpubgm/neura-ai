insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('neura-media', 'neura-media', false, 20971520, array['image/png','image/jpeg','image/webp','audio/mpeg','audio/wav','audio/webm','audio/ogg','audio/mp4']::text[])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
