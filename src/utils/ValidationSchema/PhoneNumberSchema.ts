import { z } from "zod";

export const phoneNumberSchema = z
    .string()
    .min(11, "شماره موبایل باید 11 رقم باشد (09xxxxxxxxx)")
    .max(11, "شماره موبایل باید 11 رقم باشد (09xxxxxxxxx)")
    .refine(
        (value) => {
            const englishDigits = value.replace(/[۰-۹]/g, (char) =>
                String.fromCharCode(char.charCodeAt(0) - 1728)
            );

            return /^09[0-9]{9}$/.test(englishDigits);
        },
        {
            message: "شماره موبایل باید با 09 شروع شود و 11 رقم باشد",
        }
    )
    .transform((value) => {
        const normalized = value.replace(/[۰-۹]/g, (char) =>
            String.fromCharCode(char.charCodeAt(0) - 1728)
        );

        return "09" + normalized.slice(1);
    });
