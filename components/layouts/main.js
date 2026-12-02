import Head from 'next/head'
import dynamic from 'next/dynamic'
import NavBar from '../navbar'
import { Box, Container } from '@chakra-ui/react'
import Footer from '../footer'
import VoxelLoader from '../voxel-agent-loader'

const LazyVoxelAgent = dynamic(() => import('../voxel-agent'), {
  ssr: false,
  loading: () => <VoxelLoader />
})

const base = process.env.BASE_PATH || ''

const Main = ({ children, router }) => (
  <Box as="main" pb={8}>
    <Head>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="description" content="Luna Dai — software engineer building AI agents and automation that run in production." />
      <meta name="author" content="Luna Dai" />
      <link rel="icon" href={`${base}/favicon.svg`} type="image/svg+xml" />
      <meta property="og:site_name" content="Luna Dai" />
      <meta name="og:title" content="Luna Dai" />
      <meta property="og:type" content="website" />
      <title>Luna Dai - Homepage</title>
    </Head>

    <NavBar path={router.asPath} />

    <Container maxW="container.md" pt={14}>
      <LazyVoxelAgent />
      {children}
      <Footer />
    </Container>
  </Box>
)

export default Main
