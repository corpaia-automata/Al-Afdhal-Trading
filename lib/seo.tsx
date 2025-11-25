export function seo({
  title,
  description,
  url,
  type = "website",
  image,
  ogTitle,
  ogDescription
}) {
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: ogTitle || title,
      description: ogDescription || description,
      url,
      type,
      images: image ? [{ url: image }] : [],
    },
    twitter: {
      title: ogTitle || title,
      description: ogDescription || description,
      images: image ? [image] : [],
    }
  };
}
