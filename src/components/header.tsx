import { Link } from "waku";
import { FootprintIcon } from "./footprint-icon";

/** The site name, top left, linking home. */
export const Header = () => {
  return (
    <header className="fixed top-0 left-0 p-6">
      <Link
        to="/"
        className="group inline-flex items-center gap-3 text-lg font-bold text-stone-50 drop-shadow"
      >
        <FootprintIcon className="transition-transform duration-200 group-hover:rotate-20" />
        Takuya Matsuyama
      </Link>
    </header>
  );
};
