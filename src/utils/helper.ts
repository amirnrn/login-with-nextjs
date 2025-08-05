import { phoneNumberSchema } from "./ValidationSchema/PhoneNumberSchema";
import { TextValidationEnum } from "./Enums/TextValidationEnum";
import { useAlertStore } from "@/store/alertStore";

function ValidateText(validationType: TextValidationEnum, text: string) {
    try {
        let validated: string | number | undefined = undefined;
        switch (validationType) {
            case TextValidationEnum.PhoneNumber:
                validated = phoneNumberSchema.parse(text);
                break;

            default:
                throw new Error("validated as undefined.");
        }

        return { valid: true, normalized: validated };
    } catch (err) {
        // console.log("not accepted");
        return { valid: false, error: err };
    }
}

function handleErrors({
    errorObject,
    customMessage,
    dispatch,
}: {
    errorObject: any;
    customMessage?: string;
    dispatch: any;
}) {
    const pushAlert = useAlertStore((state) => state.pushAlert);

    if (errorObject?.request && !errorObject?.response) {
        dispatch(
            pushAlert(
                "ارتباط با سرور برقرار نشده است. در کارکرد با نرم افزار به مشکل میخورید"
            )
        );
    } else if (customMessage) {
        dispatch(pushAlert(customMessage));
    } else {
        dispatch(pushAlert("خطایی ناشناخته رخ داده است"));
    }
}

export { ValidateText, handleErrors };
