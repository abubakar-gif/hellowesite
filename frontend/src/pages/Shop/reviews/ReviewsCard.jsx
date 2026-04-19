import React, { useState } from "react";
import commentorIcon from "../../../assets/avatar.png";
import { formatDate } from "../../../utils/formatDate";
import RattingStars from "../../../components/RattingStars";
import PostReviews from "./PostReviews";

function ReviewsCard({ productReviews }) {
  const reviews = productReviews || [];
  const [isOpenReviewModal, setIsOpenReviewModal] = useState(false);

  const handleOpenReviewModal = () => {
    setIsOpenReviewModal(true);
  };

  const handleCloseReviewModal = () => {
    setIsOpenReviewModal(false);
  };

  return (
    <div className="my-6 bg-white p-8">
      <div>
        {reviews.length > 0 ? (
          <div>
            <h3 className="text-lg font-medium">All comments...</h3>
            <div>
              {reviews.map((review, i) => (
                <div key={i} className="mt-4">
                  <div className="flex gap-4 items-center">
                    <img src={commentorIcon} alt="" className="size-14" />
                    <div className="space-y-1">
                      <p className="text-lg font-medium underline capitalize underline-offset-4 text-blue-400 ">
                        {review?.userId?.username}
                      </p>
                      <p className="text-[12px] italic">
                        {formatDate(review?.updatedAt)}
                      </p>
                      <RattingStars rating={review?.rating} />
                    </div>
                  </div>
                  <div className="text-gray-600 mt-5 border p-8">
                    <p className="md:w-4/5">{review?.Comment}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p>No reviews yet!</p>
        )}
      </div>

      <div className="mt-12">
        <button
          onClick={handleOpenReviewModal}
          className="px-6 py-3 bg-primary text-white rounded-md"
        >
          Add a Review
        </button>
      </div>
      <PostReviews
        isOpenReviewModal={isOpenReviewModal}
        handleCloseReviewModal={handleCloseReviewModal}
      />
    </div>
  );
}

export default ReviewsCard;
