// deno-fmt-ignore-file
// biome-ignore-all format: generated types do not need formatting
// prettier-ignore
import type { PathsForPages, GetConfigResponse, SearchCodecsForPages } from 'waku/router';

// prettier-ignore
import type { getConfig as File_404_getConfig } from './pages/404';
// prettier-ignore
import type { getConfig as File_About_getConfig } from './pages/about';
// prettier-ignore
import type { getConfig as File_Blogs_getConfig } from './pages/blogs';
// prettier-ignore
import type { getConfig as File_IllustrationsSlug_getConfig } from './pages/illustrations/[slug]';
// prettier-ignore
import type { getConfig as File_IllustrationsIndex_getConfig } from './pages/illustrations/index';
// prettier-ignore
import type { getConfig as File_Index_getConfig } from './pages/index';
// prettier-ignore
import type { getConfig as File_Videos_getConfig } from './pages/videos';
// prettier-ignore
import type { getConfig as File_WorksSlug_getConfig } from './pages/works/[slug]';
// prettier-ignore
import type { getConfig as File_WorksIndex_getConfig } from './pages/works/index';
// prettier-ignore
import type { getConfig as File_Layout_getConfig } from './pages/_layout';

// prettier-ignore
type Page =
| ({ path: '/404' } & GetConfigResponse<typeof File_404_getConfig>)
| ({ path: '/about' } & GetConfigResponse<typeof File_About_getConfig>)
| ({ path: '/blogs' } & GetConfigResponse<typeof File_Blogs_getConfig>)
| ({ path: '/illustrations/[slug]' } & GetConfigResponse<typeof File_IllustrationsSlug_getConfig>)
| ({ path: '/illustrations' } & GetConfigResponse<typeof File_IllustrationsIndex_getConfig>)
| ({ path: '/' } & GetConfigResponse<typeof File_Index_getConfig>)
| ({ path: '/videos' } & GetConfigResponse<typeof File_Videos_getConfig>)
| ({ path: '/works/[slug]' } & GetConfigResponse<typeof File_WorksSlug_getConfig>)
| ({ path: '/works' } & GetConfigResponse<typeof File_WorksIndex_getConfig>);

// prettier-ignore
type Layout =
| ({ path: '/' } & Awaited<ReturnType<typeof File_Layout_getConfig>>);

// prettier-ignore
declare module 'waku/router' {
  interface RouteConfig {
    paths: PathsForPages<Page>;
  }
  interface CreatePagesConfig {
    pages: Page;
    layouts: Layout;
  }
  interface SearchCodecsConfig extends SearchCodecsForPages<Page> {}
}
