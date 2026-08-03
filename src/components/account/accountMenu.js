import {
  Package,
  Heart,
  MapPin,
  CreditCard,
  Bell,
  MessageCircle,
  Info,
  LogOut,
} from "lucide-react";

const accountMenu = [
  {
    id: 1,
    title: "Orders",
    icon: Package,
    href: "/orders",
  },

  {
    id: 2,
    title: "Wishlist",
    icon: Heart,
    href: "/wishlist",
  },

  {
    id: 3,
    title: "Saved Addresses",
    icon: MapPin,
    href: "/addresses",
  },

  {
    id: 4,
    title: "Payment Methods",
    icon: CreditCard,
    href: "/payments",
  },

  {
    id: 5,
    title: "Notifications",
    icon: Bell,
    href: "/notifications",
  },

  {
    id: 6,
    title: "Support",
    icon: MessageCircle,
    href: "/support",
  },

  {
    id: 7,
    title: "About Known Strangers",
    icon: Info,
    href: "/about",
  },

  {
    id: 8,
    title: "Logout",
    icon: LogOut,
    href: "#",
    danger: true,
  },
];

export default accountMenu;