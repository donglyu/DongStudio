import { photoSchema, albumSchema, photoUrl } from './gallery.mjs'
import gallery from '../content/photos.json'

const base = import.meta.env.BASE_URL
function resolvePhoto(path) {
  return photoUrl(path, gallery, base)
}

function readPhotos(entries, group) {
  return entries.filter(item => item.src?.trim()).map((item, index) => {
    const photo = photoSchema.parse(item, { error: issue => group + ' 第 ' + (index + 1) + ' 张照片：' + issue.path?.join('.') })
    const src = resolvePhoto(photo.src)
    return { ...photo, src, thumb: photo.thumb ? resolvePhoto(photo.thumb) : src }
  })
}

const slugs = new Set()
export const albums = gallery.albums.flatMap(entry => {
  const items = readPhotos(entry.photos, entry.slug)
  if (!items.length) return []
  const album = albumSchema.parse(entry)
  if (slugs.has(album.slug)) throw new Error('摄影系列目录名重复：' + album.slug)
  slugs.add(album.slug)
  const url = base + 'photos/' + album.slug + '/'
  const cover = album.cover ? items.find(item => item.src === resolvePhoto(album.cover)) : items[0]
  if (!cover) throw new Error(album.slug + ' 的封面必须对应系列中的一张照片')
  return [{ ...album, url, cover, photos: items.map(item => ({ ...item, album: album.title, albumUrl: url })) }]
}).sort((a,b) => b.date.localeCompare(a.date))

export const photos = [
  ...readPhotos(gallery.photos, '独立照片'),
  ...albums.flatMap(album => album.photos),
].sort((a,b) => b.date.localeCompare(a.date))

export const picks = photos.filter(photo => photo.featured)
  .sort((a,b) => a.featured - b.featured).slice(0,5)
