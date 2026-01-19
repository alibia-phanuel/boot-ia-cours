// Charge les variables d’environnement depuis un fichier .env
// Utilisé ici pour récupérer l’URL de la base PostgreSQL
import { config } from "dotenv";

// Fonction officielle de configuration Drizzle Kit (CLI migrations)
import { defineConfig } from "drizzle-kit";

// Charge explicitement le fichier .env.local
// Indispensable en local pour que Drizzle Kit accède à NEON_DATABASE_URL
config({ path: ".env.local" });

export default defineConfig({
  // Chemin vers le fichier qui contient toutes les définitions de tables Drizzle
  // Drizzle Kit s’en sert pour générer et comparer les migrations
  schema: "./lib/db-schema.ts",

  // Dossier de sortie des fichiers de migration SQL générés
  // À versionner dans Git
  out: "./migrations",

  // Type de base de données ciblée
  // Neon = PostgreSQL serverless → dialect PostgreSQL obligatoire
  dialect: "postgresql",

  // Informations de connexion à la base
  dbCredentials: {
    // URL PostgreSQL fournie par Neon
    // Le "!" indique à TypeScript que la variable est forcément définie
    url: process.env.NEON_DATABASE_URL!,
  },
});
