import { Container, Badge, Link, List, ListItem } from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import { Title, WorkImage, Meta } from '../../components/work'
import P from '../../components/paragraph'
import Layout from '../../components/layouts/article'

const Work = () => (
  <Layout title="react-native-quick-base64">
    <Container>
      <Title>
        react-native-quick-base64 <Badge>2021-</Badge>
      </Title>
      <P>
        A blazing fast, native Base64 implementation for React Native, written
        in C++ and exposed through JSI. It is about 30x faster than base64-js
        and works as a drop-in replacement with the same API. It has been
        downloaded over 16 million times in the past year, now about 800k times
        a week.
      </P>
      <List ml={4} my={4}>
        <ListItem>
          <Meta>Source</Meta>
          <Link href="https://github.com/craftzdog/react-native-quick-base64">
            github.com/craftzdog/react-native-quick-base64{' '}
            <ExternalLinkIcon mx="2px" />
          </Link>
        </ListItem>
        <ListItem>
          <Meta>Downloads</Meta>
          <Link href="https://npmx.dev/package-stats/react-native-quick-base64">
            16M+ in the past year <ExternalLinkIcon mx="2px" />
          </Link>
        </ListItem>
        <ListItem>
          <Meta>Platform</Meta>
          <span>iOS/Android</span>
        </ListItem>
        <ListItem>
          <Meta>Stack</Meta>
          <span>C++, JSI, React Native TurboModule</span>
        </ListItem>
      </List>

      <WorkImage
        src="/images/works/quickbase64_01.png"
        alt="react-native-quick-base64"
      />
    </Container>
  </Layout>
)

export default Work
export { getServerSideProps } from '../../components/chakra'
