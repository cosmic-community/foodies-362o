# Foodies

![App Preview](https://imgix.cosmicjs.com/9dda14c0-061d-11f2-a070-e1d277a28d4d-autopilot-photo-1504674900247-0877df9cc836-1798833467369.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A food blog and travel-eating magazine powered by [Cosmic](https://www.cosmicjs.com) and Next.js.

## Features
- Featured story and latest posts on the home page
- Article pages with featured image, rich content, tags, author and category
- Category and author pages
- Responsive, image-led editorial design
- Server-side data fetching with draft preview support

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6b380519da5f18f4ceead550&clone_repository=6b3805d2da5f18f4ceead5bb)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a blog with posts (including featured images, content, and tags), authors, and categories.
>
> User instructions: A food travel blog with posts, authors, and categories"

### Code Generation Prompt

> "Build a Next.js application for a creative portfolio called "Foodies". The content is managed in Cosmic CMS with the following object types: authors, categories, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A food blog and travel-eating magazine called Foodies. Home page with a featured story and latest posts; individual post pages with featured image, rich-text content, tags, author and category; category pages (e.g. Street Eats, Regional Kitchens); author pages with photo, bio and home base. Warm, appetizing, image-led editorial design that is fully responsive."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies
- Next.js 16, React 19, TypeScript
- Tailwind CSS with the Typography plugin
- [Cosmic SDK](https://www.cosmicjs.com/docs) and `marked`

## Getting Started

### Prerequisites
- [Bun](https://bun.sh)
- A Cosmic bucket with `posts`, `categories` and `authors` object types

### Installation
Set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY` and `COSMIC_WRITE_KEY` in your environment, then run:

```bash
# Terminal
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// examples/fetch-posts.ts
import { createBucketClient } from '@cosmicjs/sdk'

const client = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
})

export const fetchPosts = () =>
  client.objects.find({ type: 'posts' }).props(['title', 'slug', 'metadata']).depth(1)
```

## Cosmic CMS Integration

| Type | Metafields |
|---|---|
| `posts` | featured_image, excerpt, content, tags, author, category |
| `categories` | description, cover_image |
| `authors` | photo, bio, home_base |

The newest post is shown as the featured story. See the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options
- **Vercel:** import the repository and add the three environment variables.
- **Netlify:** connect the repository, use `bun run build` and add the same variables.
<!-- README_END -->