import NextLink from 'next/link'
import {
  Link,
  Container,
  Heading,
  Box,
  Button,
  List,
  ListItem,
  Text,
  useColorModeValue
} from '@chakra-ui/react'
import { ChevronRightIcon } from '@chakra-ui/icons'
import Paragraph from '../components/paragraph'
import Layout from '../components/layouts/article'
import Section from '../components/section'
import { IoLogoGithub } from 'react-icons/io5'

const Home = () => (
  <Layout>
    <Container>
      <Box
        borderRadius="lg"
        mb={6}
        p={3}
        textAlign="center"
        bg={useColorModeValue('whiteAlpha.500', 'whiteAlpha.200')}
        css={{ backdropFilter: 'blur(10px)' }}
      >
        Hello! I&apos;m a builder exploring a different kind of building.
      </Box>

      <Box>
        <Heading as="h2" variant="page-title">
          Chris Chien
        </Heading>
        <p>Built Environment / Technology / AI</p>
        <Text mt={2} fontWeight="bold">
          Same builder. Different stack.
        </Text>
      </Box>

      <Section delay={0.1}>
        <Heading as="h3" variant="section-title">
          Work
        </Heading>
        <Paragraph>
          I&apos;m a built environment professional based in Singapore, working
          at the intersection of construction, technology and innovation. My day
          job involves managing R&amp;D programmes and exploring how emerging
          technologies can improve the way we build.
        </Paragraph>
        <Paragraph>
          Outside of work, I&apos;m learning to build in a different medium —
          software, data and AI. I&apos;m particularly interested in finding
          practical ways to automate everyday tasks and improve existing
          workflows.
        </Paragraph>
        <Paragraph>
          This website is my little corner of the internet to document my
          learning journey, share what I discover and showcase the things I
          build. Some are useful, some are experimental, and some are simply
          built out of curiosity.
        </Paragraph>
        <Box align="center" my={4}>
          <Button
            as={NextLink}
            href="/works"
            scroll={false}
            rightIcon={<ChevronRightIcon />}
            colorScheme="teal"
          >
            My builds
          </Button>
        </Box>
      </Section>

      <Section delay={0.2}>
        <Heading as="h3" variant="section-title">
          A little about me
        </Heading>
        <Paragraph>
          I used to think I knew what developers, architects and engineers did.
          Then I discovered software engineering.
        </Paragraph>
      </Section>

      <Section delay={0.3}>
        <Heading as="h3" variant="section-title">
          Interests
        </Heading>
        <Paragraph>
          Building things, artificial intelligence, robotics, reading, smart
          home automation, tinkering with technology and discovering how things
          work.
        </Paragraph>
      </Section>

      <Section delay={0.3}>
        <Heading as="h3" variant="section-title">
          On the web
        </Heading>
        <List>
          <ListItem>
            <Link href="https://github.com/kryss88" target="_blank">
              <Button
                variant="ghost"
                colorScheme="teal"
                leftIcon={<IoLogoGithub />}
              >
                @kryss88
              </Button>
            </Link>
          </ListItem>
        </List>
      </Section>
    </Container>
  </Layout>
)

export default Home
export { getServerSideProps } from '../components/chakra'
