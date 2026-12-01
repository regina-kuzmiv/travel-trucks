import css from "./page.module.css";
import Image from "next/image";
import Link from "next/link";

const HomePage = () => {
  return (
    <section className={css.hero}>
      <div className={css.container}>
        <Image
          className={css.img}
          src="/img-background.jpg"
          width={1788}
          height={864}
          alt="Travel truck"
          priority
        ></Image>
        <div className={css.text}>
          <h1 className={css.title}>Campers of your dreams</h1>
          <p className={css.description}>
            You can find everything you want in our catalog
          </p>
          <Link className={css.link} href="/catalog">
            View Now
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomePage;
