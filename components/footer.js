import { Box, Link } from '@chakra-ui/react'

const Footer = () => {
  return (
    <Box align="center" opacity={0.4} fontSize="sm">
      <p>&copy; 2026 Chris Chien. Always a work in progress.</p>
      <p>
        Originally based on{' '}
        <Link href="https://www.craftz.dog/" target="_blank">
          Craftzdog&apos;s homepage
        </Link>
        .
      </p>
    </Box>
  )
}

export default Footer
