import Image from "next/image";
import Link from "next/link";
import type { CamperListItem } from "@/types/campers";
import css from "./CampersList.module.css";

import {
  formLabels,
  transmissionLabels,
  engineLabels,
} from "@/lib/camperLabels";
import { FaStar } from "react-icons/fa6";
import { ImMap2 } from "react-icons/im";
// import { FaGasPump } from "react-icons/fa6";
import { PiGasPumpLight } from "react-icons/pi";
import { BsDiagram3 } from "react-icons/bs";
import { IoCarSportOutline } from "react-icons/io5";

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
              <div className={css.camperHeader}>
                <div className={css.titleWrapper}>
                  <h2 className={css.title}>{camper.name}</h2>
                  <span className={css.price}>€{camper.price}</span>
                </div>

                <div className={css.info}>
                  <div className={css.rating}>
                    <FaStar className={css.starIcon} />
                    <span>{camper.rating}</span>
                    <span>({camper.totalReviews} Reviews)</span>
                  </div>

                  <div className={css.location}>
                    <ImMap2 />
                    <span>{camper.location}</span>
                  </div>
                </div>
              </div>

              <p className={css.description}>{camper.description}</p>

              <div className={css.details}>
                <span className={css.detail}>
                  <PiGasPumpLight />
                  {engineLabels[camper.engine]}
                </span>
                <span className={css.detail}>
                  <BsDiagram3 />
                  {transmissionLabels[camper.transmission]}
                </span>
                <span className={css.detail}>
                  <IoCarSportOutline />
                  {formLabels[camper.form]}
                </span>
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
