import { z } from 'astro/zod'
import { albums } from './photography'

export const base = import.meta.env.BASE_URL
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
const images = import.meta.glob('../content/projects/*/images/**/*.{png,jpg,jpeg,webp,avif,gif,svg,bmp,tif,tiff}', {
  eager: true, import: 'default', query: '?url',
})

function imageUrl(dir, path) {
  if (!path || /^https?:\/\//.test(path)) return path
  const relative = path.replace(/^\.\//, '')
  if (relative.startsWith('images/')) {
    const url = images[dir + relative]
    if (!url) throw new Error('找不到作品图片，请检查路径和文件名：' + dir + relative)
    return url
  }
  // 兼容原有的 public 目录路径。
  return base + path.replace(/^\//, '')
}
const link = z.union([z.literal(''), z.url({ protocol: /^https?$/ })]).optional()
const project = z.object({
  slug, name: z.string(), subtitle: z.string(), description: z.string().default(''),
  platforms: z.array(z.string()).min(1), category: z.string(), tags: z.array(z.string()).default([]),
  version: z.string().nullish(), status: z.string().default('开发中'),
  featured: z.boolean().default(false), visible: z.boolean().default(true),
  order: z.number().default(100),
  icon: z.string().default(''), cover: z.string().default(''), screenshots: z.array(z.string()).default([]),
  symbol: z.string().optional(), color: z.string().default('violet'),
  concept: z.string().default(''),
  links: z.object({ download: link, website: link, github: link, appStore: link }).default({}),
})
const article = z.object({
  title: z.string(), date: z.coerce.date(), visible: z.boolean().default(true),
  description: z.string().default(''), project: slug.optional(),
})

const files = import.meta.glob('../content/projects/*/*.{md,mdx}', { eager: true })
const posts = import.meta.glob(['../content/articles/*.{md,mdx}', '../content/articles/*/index.{md,mdx}'], { eager: true })

function parse(schema, file, module) {
  const result = schema.safeParse(module.frontmatter)
  if (!result.success) throw new Error(file + '\n' + result.error.message)
  return result.data
}

function companion(dir, name) {
  const doc = files[dir + name + '.mdx'] || files[dir + name + '.md']
  // 模板中的填写提示不应触发空白栏目或更新记录。
  const body = doc?.rawContent().replace(/<!--[\s\S]*?-->/g, '').trim()
  return body ? doc : null
}

function releases(doc, name, url) {
  if (!doc) return []
  return doc.getHeadings().flatMap(heading => {
    const match = /^(.+?)\s*·\s*(\d{4}-\d{2}-\d{2})$/.exec(heading.text.trim())
    if (heading.depth !== 3 || !match) return []
    const date = new Date(match[2])
    if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== match[2]) return []
    return [{ title: name + ' ' + match[1], date, url: url + '#' + heading.slug, type: '版本更新' }]
  })
}

function collectProjects(visible) {
  return Object.entries(files)
    .filter(([file]) => /\/index\.mdx?$/.test(file))
    .flatMap(([file, doc]) => {
      const data = parse(project, file, doc)
      const dir = file.slice(0, file.lastIndexOf('/') + 1)
      if (dir.split('/').at(-2) !== data.slug) throw new Error(file + ' 的 slug 必须与目录名一致')
      if (data.visible !== visible) return []
      const url = base + 'projects/' + data.slug + '/'
      const changelog = companion(dir, 'changelog')
      return {
        ...data, Content: doc.Content,
        icon: imageUrl(dir, data.icon),
        cover: imageUrl(dir, data.cover),
        screenshots: data.screenshots.map(path => imageUrl(dir, path)),
        Guide: companion(dir, 'guide')?.Content, Changelog: changelog?.Content,
        releases: releases(changelog, data.name, url),
        url,
      }
    })
    .sort((a,b) => a.order - b.order || a.slug.localeCompare(b.slug))
}

export const projects = collectProjects(true)
export function getDrafts() {
  return import.meta.env.DEV ? collectProjects(false) : []
}

export const articles = Object.entries(posts)
  .map(([file, doc]) => {
    // 单文件文章用文件名，目录文章用目录名，迁移后网址保持一致。
    const id = slug.parse(file.slice('../content/articles/'.length).replace(/(\/index)?\.mdx?$/, ''))
    return { ...parse(article, file, doc), id, Content: doc.Content, url: base + 'articles/' + id + '/' }
  })
  .filter(post => post.visible)
  .sort((a,b) => b.date - a.date)

export const recent = [
  ...albums.map(({ title, date, url }) => ({ title, date: new Date(date), url, type: '摄影系列' })),
  ...articles.map(({title, date, url}) => ({ title, date, url, type: '文章' })),
  ...projects.flatMap(p => p.releases),
].sort((a,b) => b.date - a.date).slice(0, 3)
