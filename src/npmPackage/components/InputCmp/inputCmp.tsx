import {
  View,
  TextInput,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from "react-native";
import React, { useState } from "react";
import {
  moderateScale,
  scale,
  verticalScale,
} from "@/npmPackage/utils/dimensions";
import { Colors } from "@/npmPackage/utils/colors";
import { MaterialIcons } from "@expo/vector-icons";
import { TextInputType } from "@/npmPackage/types";

const TextInputField: React.FC<TextInputType> = React.memo(
  ({
    placeholder,
    inputStyle,
    value,
    handleOnChange,
    inputType,
    theme = "light",
    multilineHeight,
    maxLength,
    eyeIconProps,
  }) => {
    const [showPass, setShowPass] = useState(true);

    const isMultiline = inputType === "multiline";
    const isPassword = inputType === "password";
    const isPhone = inputType === "phone";
    const colors = Colors[theme];

    return (
      <View style={{ position: "relative" }}>
        <TextInput
          placeholder={placeholder}
          style={[
            styles.input,
            inputStyle,
            isMultiline && {
              height: multilineHeight ?? verticalScale(120),
              textAlignVertical: "top",
            },
            {
              backgroundColor: colors.background,
              color: colors.black,
            },
          ]}
          value={value}
          onChangeText={handleOnChange}
          placeholderTextColor={colors.inputPlaceholder}
          multiline={isMultiline}
          maxLength={maxLength ?? (isMultiline ? 250 : 50)}
          keyboardType={isPhone ? "number-pad" : "default"}
          secureTextEntry={showPass}
        />
        {isPassword ? (
          <MaterialIcons
            name={!showPass ? "visibility-off" : "visibility"}
            size={eyeIconProps?.size ?? scale(22)}
            color={colors.inputPlaceholder}
            style={[
              styles.iconPosition,
              eyeIconProps?.style, // 🔥 override position
            ]}
            onPress={() => setShowPass(!showPass)}
          />
        ) : null}
      </View>
    );
  },
);
export default TextInputField;
const styles = StyleSheet.create({
  input: {
    fontSize: moderateScale(15),
    paddingLeft: 15,
    borderRadius: 6,
    height: verticalScale(50),
    justifyContent: "center",
  },
  iconPosition: {
    position: "absolute",
    top: verticalScale(20),
    right: scale(15),
  },
});
