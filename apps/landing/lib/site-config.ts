const DEFAULT_SITE_NAME = 'Mai'
const DEFAULT_SITE_DESCRIPTION =
  'Mai is an open-source, local-first personal AI agent.'

function parseSiteOrigin(value: string | undefined): URL | undefined {
  if (!value) return undefined

  let url: URL
  try {
    url = new URL(value)
  } catch (error) {
    throw new Error('SITE_URL must be a valid HTTP(S) origin.', { cause: error })
  }

  if (
    (url.protocol !== 'https:' && url.protocol !== 'http:') ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error('SITE_URL must be a valid HTTP(S) origin without a path.')
  }

  return url
}

export const siteConfig = {
  name: DEFAULT_SITE_NAME,
  description: DEFAULT_SITE_DESCRIPTION,
  repositoryUrl: 'https://github.com/HoshimiAI/mai',
  docsUrl: 'https://github.com/HoshimiAI/mai#readme',
  directionUrl: 'https://github.com/HoshimiAI/mai/blob/main/PROJECT.md',
  announcement: {
    enabled: false,
    message: 'Building an open-source, local-first personal AI agent.',
    actionLabel: 'Explore the project',
    href: 'https://github.com/HoshimiAI/mai',
  },
  origin: parseSiteOrigin(process.env.SITE_URL),
} as const
