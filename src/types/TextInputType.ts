import { CSSProperties, SetStateAction } from "react";
import { TextValidationEnum } from "@/utils/Enums/TextValidationEnum";
import { elementSizes } from "@/utils/Enums/ElementSizesEnum";

export type TextInputProps = {
    variant: string;
    size: elementSizes;
    fontSize: number;
    customStyle?: CSSProperties;
    value: string;
    onChange: (value: string) => void;
    validateAs: TextValidationEnum;
    placeholder?: string;
    ref?: any;
};
