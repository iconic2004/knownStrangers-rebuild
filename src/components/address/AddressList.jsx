"use client";

import AddressCard from "./AddressCard";

export default function AddressList({
  addresses,
  onEdit,
  onDelete,
}) {
  return (
    <div className="space-y-5">

      {addresses.map((address) => (

        <AddressCard
          key={address.id}
          address={address}
          onEdit={onEdit}
          onDelete={onDelete}
        />

      ))}

    </div>
  );
}