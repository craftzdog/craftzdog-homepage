import { fsRouter } from "waku";
import adapter from "waku/adapters/vercel";

const pages = Object.fromEntries(
  Object.entries(import.meta.glob("/src/pages/**/*.{tsx,ts}")).map(([path, page]) => [
    path.slice("/src/".length),
    page,
  ]),
);

export default adapter(fsRouter(pages), { static: true });
