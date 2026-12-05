type CustomerPreview = {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  defaultDeliveryAddress: string;
  status: "Active" | "Inactive";
  totalShipments: number;
  activeShipments: number;
  recentShipments: { id: string; status: string }[];
};

export const customers: CustomerPreview[] = [
  {
    id: 1,
    fullName: "Nour Ahmed",
    phone: "+20 100 000 0101",
    email: "nour.ahmed@example.test",
    city: "Cairo",
    defaultDeliveryAddress: "12 Abbas El Akkad St, Nasr City",
    status: "Active",
    totalShipments: 8,
    activeShipments: 2,
    recentShipments: [
      { id: "RF-26041", status: "In transit" },
      { id: "RF-26035", status: "Out for delivery" },
    ],
  },
  {
    id: 2,
    fullName: "Karim Mostafa",
    phone: "+20 100 000 0102",
    email: "karim.mostafa@example.test",
    city: "Giza",
    defaultDeliveryAddress: "8 El Tahrir St, Dokki",
    status: "Active",
    totalShipments: 5,
    activeShipments: 1,
    recentShipments: [{ id: "RF-26039", status: "In transit" }],
  },
  {
    id: 3,
    fullName: "Salma Ibrahim",
    phone: "+20 100 000 0103",
    email: "salma.ibrahim@example.test",
    city: "Alexandria",
    defaultDeliveryAddress: "21 Mostafa Kamel St, Smouha",
    status: "Active",
    totalShipments: 4,
    activeShipments: 1,
    recentShipments: [{ id: "RF-26037", status: "Out for delivery" }],
  },
  {
    id: 4,
    fullName: "Youssef Ali",
    phone: "+20 100 000 0104",
    email: "youssef.ali@example.test",
    city: "Cairo",
    defaultDeliveryAddress: "5 Road 233, Maadi",
    status: "Active",
    totalShipments: 3,
    activeShipments: 1,
    recentShipments: [{ id: "RF-26033", status: "Staged" }],
  },
  {
    id: 5,
    fullName: "Malak Hassan",
    phone: "+20 100 000 0105",
    email: "malak.hassan@example.test",
    city: "Cairo",
    defaultDeliveryAddress: "18 North 90 St, New Cairo",
    status: "Active",
    totalShipments: 2,
    activeShipments: 0,
    recentShipments: [],
  },
  {
    id: 6,
    fullName: "Omar Fathy",
    phone: "+20 100 000 0106",
    email: "omar.fathy@example.test",
    city: "6th of October",
    defaultDeliveryAddress: "Building 4, El Hosary Square",
    status: "Inactive",
    totalShipments: 1,
    activeShipments: 0,
    recentShipments: [],
  },
];
