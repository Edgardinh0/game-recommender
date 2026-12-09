CREATE TABLE game_screenshots (
    id SERIAL PRIMARY KEY,
    game_id INTEGER REFERENCES games(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    position INTEGER DEFAULT 0
);

CREATE TABLE game_trailers (
    id SERIAL PRIMARY KEY,
    game_id INTEGER REFERENCES games(id) ON DELETE CASCADE,
    video_url TEXT NOT NULL,
    video_type VARCHAR(50) DEFAULT 'youtube'
);