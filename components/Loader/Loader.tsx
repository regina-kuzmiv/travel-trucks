import css from "./Loader.module.css";

export default function Loader() {
  return (
    <div className={css.loaderOverlay}>
      <div className={css.loaderContent}>
        <div className={css.spinner} />
        <h2 className={css.loaderTitle}>Loading tracks...</h2>
        <p className={css.loaderText}>
          Please wait while we fetch the best travel trucks for you
        </p>
      </div>
    </div>
  );
}
