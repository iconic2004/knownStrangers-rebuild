"use client";

import { useEffect, useState } from "react";

const emptyForm = {
    name: "",
    phone: "",
    pincode: "",
    house: "",
    area: "",
    landmark: "",
    city: "",
    state: "",
    country: "India",
    type: "Home",
    default: false,
};

export default function AddressForm({
    initialData = emptyForm,
    onSave,
}) {
    const [form, setForm] = useState(
        initialData || emptyForm
    );

    const handleChange = (key, value) => {
        setForm((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        onSave(form);
    };

    useEffect(() => {
        setForm(initialData || emptyForm);
    }, [initialData]);

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-5"
        >

            {/* Full Name */}

            <div>

                <label className="mb-2 block text-[13px] font-medium">
                    Full Name
                </label>

                <input
                    value={form.name}
                    onChange={(e) =>
                        handleChange("name", e.target.value)
                    }
                    className="h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-[14px] outline-none"
                />

            </div>

            {/* Phone */}

            <div>

                <label className="mb-2 block text-[13px] font-medium">
                    Phone Number
                </label>

                <input
                    value={form.phone}
                    onChange={(e) =>
                        handleChange("phone", e.target.value)
                    }
                    className="h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-[14px] outline-none"
                />

            </div>

            {/* Pincode */}

            <div>

                <label className="mb-2 block text-[13px] font-medium">
                    Pincode
                </label>

                <input
                    value={form.pincode}
                    onChange={(e) =>
                        handleChange("pincode", e.target.value)
                    }
                    className="h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-[14px] outline-none"
                />

            </div>

            {/* House */}

            <div>

                <label className="mb-2 block text-[13px] font-medium">
                    House / Flat No.
                </label>

                <input
                    value={form.house}
                    onChange={(e) =>
                        handleChange("house", e.target.value)
                    }
                    className="h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-[14px] outline-none"
                />

            </div>

            {/* Area */}

            <div>

                <label className="mb-2 block text-[13px] font-medium">
                    Area / Street
                </label>

                <input
                    value={form.area}
                    onChange={(e) =>
                        handleChange("area", e.target.value)
                    }
                    className="h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-[14px] outline-none"
                />

            </div>

            {/* Landmark */}

            <div>

                <label className="mb-2 block text-[13px] font-medium">
                    Landmark
                </label>

                <input
                    value={form.landmark}
                    onChange={(e) =>
                        handleChange("landmark", e.target.value)
                    }
                    className="h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-[14px] outline-none"
                />

            </div>

            {/* City */}

            <div>

                <label className="mb-2 block text-[13px] font-medium">
                    City
                </label>

                <input
                    value={form.city}
                    onChange={(e) =>
                        handleChange("city", e.target.value)
                    }
                    className="h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-[14px] outline-none"
                />

            </div>

            {/* State */}

            <div>

                <label className="mb-2 block text-[13px] font-medium">
                    State
                </label>

                <input
                    value={form.state}
                    onChange={(e) =>
                        handleChange("state", e.target.value)
                    }
                    className="h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-[14px] outline-none"
                />

            </div>

            {/* Country */}

            <div>

                <label className="mb-2 block text-[13px] font-medium">
                    Country
                </label>

                <input
                    value={form.country}
                    onChange={(e) =>
                        handleChange("country", e.target.value)
                    }
                    className="h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-[14px] outline-none"
                />

            </div>

            {/* Address Type */}

            <div>

                <label className="mb-3 block text-[13px] font-medium">
                    Address Type
                </label>

                <div className="flex gap-3">

                    {["Home", "Office", "Other"].map((type) => (

                        <button
                            key={type}
                            type="button"
                            onClick={() =>
                                handleChange("type", type)
                            }
                            className={`rounded-full px-5 py-2 text-[13px] transition ${form.type === type
                                ? "bg-black text-white"
                                : "bg-white border border-black/10"
                                }`}
                        >
                            {type}
                        </button>

                    ))}

                </div>

            </div>

            {/* Default */}

            <label className="flex items-center gap-3">

                <input
                    type="checkbox"
                    checked={form.default}
                    onChange={(e) =>
                        handleChange(
                            "default",
                            e.target.checked
                        )
                    }
                />

                <span className="text-[13px]">
                    Set as Default Address
                </span>

            </label>

            {/* Save */}

            <button
                type="submit"
                className="
          h-12
          w-full

          rounded-full

          bg-black

          text-[14px]
          font-medium

          text-white

          transition
          hover:scale-[0.99]
        "
            >
                Save Address
            </button>

        </form>
    );
}