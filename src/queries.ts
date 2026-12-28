/** Pass this calendar date as $date; never slice a UTC ISO timestamp for Manila. */
export function manilaDate(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Manila',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now)
  const part = (type: string) => parts.find((item) => item.type === type)!.value
  return `${part('year')}-${part('month')}-${part('day')}`
}

// Resolve shared metadata without dropping existing inline uploads or Portable Text keys.
const imageProjection = `{...image, alt, caption}`
const richTextProjection = `[]{..., _type == "reference" => {"image": @->${imageProjection}}}`
const devotionProjection = `{
  _id, "language": $language,
  "title": devotionalTitle[$language], "slug": slug[$language], devotionalDate,
  "summary": summary[$language]${richTextProjection},
  "coverImage": coverImageReference->${imageProjection},
  category->{_id, name, slug, description,
    "coverImage": coalesce(coverImageReference->${imageProjection}, coverImage)
  },
  mainScripture, "content": content[$language]${richTextProjection},
  "reflectionQuestions": reflectionQuestions[$language],
  "prayerGuide": prayerGuide[$language]${richTextProjection}, companionScriptures
}`

// Every query needs $language ('en' or 'tl') and omits devotionals not written in it.
// Use perspective: 'published' on a production-dataset client for public consumers.
const inLanguage = `_type == "devotion" && defined(slug[$language].current)`

export const DEVOTIONS_BY_DATE_QUERY = `*[
  ${inLanguage} && devotionalDate == $date
] | order(devotionalTitle[$language] asc, _id asc) ${devotionProjection}`

export const DEVOTIONS_BY_CATEGORY_QUERY = `*[
  ${inLanguage} && category->slug.current == $categorySlug && devotionalDate <= $date
] | order(devotionalDate desc, _id asc) ${devotionProjection}`

export const DEVOTION_BY_SLUG_QUERY = `*[
  ${inLanguage} && slug[$language].current == $slug
][0] ${devotionProjection}`
