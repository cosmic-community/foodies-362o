export interface CosmicImage {
  url?: string
  imgix_url?: string
}

export interface CosmicObject {
  id: string
  slug: string
  title: string
  type: string
  created_at?: string
  published_at?: string
  modified_at?: string
}

export interface Author extends CosmicObject {
  metadata?: {
    photo?: CosmicImage
    bio?: string
    home_base?: string
  }
}

export interface Category extends CosmicObject {
  metadata?: {
    description?: string
    cover_image?: CosmicImage
  }
}

export interface Post extends CosmicObject {
  metadata?: {
    featured_image?: CosmicImage
    excerpt?: string
    content?: string
    tags?: string | string[]
    author?: Author
    category?: Category
  }
}