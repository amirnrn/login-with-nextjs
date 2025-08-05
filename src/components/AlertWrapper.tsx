"use client";

import { useAlertStore } from "@/store/alertStore";
import CustomAlert from "./CustomAlert";

export default function AlertWrapper() {
    const queue = useAlertStore((state) => state.queue);
    const popAlert = useAlertStore((state) => state.popAlert);
    const currentMessage = queue[0];

    return (
        <>
            {currentMessage && (
                <CustomAlert message={currentMessage} onClose={popAlert} />
            )}
        </>
    );
}
