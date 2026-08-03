"use client";

import accountMenu from "./accountMenu";
import MenuItem from "./MenuItem";

export default function AccountMenu() {
    const handleLogout = () => {
        // Temporary logout (later Clerk / Supabase)
        localStorage.removeItem("ks_auth");

        window.location.href = "/";
    };

    return (
        <div className="space-y-5">

            {/* Group 1 */}

            <div className="overflow-hidden rounded-[28px] bg-white">

                {accountMenu.slice(0, 4).map((item) => (
                    <MenuItem
                        key={item.id}
                        title={item.title}
                        icon={item.icon}
                        href={item.href}
                    />
                ))}

            </div>

            {/* Group 2 */}

            <div className="overflow-hidden rounded-[28px] bg-white">

                {accountMenu.slice(4, 7).map((item) => (
                    <MenuItem
                        key={item.id}
                        title={item.title}
                        icon={item.icon}
                        href={item.href}
                    />
                ))}

            </div>

            {/* Logout */}

            <div className="overflow-hidden rounded-[28px] bg-white">

                <MenuItem
                    title={accountMenu[7].title}
                    icon={accountMenu[7].icon}
                    danger
                    onClick={handleLogout}
                />

            </div>

        </div>
    );
}