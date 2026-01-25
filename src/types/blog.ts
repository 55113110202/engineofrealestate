export type BlogCard = {
  title: string
  slug: string
  excerpt?: string
  cover?: string
  publishedAt?: string
}

export type BlogPost = {
  title: string
  excerpt?: string
  cover?: string
  keyTakeaways?: string[]
  content?: PortableTextBlock[]
  conclusion?: string
  faqblog?: FaqItem[]
  services?: RelatedItem[]
  verticals?: RelatedItem[]
  publishedAt?: string
}

export type PortableTextSpan = {
  _key: string
  _type: "span"
  text: string
  marks?: string[]
}

export type PortableTextBlock = {
  _key: string
  _type: "block"
  children?: PortableTextSpan[]
  style?: string
}

export type FaqItem = {
  question: string
  answer: string
}

export type RelatedItem = {
  title: string
  slug?: string
}

