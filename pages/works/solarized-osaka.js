import { Container, Badge, Link, List, ListItem } from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import { Title, WorkImage, Meta } from '../../components/work'
import P from '../../components/paragraph'
import Layout from '../../components/layouts/article'

const Work = () => (
  <Layout title="Solarized Osaka">
    <Container>
      <Title>
        Solarized Osaka <Badge>2023-</Badge>
      </Title>
      <P>
        A Solarized-inspired dark theme for Neovim written in Lua, with over 1k
        stars on GitHub. It adds more colors to the original 16-color palette so
        that signs, alerts, tooltips and other UI of modern Neovim plugins look
        right, and slightly brightens the base colors for today&apos;s vivid
        displays. It also comes with light and vivid variants.
      </P>
      <List ml={4} my={4}>
        <ListItem>
          <Meta>Source</Meta>
          <Link href="https://github.com/craftzdog/solarized-osaka.nvim">
            github.com/craftzdog/solarized-osaka.nvim{' '}
            <ExternalLinkIcon mx="2px" />
          </Link>
        </ListItem>
        <ListItem>
          <Meta>Platform</Meta>
          <span>Neovim</span>
        </ListItem>
        <ListItem>
          <Meta>Stack</Meta>
          <span>Lua</span>
        </ListItem>
      </List>

      <WorkImage
        src="/images/works/solarized-osaka_01.png"
        alt="Solarized Osaka"
      />
      <WorkImage
        src="/images/works/solarized-osaka_02.png"
        alt="Solarized Osaka color palette"
      />
    </Container>
  </Layout>
)

export default Work
export { getServerSideProps } from '../../components/chakra'
