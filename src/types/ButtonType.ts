import { elementSizes } from "@/utils/Enums/ElementSizesEnum";

export type ButtonProps = {
    variant: string;
    size: elementSizes;
    text: string;
    buttonType: "button" | "submit";
    onClick?: () => void;
    onClickFailure?: () => void;
    onLoading?: React.Dispatch<boolean>;
    disabled?: boolean;
};
