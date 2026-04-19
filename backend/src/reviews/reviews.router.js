const { Router } = require("express");
const Reviews = require("./reviews.model");
const Products = require("../products/product.model");
const router = Router();

router.post("/post-review", async (req, res) => {
  try {
    const { Comment, rating, userId, productId } = req.body;

    if (!Comment || !rating || !userId || !productId) {
      return res.status(400).send({ message: "All fields are required" });
    }
    const exstingReview = await Reviews.findOne({ productId, userId });

    if (exstingReview) {
      //update review
      exstingReview.Comment = Comment;
      exstingReview.rating = rating;
      await exstingReview.save();
    } else {
      const newReview = new Reviews({
        Comment,
        rating,
        userId,
        productId,
      });
      await newReview.save();
    }

    // calculate the average rtaing
    const reviews = await Reviews.find({ productId });
    if (reviews.length > 0) {
      const totalRating = reviews.reduce(
        (acc, review) => acc + review.rating,
        0
      );
      const averageRating = totalRating / reviews.length;
      const product = await Products.findById(productId);
      if (product) {
        product.rating = averageRating;
        await product.save({ validateBeforeSave: false });
      } else {
        return res.status(404).send({ message: "Prouct not found" });
      }
    }

    res.status(200).send({
      message: "Review processed successfully",
      reviews: reviews,
    });
  } catch (error) {
    console.error("Error posting review", error);
    res.status(500).send({ message: "Failed to post review" });
  }
});

//total reviews count
router.get("/total-reviews", async (req, res) => {
  try {
    const totalReviews = await Reviews.countDocuments({});
    res.status(200).send({ totalReviews });
  } catch (error) {
    console.error("Error grtting total review", error);
    res.status(500).send({ message: "Failed to grt review count" });
  }
});

router.get("/:userId", async (req, res) => {
  const { userId } = req.params;
  if (!userId) {
    return res.status(404).send({ message: "User ID is required" });
  }
  try {
    const reviews = await Reviews.find({ userId: userId }).sort({
      createdAt: -1,
    });
    if (reviews.length === 0) {
      return res.status(404).send({ message: "NO reviews found" });
    }
    res.status(200).send(reviews);
  } catch (error) {
    console.error("Error fetching review by user", error);
    res.status(500).send({ message: "Failed to fetch reviews by user" });
  }
});

module.exports = router;
