const express=require("express");
const router=express.Router({mergeParams:true});//here mergeparams is used to use some params like id and so on from 
const Listing=require("../Models/listing.js");//parents file like [app.js] to our child file like [review.js]
const wrapAsync=require("../utils/wrapAsync.js")
const Review=require("../Models/review.js");
const {validateReview,isLoggedIn,isReviewAuthor}=require("../middleware.js");

const reviewController=require("../controllers/reviews.js");

//POST Route
router.post("/",isLoggedIn,validateReview, wrapAsync(reviewController.createReview));

//Delete review route
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(reviewController.destroyReview));

module.exports=router;