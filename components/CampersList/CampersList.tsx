import Image from "next/image";
import Link from "next/link";
import type { CamperListItem } from "@/types/campers";
import css from "./CampersList.module.css";

import {
  formLabels,
  transmissionLabels,
  engineLabels,
} from "@/lib/ camperLabels";

interface CamperListProps {
  campers: CamperListItem[];
}

export default function CamperList({ campers }: CamperListProps) {
  console.log(campers);
  return (
    <div className={css.container}>
      <ul className={css.list}>
        {campers.map((camper) => (
          <li key={camper.id} className={css.listItem}>
            <div className={css.imgCamper}>
              <Image
                src={camper.coverImage}
                alt={camper.name}
                width={219}
                height={240}
                className={css.image}
              />
            </div>

            <div className={css.content}>
              <div className={css.titleWrapper}>
                <h2 className={css.title}>{camper.name}</h2>
                <p className={css.price}>€{camper.price}</p>
              </div>

              <p className={css.location}>{camper.location}</p>

              <p className={css.description}>{camper.description}</p>

              <div className={css.details}>
                <span className={css.detail}>
                  {engineLabels[camper.engine]}
                </span>
                <span className={css.detail}>
                  {transmissionLabels[camper.transmission]}
                </span>
                <span className={css.detail}>{formLabels[camper.form]}</span>
              </div>

              <Link
                href={`/catalog/${camper.id}`}
                className={css.showMore}
                target="_blank"
                rel="noopener noreferrer"
              >
                Show more
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
