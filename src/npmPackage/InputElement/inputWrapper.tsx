import { View } from "react-native";
import React, { useState } from "react";
import { useErrorHandler } from "../hooks/errorHandler";
import { scale } from "../utils/dimensions";
import TextInputField from "../components/InputCmp/inputCmp";
import { Fields, InputProps, User } from "../types";

const fieldRegistry = {
  input: TextInputField,
  multiline: TextInputField,
  password: TextInputField,
};
const userFields = [
  {
    label: "Username",
    placeholder: "Type here",
    value: "name",
    name: "name",
    type: "input",
    required: true,
    componentProps: {
      inputStyle:{}
    },
  },

  {
    label: "Desciption",
    placeholder: "Type here",
    value: "description",
    name: "description",
    type: "multiline",
    required: true,
    componentProps: {
      multilineHeight:200,
      maxLength:10
    },
  },

  {
    label: "Password",
    placeholder: "Type here",
    value: "password",
    name: "password",
    type: "password",
    required: true,
    componentProps: {
      eyeIconProps:{
        size:10,
        style:{}
      }
    },
  },
];



const InputWrapper: React.FC<InputProps> = ({
  input,
  setInput,
  labelStyle,
  containerStyling,
  inputStyle,
}) => {
  const [user, setUser] = useState<User>({
    name: "",
    description: "",
    password: "",
    date: "",
  });

  const { error, setError } = useErrorHandler();

  const handleOnChange = (field: string, value: string) => {
    // setInput((prev) => ({ ...prev, [field]: value }));
    console.log("LOGGE", field, value);

    setUser((prev) => ({ ...prev, [field]: value }));
  };
  return (
    <View style={{ flex: 1, paddingHorizontal: scale(10) }}>
      {userFields.map((el: Fields, index: number) => {
        const key = el.value as keyof typeof user;
        const Component = fieldRegistry[el.type];
        const uniqueKey = index.toString() + "_id";
        const typeProps = el.componentProps?.[el.type] || {};
        const fieldProps = el.componentProps || {};

        return (
          <Component
            placeholder={el.placeholder}
            value={user[key]}
            handleOnChange={(e: string) => handleOnChange(key, e)}
            inputType={el.type}
            theme={"light"}
            {...typeProps}
            {...fieldProps}
          />
        );
      })}
    </View>
  );
};

export default InputWrapper;
