"use client";
import React, { useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
    const router = useRouter();
    const [checkedAccess, setCheckedAccess] = useState(false);

    useLayoutEffect(() => {
        const userAccessToDashboard =
            localStorage.getItem("accessToDashboard")?.toLowerCase().trim() ===
            "true";

        if (!userAccessToDashboard) {
            router.replace("/auth");
        } else {
            setCheckedAccess(true);
        }
    }, [router]);

    if (!checkedAccess) return null;

    return (
        <div
            style={{
                textAlign: "center",
                marginTop: "100px",
            }}
        >
            WELCOME TO DASHBOARD
        </div>
    );
}
