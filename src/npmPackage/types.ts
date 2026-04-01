import { TextStyle, ViewStyle } from "react-native";
import React, { Dispatch, SetStateAction, useState } from "react";

export type FormErrors = Record<string, string | undefined>;

export type TextInputType = {
    placeholder: string;
    inputStyle?: TextStyle;
    value: string;
    handleOnChange: (arg: string) => void;
    inputType: string;
    theme?: "light" | "dark";
  
    // 🔥 NEW (dynamic control)
    multilineHeight?: number;
    maxLength?: number;
  
    eyeIconProps?: {
      size?: number;
      style?: TextStyle;
    };
  };

 export type User= {
    name: string;
    description: string;
    password: string;
    date: string;
  }
  export type ComponentPropsMap = {
    input: Partial<TextInputType>;
    multiline: Partial<TextInputType>;
    password: Partial<TextInputType>;
  };
  
 export type FieldType = keyof ComponentPropsMap;
  
  export type Fields = {
    [K in FieldType]: {
      label: string;
      placeholder?: string;
      value: string;
      name: string;
      type: K;
      required?: boolean;
      componentProps?: ComponentPropsMap[K]; // 🔥 dynamic typing
    };
  }[FieldType];
  
  export type InputState = Record<string, string>;
  export type SetInput = Dispatch<SetStateAction<Record<string, string>>>;
  export type InputProps = {
    input: InputState;
    setInput: SetInput;
    labelStyle?: TextStyle;
    containerStyling?: ViewStyle;
    inputStyle?: ViewStyle;
  };