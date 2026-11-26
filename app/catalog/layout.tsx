import css from "./LayoutCampers.module.css";

type Props = {
  children: React.ReactNode;
  sidebar: React.ReactNode;
};

const CampersLayout = ({ children, sidebar }: Props) => {
  return (
    <section className={css.container}>
      <aside className={css.sidebar}>{sidebar}</aside>
      <div className={css.campersWrapper}>{children}</div>
    </section>
  );
};

export default CampersLayout;
