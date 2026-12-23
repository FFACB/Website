-- Adresse lisible des actualités (/actualites/mon-titre). Les actualités sans adresse la reçoivent
-- au démarrage du site, à partir de leur titre (completerSlugs).
ALTER TABLE "Actualite" ADD COLUMN "slug" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Actualite_slug_key" ON "Actualite"("slug");

-- Adresse courte convenue pour cette actualité déjà en ligne.
UPDATE "Actualite" SET "slug" = 'artisans-du-batiment' WHERE "id" = '8df53d4e-3c0a-4552-bf10-f0693abe859e';
