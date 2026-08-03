import OrderDetailsPage from "@/components/orders/OrderDetailsPage";

const dummyOrders = [
  {
    id: "KS10234",
    status: "Delivered",
    date: "29 July 2026",

    name: "Orng Tiger Fury Tee",
    image: "/images/products/demo.webp",

    size: "M",
    color: "Black",
    quantity: 1,

    sku: "KS-2026",

    price: 4900,
    delivery: 0,

    address: {
      name: "Sahil Chavan",
      phone: "+91 9876543210",

      house: "Flat 402",
      area: "Malad West",
      landmark: "Near Infinity Mall",

      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400064",

      country: "India",
    },

    payment: {
      method: "UPI",
      status: "Paid",
      transactionId: "TXN982374823",
    },
  },

  {
    id: "KS10231",
    status: "Shipped",
    date: "30 July 2026",

    name: "Known Strangers Hoodie",
    image: "/images/products/demo.webp",

    size: "L",
    color: "Grey",
    quantity: 1,

    sku: "KS-2027",

    price: 6900,
    delivery: 0,

    address: {
      name: "Sahil Chavan",
      phone: "+91 9876543210",

      house: "Flat 402",
      area: "Malad West",
      landmark: "Near Infinity Mall",

      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400064",

      country: "India",
    },

    payment: {
      method: "Credit Card",
      status: "Paid",
      transactionId: "TXN123456789",
    },
  },
];

export default async function OrderDetails({ params }) {
  const { id } = await params;

  const order = dummyOrders.find(
    (item) => item.id === id
  );

  return (
    <OrderDetailsPage
      order={order}
    />
  );
}