const mongoose = require("mongoose");
const schema = mongoose.Schema;

const productSchema = schema(
  {
    image: {
      type: String,
      default:
        "https://plus.unsplash.com/premium_photo-1670623042512-1a5ecebc3f42?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2ludGVyJTIwamFja2V0fGVufDB8fDB8fHww",
    },
    name: {
      type: String,
      required: true,
    },
    size: {
      type: [{ type: String }],
    },
    color: {
      type: [{ type: String }],
    },
    price: {
      type: Number,
      required: true,
    },
    brand: {
      type: String,
    },
    desc: {
      type: String,
      required: true,
    },
    catagory: {
      type: String,
      required: false,
      default: "General",
    },
  },
  { timestamps: true },
);
productSchema.index({ name: "text", desc: "text" });

const ProductModel = mongoose.model("Product", productSchema);
module.exports = ProductModel;
