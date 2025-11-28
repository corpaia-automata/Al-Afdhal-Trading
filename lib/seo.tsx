export function generateSEO({
  title,
  description,
  url,
  type = "website",
  image = "",
  siteName = "Al Afdhal",
  twitterHandle = "@alafdhal",
  locale = "en_US",
}) {
  return {
    title,
    description,

    robots: {
      index: true,
      follow: true,
    },

    alternates: {
      canonical: url,
    },

    openGraph: {
      title,
      description,
      url,
      type,
      locale,
      siteName,
      images: image
        ? [
            {
              url: image,
              width: 1200,
              height: 630,
              alt: title,
            },
          ]
        : [],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : [],
      site: twitterHandle,
    },
  };
}

export function seo({
  title,
  description,
  url,
  type = "website",
  image = "",
  ogTitle,
  ogDescription,
  siteName = "Al Afdhal",
  twitterHandle = "@alafdhal",
  locale = "en_US",
}) {
  // Use ogTitle and ogDescription if provided, otherwise fall back to title and description
  const openGraphTitle = ogTitle || title;
  const openGraphDescription = ogDescription || description;

  return {
    title,
    description,

    robots: {
      index: true,
      follow: true,
    },

    alternates: {
      canonical: url,
    },

    openGraph: {
      title: openGraphTitle,
      description: openGraphDescription,
      url,
      type,
      locale,
      siteName,
      images: image
        ? [
            {
              url: image,
              width: 1200,
              height: 630,
              alt: openGraphTitle,
            },
          ]
        : [],
    },

    twitter: {
      card: "summary_large_image",
      title: openGraphTitle,
      description: openGraphDescription,
      images: image ? [image] : [],
      site: twitterHandle,
    },
  };
}