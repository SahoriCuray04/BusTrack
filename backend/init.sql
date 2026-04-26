CREATE TABLE IF NOT EXISTS buses (
  id             SERIAL PRIMARY KEY,
  codigo         VARCHAR(20) UNIQUE NOT NULL,
  placa          VARCHAR(10) UNIQUE NOT NULL,
  capacidad      INT NOT NULL CHECK (capacidad > 0),
  modelo         VARCHAR(50),
  estado         VARCHAR(20) NOT NULL DEFAULT 'activo',
  fecha_registro TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reportes (
  id                 SERIAL PRIMARY KEY,
  bus_id             INT NOT NULL REFERENCES buses(id),
  latitud            DECIMAL(9,6) NOT NULL,
  longitud           DECIMAL(9,6) NOT NULL,
  cantidad_pasajeros INT NOT NULL CHECK (cantidad_pasajeros >= 0),
  timestamp          TIMESTAMP DEFAULT NOW()
);
