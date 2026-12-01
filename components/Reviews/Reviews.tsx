"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchCamperReviews } from "@/lib/api/clientApi";
import type { Review } from "@/types/campers";
import Rating from "@/components/Rating/Rating";

import css from "./Reviews.module.css";

type ReviewsSectionProps = {
  camperId: string;
};

const ReviewsSection = ({ camperId }: ReviewsSectionProps) => {
  const {
    data: reviews,
    isLoading,
    error,
  } = useQuery<Review[]>({
    queryKey: ["camperReviews", camperId],
    queryFn: () => fetchCamperReviews(camperId),
  });

  if (isLoading) return <p>Loading reviews...</p>;

  if (error) return <p>Could not load reviews.</p>;

  if (!reviews || reviews.length === 0) {
    return <p>No reviews yet.</p>;
  }

  return (
    <section className={css.reviewsSection}>
      <ul className={css.reviewsList}>
        {reviews.map((review) => (
          <li key={review.id} className={css.reviewItem}>
            <div className={css.reviewHeader}>
              <div className={css.avatar}>
                {review.reviewer_name.trim().charAt(0).toUpperCase()}
              </div>

              <div className={css.reviewerInfo}>
                <h3 className={css.reviewerName}>{review.reviewer_name}</h3>

                <Rating value={review.reviewer_rating} />
              </div>
            </div>

            <p className={css.comment}>{review.comment}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ReviewsSection;
