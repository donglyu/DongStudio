import { z } from 'astro/zod'

export const remoteUrl = z.url({ protocol: /^https?$/ })
export const photoSchema = z.object({
  src: z.string().trim(),
  thumb: z.string().trim().default(''),
  title: z.string().trim().min(1),
  date: z.iso.date(),
  caption: z.string().default(''),
  featured: z.number().int().positive().nullish(),
})
export const albumSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  title: z.string().trim().min(1),
  date: z.iso.date(),
  note: z.string().default(''),
  cover: z.string().default(''),
})

export function photoUrl(path, gallery, base) {
  if (/^[a-z][a-z0-9+.-]*:/i.test(path)) return remoteUrl.parse(path)
  if (path.startsWith('/')) return base + path.replace(/^\/+/, '')
  if (!gallery.baseUrl) throw new Error('请填写照片完整链接或在 content/photos.json 设置 baseUrl：' + path)
  const root = remoteUrl.parse(gallery.baseUrl)
  return remoteUrl.parse(new URL(path, root.replace(/\/+$/, '') + '/').href)
}
