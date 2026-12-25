import type { NextConfig } from 'next'

const config: NextConfig = {
  async redirects() {
    return [
      { source: '/index.html',          destination: '/',               permanent: true },
      { source: '/Home.html',           destination: '/',               permanent: true },
      { source: '/About.html',          destination: '/about',          permanent: true },
      { source: '/Program.html',        destination: '/programs',       permanent: true },
      { source: '/Sermon.html',         destination: '/sermons',        permanent: true },
      { source: '/Giving.html',         destination: '/give',           permanent: true },
      { source: '/Contact.html',        destination: '/contact',        permanent: true },
      { source: '/Youth-Ministry.html', destination: '/youth-ministry', permanent: true },
      // Old design copies under /project: send visitors to the real pages
      { source: '/project/Home.html',            destination: '/',               permanent: true },
      { source: '/project/About.html',           destination: '/about',          permanent: true },
      { source: '/project/Program.html',         destination: '/programs',       permanent: true },
      { source: '/project/Sermon.html',          destination: '/sermons',        permanent: true },
      { source: '/project/Giving.html',          destination: '/give',           permanent: true },
      { source: '/project/Contact.html',         destination: '/contact',        permanent: true },
      { source: '/project/Youth-Ministry.html',  destination: '/youth-ministry', permanent: true },
    ]
  },
}

export default config
