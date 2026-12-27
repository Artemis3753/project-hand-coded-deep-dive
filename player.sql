DROP TABLE IF EXISTS player;

CREATE TABLE player (
    player_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    gold INTEGER NOT NULL DEFAULT 0 CHECK (gold >= 0),
    material INTEGER NOT NULL DEFAULT 0 CHECK (material >= 0),
    upgrade_level INTEGER NOT NULL DEFAULT 0 CHECK (upgrade_level >= 0)
);

INSERT INTO player (gold, material) VALUES (100, 5);