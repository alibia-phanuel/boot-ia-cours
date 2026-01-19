// src/lib/embeddings.ts
import { embed, embedMany } from "ai";
import { google } from "@ai-sdk/google";

// Génère un embedding pour un texte
export async function generateEmbedding(text: string): Promise<number[]> {
  const input = text.replaceAll("\n", " ").trim();

  const { embedding } = await embed({
    model: google.embedding("gemini-embedding-001"), // ← syntaxe correcte !
    value: input,
    providerOptions: {
      google: {
        outputDimensionality: 768, // ou 1536, ou 3072
      },
    },
  });
  return embedding;
}

// Pour plusieurs textes (batch)
export async function generateEmbeddings(texts: string[]): Promise<number[][]> {
  const inputs = texts.map((text) => text.replaceAll("\n", " ").trim());
  const { embeddings } = await embedMany({
    model: google.embedding("gemini-embedding-001"), // ← syntaxe correcte !
    values: inputs,
    providerOptions: {
      google: {
        outputDimensionality: 768,
      },
    },
  });
  return embeddings;
}
