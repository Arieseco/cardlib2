CREATE TABLE IF NOT EXISTS cards (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  card_type VARCHAR(30) NOT NULL,
  character VARCHAR(30) NOT NULL,
  rarity VARCHAR(30) NOT NULL,
  cost INTEGER,
  is_upgraded BOOLEAN NOT NULL DEFAULT FALSE,
  image_url TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS relics (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  character VARCHAR(30) NOT NULL,
  rarity VARCHAR(30) NOT NULL,
  image_url TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cards_name ON cards(name);
CREATE INDEX IF NOT EXISTS idx_cards_card_type ON cards(card_type);
CREATE INDEX IF NOT EXISTS idx_cards_character ON cards(character);
CREATE INDEX IF NOT EXISTS idx_cards_rarity ON cards(rarity);
CREATE INDEX IF NOT EXISTS idx_cards_is_upgraded ON cards(is_upgraded);

CREATE INDEX IF NOT EXISTS idx_relics_name ON relics(name);
CREATE INDEX IF NOT EXISTS idx_relics_character ON relics(character);
CREATE INDEX IF NOT EXISTS idx_relics_rarity ON relics(rarity);
