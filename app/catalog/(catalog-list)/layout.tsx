import css from "./LayoutCampers.module.css";
import { Suspense } from "react";

type Props = {
  children: React.ReactNode;
  sidebar: React.ReactNode;
};

const CampersLayout = ({ children, sidebar }: Props) => {
  return (
    <section className={css.container}>
      <aside className={css.sidebar}>
        <Suspense fallback={<div>Loading filters...</div>}>{sidebar}</Suspense>
      </aside>
      <div className={css.campersWrapper}>{children}</div>
    </section>
  );
};

export default CampersLayout;
