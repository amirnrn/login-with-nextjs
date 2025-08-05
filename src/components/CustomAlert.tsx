"use client";
import style from "@/assets/style/customAlert.module.scss";
import Loading from "@/components/Global/Loading";

function CustomAlert({
    message,
    onClose,
}: {
    message: string;
    onClose: () => void;
}) {
    return (
        <>
            <div className={style.customAlertContainer}>
                <p>{message}</p>
                <button onClick={onClose}>تایید</button>
            </div>
            <Loading typeOfLoading={null} />
        </>
    );
}

export default CustomAlert;
