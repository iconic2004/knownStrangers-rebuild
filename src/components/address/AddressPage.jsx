"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import AddressList from "./AddressList";
import EmptyAddress from "./EmptyAddress";
import AddAddressButton from "./AddAddressButton";
import AddressDrawer from "./AddressDrawer";
import useNotificationStore from "@/components/notification/notificationStore";

export default function AddressPage() {
  const showNotification = useNotificationStore(
    (state) => state.showNotification
  );

  const [addresses, setAddresses] = useState([]);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  // Load addresses
  useEffect(() => {
    const saved = localStorage.getItem("ks_addresses");

    if (saved) {
      setAddresses(JSON.parse(saved));
    }
  }, []);

  // Save addresses
  useEffect(() => {
    localStorage.setItem(
      "ks_addresses",
      JSON.stringify(addresses)
    );
  }, [addresses]);

  const handleSave = (data) => {
    let updated = [...addresses];

    // Only one default address
    if (data.default) {
      updated = updated.map((item) => ({
        ...item,
        default: false,
      }));
    }

    if (editingAddress) {
      updated = updated.map((item) =>
        item.id === editingAddress.id
          ? {
              ...data,
              id: editingAddress.id,
            }
          : item
      );

      showNotification({
        type: "success",
        title: "Address Updated",
        message: "Your address has been updated successfully.",
        duration: 2500,
      });

    } else {
      // First address becomes default automatically
      if (updated.length === 0) {
        data.default = true;
      }

      updated.push({
        id: Date.now(),
        ...data,
      });

      showNotification({
        type: "success",
        title: "Address Saved",
        message: "Address added successfully.",
        duration: 2500,
      });
    }

    setAddresses(updated);

    setEditingAddress(null);
    setOpenDrawer(false);
  };

  const handleEdit = (address) => {
    setEditingAddress(address);
    setOpenDrawer(true);
  };

  const handleDelete = (id) => {
    let updated = addresses.filter(
      (item) => item.id !== id
    );

    // If no default remains, make first one default
    if (
      updated.length > 0 &&
      !updated.some((item) => item.default)
    ) {
      updated[0].default = true;
    }

    setAddresses(updated);

    showNotification({
      type: "success",
      title: "Address Deleted",
      message: "Address removed successfully.",
      duration: 2500,
    });
  };

  return (
    <>
      <main className="min-h-screen bg-[#ECECE8]">

        <section className="mx-auto w-full max-w-[760px] px-5 py-10">

          {/* Back */}

          <Link
            href="/account"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-black/65 hover:opacity-60"
          >
            <ArrowLeft size={18} />
            Back
          </Link>

          {/* Header */}

          <div className="mt-7">

            <h1 className="text-[30px] font-semibold tracking-tight">
              Saved Addresses
            </h1>

            <p className="mt-2 text-[13px] text-black/55">
              Manage your saved delivery addresses.
            </p>

          </div>

          {/* Content */}

          <div className="mt-10">

            {addresses.length === 0 ? (

              <EmptyAddress
                onAdd={() => {
                  setEditingAddress(null);
                  setOpenDrawer(true);
                }}
              />

            ) : (

              <>
                <AddressList
                  addresses={addresses}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />

                <div className="mt-8">

                  <AddAddressButton
                    onClick={() => {
                      setEditingAddress(null);
                      setOpenDrawer(true);
                    }}
                  />

                </div>
              </>

            )}

          </div>

        </section>

      </main>

      <AddressDrawer
        open={openDrawer}
        initialData={editingAddress}
        onClose={() => {
          setEditingAddress(null);
          setOpenDrawer(false);
        }}
        onSave={handleSave}
      />
    </>
  );
}