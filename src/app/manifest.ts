export default function manifest() {
  return {
    name: 'Deep Ghosh — The Developer Dimension',
    short_name: 'Deep Ghosh',
    description: 'Engineering the Future with AI, LLMs & Agentic Systems.',
    start_url: '/',
    display: 'standalone',
    background_color: '#08090D',
    theme_color: '#08090D',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  }
}
