import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const faq = z.array(z.object({ q: z.string(), a: z.string() })).default([]);

/** Propiedades: datos de los anuncios de idealista (28/09/2026). Añadir un piso = añadir un .md */
const propiedades = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/propiedades' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      seoTitle: z.string(),
      description: z.string(),
      summary: z.string(),
      type: z.enum(['Piso', 'Estudio', 'Casa', 'Local', 'Garaje']),
      operation: z.enum(['venta', 'alquiler']).default('venta'),
      status: z.enum(['disponible', 'reservado', 'vendido']).default('disponible'),
      locality: z.string(),
      neighborhood: z.string(),
      price: z.number(),
      previousPrice: z.number().optional(),
      m2: z.number(),
      m2Useful: z.number().optional(),
      rooms: z.number(),
      baths: z.number(),
      floor: z.string(),
      elevator: z.boolean(),
      year: z.number().optional(),
      heating: z.string().optional(),
      orientation: z.string().optional(),
      communityFee: z.number().optional(),
      energy: z.object({
        consumption: z.enum(['A', 'B', 'C', 'D', 'E', 'F', 'G']).optional(),
        consumptionValue: z.number().optional(),
        emissions: z.enum(['A', 'B', 'C', 'D', 'E', 'F', 'G']).optional(),
        emissionsValue: z.number().optional(),
      }),
      features: z.array(z.string()).default([]),
      transport: z.array(z.string()).default([]),
      reference: z.string(),
      idealista: z.string().url(),
      cover: image(),
      gallery: z.array(z.object({ src: image(), alt: z.string(), room: z.string() })),
      hasPlan: z.boolean().default(false),
      order: z.number().default(10),
    }),
});

/** Guías: una por intención de búsqueda; fuentes oficiales obligatorias en las de normativa */
const guias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guias' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      seoTitle: z.string(),
      description: z.string(),
      excerpt: z.string(),
      published: z.coerce.date(),
      updated: z.coerce.date(),
      readingMinutes: z.number(),
      order: z.number().default(10),
      cover: image(),
      coverAlt: z.string(),
      legalNote: z.boolean().default(false),
      faq,
      related: z.array(z.string()).default([]),
      sources: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    }),
});

export const collections = { propiedades, guias };
