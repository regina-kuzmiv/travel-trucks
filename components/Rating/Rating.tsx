import css from "./Rating.module.css";
import { FaStar, FaRegStarHalfStroke, FaRegStar } from "react-icons/fa6";

type RatingProps = {
  value: number;
};

const Rating = ({ value }: RatingProps) => {
  const stars = Array.from({ length: 5 }, (_, index) => {
    const starNumber = index + 1;

    if (value >= starNumber) {
      return <FaStar key={starNumber} className={css.filledStar} />;
    }

    // if (value >= starNumber - 0.5) {
    //   return <FaRegStarHalfStroke key={starNumber} className={css.halfStar} />;
    // }

    return <FaStar key={starNumber} className={css.emptyStar} />;
  });

  return (
    <div
      className={css.rating}
      role="img"
      aria-label={`Rating: ${value} out of 5`}
    >
      {stars}
    </div>
  );
};

export default Rating;
