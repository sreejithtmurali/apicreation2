const express = require("express");
const { getAbout, getAllProducts } = require("../controllers/product");

const router = express.Router();

router.route("/").get(getAllProducts);
router.route("/about").get(getAbout);

module.exports = router;