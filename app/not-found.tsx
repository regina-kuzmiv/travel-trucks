import Image from "next/image";
import css from "./not-found.module.css";

export default function NoCampersFound() {
  return (
    <section className={css.container}>
      <Image
        src="/no-found.png"
        alt="No campers found"
        width={488}
        height={463}
        className={css.image}
      />

      <div className={css.content}>
        <h2 className={css.title}>404 | Page Not Found</h2>

        <p className={css.description}>
          Sorry, the page you are looking for doesn`t exist or may have been
          moved. Please check the URL or return to the homepage.
        </p>
      </div>
    </section>
  );
}
