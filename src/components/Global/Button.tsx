"use client";

import React from "react";

// style
import "@/assets/style/Button.scss";
import { ButtonProps } from "@/types/ButtonType";

const Button = React.memo(
    ({
        variant,
        size,
        disabled = false,
        text,
        buttonType,
        onClick,
        onClickFailure,
        onLoading,
    }: ButtonProps) => {
        const Action = async () => {
            try {
                if (onLoading) onLoading(true);
                if (onClick) await onClick();
            } catch (error: unknown) {
                if (onClickFailure) await onClickFailure();
                throw error;
            } finally {
                if (onLoading) onLoading(false);
            }
        };
        console.log(`button rendered with variant: ${variant}`);

        const variantClass = `button--${variant}`;
        const sizeClass = `button--${size.toLowerCase()}`;
        const className =
            `button ${variantClass} ${sizeClass}` +
            (disabled ? " button--disabled" : "");

        return (
            <button
                type={buttonType}
                className={className}
                disabled={disabled}
                onClick={Action}
            >
                {text}
            </button>
        );
    }
);

export default Button;
