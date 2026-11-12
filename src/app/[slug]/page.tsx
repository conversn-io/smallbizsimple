// Root-level article route. 39 of the 55 CMS canonicals live at /<slug>
// (the rest at /articles/<slug>), so both paths must render. Static routes
// (/quiz, /schedule, /articles, …) take precedence over this dynamic segment.
// Segment config must be declared literally (Next can't read re-exports).
export const revalidate = 600
export const dynamicParams = true

export { default, generateMetadata, generateStaticParams } from '../articles/[slug]/page'
