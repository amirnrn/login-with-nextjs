import React, { CSSProperties, useEffect, useRef, useState } from "react";
import { BounceLoader } from "react-spinners";
import style from "@/assets/style/loading.module.scss";

type loadingTypes = "iconOnly" | "timerOnly" | "iconTimer" | null;

interface LoadingProps {
    typeOfLoading: loadingTypes | null;
    removeByTap?: () => void;
    customStyle?: CSSProperties;
}

const Loading = React.memo(
    ({ typeOfLoading, removeByTap, customStyle }: LoadingProps) => {
        const [timer, setTimer] = useState<number>(10);
        const blurScreenRef = useRef(null);

        useEffect(() => {
            let timerInterval: any;

            if (
                (typeOfLoading === "iconTimer" ||
                    typeOfLoading === "timerOnly") &&
                timer > 0
            ) {
                timerInterval = setInterval(() => {
                    setTimer((prev) => (prev > 0 ? prev - 1 : 0));
                }, 1000);
            }

            // Clear on unmount
            return () => {
                if (timerInterval) clearInterval(timerInterval);
            };
        }, [typeOfLoading, timer]);

        return (
            <div
                className={style.blurScreen}
                ref={blurScreenRef}
                onClick={typeOfLoading === null ? removeByTap : undefined}
                style={customStyle}
            >
                {/* typeOfLoading null is just a simple blur screen */}
                {typeOfLoading === "iconOnly" && (
                    <div className={style.icon}>
                        <BounceLoader color="#323232" />
                    </div>
                )}
                {typeOfLoading === "iconTimer" && (
                    <>
                        <BounceLoader color="#323232" />
                        <p className={style.timer}>{timer}</p>
                    </>
                )}
                {typeOfLoading === "timerOnly" && (
                    <p className={style.timer}>
                        <span>{timer}</span>
                    </p>
                )}
            </div>
        );
    }
);

export default Loading;
