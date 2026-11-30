import Link from 'next/link'
import Image from 'next/image'
import { Box, Text, useColorModeValue } from '@chakra-ui/react'
import styled from '@emotion/styled'

const LogoBox = styled.span`
  font-weight: bold;
  font-size: 18px;
  display: inline-flex;
  align-items: center;
  height: 30px;
  line-height: 20px;
  padding: 10px;

  .logo-mark {
    transition: 200ms ease;
  }

  &:hover .logo-mark {
    transform: rotate(20deg);
  }
`

// Both variants are rendered and CSS shows the one for the current colour
// mode, so the right mark is in the server HTML with no hydration swap.
// The box keeps the old 20px icon's height so the navbar baseline does not
// move; the 28px mark overflows it evenly and stays centred.
const LogoMark = ({ src, ...props }) => (
  <Box className="logo-mark" h="20px" lineHeight={0} flexShrink={0} {...props}>
    <Image
      src={src}
      alt=""
      width={28}
      height={28}
      style={{ marginTop: '-4px' }}
      unoptimized
      priority
    />
  </Box>
)

const Logo = () => {
  return (
    <Link href="/" scroll={false}>
      <LogoBox>
        <LogoMark
          src="/brand/logo/helmet-logo.svg"
          display="block"
          _dark={{ display: 'none' }}
        />
        <LogoMark
          src="/brand/logo/helmet-logo-dark.svg"
          display="none"
          _dark={{ display: 'block' }}
        />
        <Text
          color={useColorModeValue('gray.800', 'whiteAlpha.900')}
          fontFamily='M PLUS Rounded 1c", sans-serif'
          fontWeight="bold"
          ml={3}
        >
          Chris Chien
        </Text>
      </LogoBox>
    </Link>
  )
}

export default Logo
