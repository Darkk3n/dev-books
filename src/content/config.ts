import { z } from 'astro/zod';
import { defineCollection } from "astro:content";

const books = defineCollection({
   schema: z.object({
      title: z.string(),
      author: z.string(),
      img: z.url(),
      readTime: z.number(),
      description: z.string(),
      buy: z.object({
         spain: z.string(),
         usa: z.string()
      })
   })
})

export const collections = { books }