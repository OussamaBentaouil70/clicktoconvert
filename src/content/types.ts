export type ServiceSection = {
  heading: string
  paras: string[]
  list: string[]
  image: string | null
}

export type ServicePage = {
  slug: string
  path: string
  title: string
  intro: string[]
  hero: string | null
  sections: ServiceSection[]
}

export type PostBlock = { type: string; text: string }

export type Post = {
  slug: string
  path: string
  title: string
  blocks: PostBlock[]
}
