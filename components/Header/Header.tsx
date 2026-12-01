import css from "./Header.module.css";
import Image from "next/image";
import Link from "next/link";

const Header = () => {
  return (
    <header className={css.header}>
      <Link href="/">
        <Image src="/logo-page.svg" alt="Logo" width={136} height={16} />
      </Link>

      <nav aria-label="Main Navigation">
        <ul className={css.navigation}>
          <li className={css.navItem}>
            <Link href="/">Home</Link>
          </li>
          <li className={css.navItem}>
            <Link href="/catalog">Catalog</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
