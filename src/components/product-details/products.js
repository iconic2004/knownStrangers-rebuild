const products = [
  {
    id: 1,
    slug: "puyma-tshirt",

    name: " Puyma oversized T-Shirt",

    price: 4500,

    category: "T-Shirts",

    badge: "New",

    images: [
      "/images/products/demo.webp",
      "/images/products/demo3.webp",
      "/images/products/demo2.webp",
      "/images/products/demo.webp",
    ],

    sizes: [
      {
        name: "XXXS",
        stock: true,
      },
      {
        name: "XXS",
        stock: true,
      },
      {
        name: "XS",
        stock: true,
      },
      {
        name: "S",
        stock: true,
      },
      {
        name: "M",
        stock: true,
      },
      {
        name: "L",
        stock: true,
      },
      {
        name: "XL",
        stock: true,
      },
      {
        name: "XXL",
        stock: true,
      },
      {
        name: "XXXL",
        stock: false,
      },
    ],

    details: [
      "100% Cotton Terry",
      "260 GSM Heavyweight Fabric",
      "Premium Screen Print",
      "Oversized Fit",
      "Made in India",
    ],

    description:
      "The Puyma T-Shirt combines heavyweight cotton with premium screen printing to create a clean oversized silhouette made for everyday wear.",

    washcare: [
      "Machine wash cold",
      "Wash inside out",
      "Do not bleach",
      "Do not tumble dry",
      "Iron inside out",
    ],

    shipping: [
      "Dispatch within 24–48 Hours",
      "Free Shipping Across India",
      "Easy 7-Day Exchange",
    ],
  },
];

export default products;