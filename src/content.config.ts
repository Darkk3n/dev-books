import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from "astro:content";

const books = defineCollection({
   loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/books" }),
   schema: z.object({
      title: z.string(),
      author: z.string(),
      img: z.string(),
      readtime: z.number(),
      description: z.string(),
      buy: z.object({
         spain: z.string(),
         usa: z.string()
      })
   })
})

export const collections = { books: books }