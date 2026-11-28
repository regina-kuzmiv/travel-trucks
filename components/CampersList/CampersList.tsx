import Image from "next/image";
import Link from "next/link";
import type { CamperListItem } from "@/types/campers";
import css from "./CampersList.module.css";

interface CamperListProps {
  campers: CamperListItem[];
}

export default function CamperList({ campers }: CamperListProps) {
  return (
    <ul className={css.list}>
      {campers.map((camper) => (
        <li key={camper.id} className={css.listItem}>
          <Image
            src={camper.coverImage}
            alt={camper.name}
            width={292}
            height={320}
            className={css.image}
          />

          <div className={css.content}>
            <h2 className={css.title}>{camper.name}</h2>

            <p className={css.price}>€{camper.price.toFixed(2)}</p>

            <p className={css.location}>{camper.location}</p>

            <Link
              href={`/catalog/${camper.id}`}
              className={css.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Show more
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
