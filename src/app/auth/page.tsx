"use client";

import React, {
    useCallback,
    useEffect,
    useLayoutEffect,
    useState,
} from "react";
import { useRouter } from "next/navigation"; // App Router version
import axios from "axios";

// components
import TextInput from "@/components/Global/TextInput";
import Button from "@/components/Global/Button";
import Loading from "@/components/Global/Loading";

// types & enums
import { TextValidationEnum } from "@/utils/Enums/TextValidationEnum";
import { elementSizes } from "@/utils/Enums/ElementSizesEnum";

// styles
import "@/assets/style/Global/global.scss";
import style from "@/assets/style/Login/login.module.scss";

// zustand
import { useUserStore } from "@/store/userStore";
import { useAlertStore } from "@/store/alertStore";

// utils
import { ValidateText } from "@/utils/helper";

export default function Login() {
    const [loginInputValue, setLoginInputValue] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);

    const router = useRouter();

    const pushAlrt = useAlertStore((state) => state.pushAlert);

    useLayoutEffect(() => {
        localStorage.removeItem("accessToDashboard");
    }, []);

    const onSuccess = useCallback(() => {
        localStorage.setItem("accessToDashboard", "true");
        router.push("/dashboard");
    }, [router]);

    const onSubmit = useCallback(async () => {
        const _isPhoneNumberValid: boolean = isPhoneNumberValid();
        if (!_isPhoneNumberValid) {
            return;
        }

        const response = await axios.get(
            "https://randomuser.me/api/?results=1&nat=us"
        );
        const result = response.data;
        if (result) {
            console.log(result);
            useUserStore.getState().setUser(result);
            onSuccess();
        }
    }, [axios, loginInputValue]);

    const isPhoneNumberValid = () => {
        const isInputTextValidated = ValidateText(
            TextValidationEnum.PhoneNumber,
            loginInputValue
        );

        if (isInputTextValidated.valid) {
            return true;
        } else if (!isInputTextValidated.valid) {
            pushAlrt("فرمت شماره تلفن شما درست نیست");
            return false;
        } else {
            return false;
        }
    };

    const onFailer = useCallback(() => {
        pushAlrt("دریافت اطلاعات کاربر به مشکل خورده است");
    }, [pushAlrt]);

    return (
        <div className={style.loginPage}>
            {loading && <Loading typeOfLoading="iconOnly" />}
            <div className={style.loginText}>ورود اعضا</div>
            <div className={style.loginContainer}>
                <p>: تلفن همراه</p>
                <div className={style.inputContainer}>
                    <TextInput
                        variant="primary"
                        size={elementSizes.LARGE}
                        fontSize={14}
                        value={loginInputValue}
                        onChange={setLoginInputValue}
                        placeholder="09xxxxxxxxx"
                        validateAs={TextValidationEnum.PhoneNumber}
                    />
                </div>

                <Button
                    variant="loginSubmitForm"
                    size={elementSizes.SMALL}
                    buttonType="button"
                    text="ورود"
                    onClick={onSubmit}
                    onLoading={setLoading}
                    onClickFailure={onFailer}
                />
            </div>
        </div>
    );
}
