import { Box, Link } from '@chakra-ui/react'

const Footer = () => (
  <Box align="center" opacity={0.5} fontSize="sm" mt={10}>
    &copy; {new Date().getFullYear()} Luna Dai. All Rights Reserved.
    <br />
    This website is built based on{' '}
    <Link href="https://www.craftz.dog/" target="_blank">
      Takuya Matsuyama&apos;s website
    </Link>
    .
  </Box>
)

export default Footer
