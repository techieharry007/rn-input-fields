import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  TextStyle,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";

import { Colors } from "../utils/colors";
import { SettingsIcon } from "../../assets/icons/index";
// import Icon from "react-native-vector-icons/MaterialIcons";
import { Dropdown } from "react-native-element-dropdown";
import { scale, moderateScale, verticalScale } from "../utils/dimensions";
import useRTLStyles from "../styles";
import { Fields } from "./inputWrapper";

interface Props {
  value: string;
  handleOnChange: (text: string, key?: string) => void;
  handleDateModal?: () => void;
  error: string;
  inputStyle: ViewStyle;
  index?: number;
  labelStyle?: TextStyle;
  placeholderStyle?: TextStyle;
  options: any[];
  loading?: boolean;
  isRecurringdisabled?: boolean;
  theme?: "light" | "dark";
  item: Fields;
  containerStyling?: ViewStyle;
}
type DateFieldProps = {
  value: string;
  onPress?: () => void;
};
type TimeProps = {
  selected?: any;
  options: any[];
  placeholder: string;
  onChange: (key: string, value: any) => void;
  value?: any;
  style?: StyleProp<ViewStyle>;
  containerStyle?: StyleProp<ViewStyle>;
};
type RecurringProps = {
  value?: string;
  onChange: (arg: string) => void;
  labelStyle?: StyleProp<ViewStyle>;
  disableIsRecurringOption?: boolean;
};

type TextInputType = {
  placeholder: string;
  inputStyle?: StyleProp<ViewStyle>;
  value: string;
  handleOnChange: (arg: string) => void;
  showPass: boolean;
  inputType: string;
};

export const TextInputCommon: React.FC<Props> = ({
  value,
  handleOnChange,
  error,
  inputStyle,
  index,
  handleDateModal,
  options,
  labelStyle,
  theme,
  item,
  containerStyling,
}) => {
  const layoutStyle = useRTLStyles(false, theme);

  const [showPass, setShowPass] = useState(false);
  const { placeholder, label, type, required } = item;
  const isInput = type === "input" || type === "multiline";
  const isDate = type === "date";
  return (
    <View style={[styles.inputContainer, containerStyling]}>
      <View style={layoutStyle.row}>
        <Text style={[styles.label, labelStyle]}>{label}</Text>
        {required ? <Text style={styles.mandSign}>*</Text> : null}
      </View>

      {isInput ? (
        <TextInputField
          placeholder={placeholder}
          inputStyle={inputStyle}
          value={value}
          handleOnChange={handleOnChange}
          showPass={showPass}
          inputType={type}
        />
      ) : isDate ? (
        <DateField value={value} onPress={() => {}} />
      ) : null}

      <Text style={layoutStyle.error}>{error}</Text>
    </View>
  );
};

export default React.memo(TextInputCommon);

// function useFindCurrentObject(option: any[]) {
//   return React.useCallback(
//     (key: string, arg: any) => {
//       if (["group", "interest", "volunteers", "status"].includes(key)) {
//         return option?.find((e: InputOption) => e._id === arg);
//       }
//       if (key === "time") {
//         const t1 = option?.find((e: InputOption) => e._id === arg?.from);
//         const t2 = option?.find((e: InputOption) => e._id === arg?.to);
//         return { t1, t2 };
//       }
//       return undefined;
//     },
//     [option],
//   );
// }
// // 🔹 Dropdown Field
// export const DropdownField: React.FC<TimeProps> = React.memo(
//   ({ value, options, placeholder, onChange, style, containerStyle }) => {
//     return (
//       <Dropdown
//         style={style}
//         placeholder={placeholder}
//         data={options}
//         labelField={"title"}
//         // valueField={'value'}
//         valueField="_id" // 👈 must match your options structure
//         value={value?._id ?? null} // 👈 pass ID, not whole object
//         // value={value ?? undefined}
//         onChange={(e) => onChange(e, undefined)}
//         iconStyle={{ marginRight: 10 }}
//         containerStyle={containerStyle && containerStyle}
//       />
//     );
//   },
// );

// // 🔹 Date Field
const DateField: React.FC<DateFieldProps> = React.memo(({ value, onPress }) => {
  return (
    <Pressable style={[styles.dobContainer]} onPress={onPress}>
      <Text style={{}}>{value}</Text>
      {/* <SettingsIcon size={moderateScale(18)} color={Colors.light.value} /> */}
    </Pressable>
  );
});

// // 🔹 Time Range Field
// const TimeField: React.FC<TimeProps> = React.memo(
//   ({ selected, options, placeholder, onChange }) => {
//     return (
//       <View style={[layoutStyle.row, layoutStyle.layoutBetween]}>
//         <View style={{ minWidth: "47%" }}>
//           <Text style={layoutStyle.sublabel}>From</Text>
//           <Dropdown
//             style={styles.input}
//             placeholder={placeholder}
//             data={options}
//             labelField="title"
//             valueField="value"
//             value={selected?.t1}
//             onChange={(e) => onChange(e, "from")}
//             containerStyle={styles.dropDownheight}
//           />
//         </View>
//         <View style={{ minWidth: "47%" }}>
//           <Text style={layoutStyle.sublabel}>To</Text>
//           <Dropdown
//             style={styles.input}
//             placeholder={placeholder}
//             data={options}
//             labelField="title"
//             valueField="value"
//             value={selected?.t2}
//             onChange={(e) => onChange(e, "to")}
//             containerStyle={styles.dropDownheight}
//           />
//         </View>
//       </View>
//     );
//   },
// );

// // Recurring Field

// const RecurringOption: React.FC<RecurringProps> = React.memo(
//   ({ value, onChange, labelStyle, disableIsRecurringOption = false }) => {
//     return (
//       <View
//         style={[
//           layoutStyle.row,
//           layoutStyle.layoutStartCenter,
//           { opacity: disableIsRecurringOption ? 0.2 : 1 },
//         ]}
//       >
//         <TouchableOpacity
//           disabled={disableIsRecurringOption}
//           style={[layoutStyle.row, layoutStyle.layoutCenter]}
//           onPress={() => onChange("2")}
//         >
//           <View style={[styles.checkbox]}>
//             {value === "2" ? <View style={styles.checkmark} /> : null}
//           </View>
//           <Text style={[styles.label, labelStyle]}>{"No"}</Text>
//         </TouchableOpacity>

//         <Pressable
//           disabled={disableIsRecurringOption}
//           style={[
//             layoutStyle.row,
//             layoutStyle.layoutCenter,
//             { marginLeft: scale(15) },
//           ]}
//           onPress={() => onChange("1")}
//         >
//           <View style={[styles.checkbox]}>
//             {value === "1" ? <View style={styles.checkmark} /> : null}
//           </View>
//           <Text style={[styles.label, labelStyle]}>{"Yes"}</Text>
//         </Pressable>
//       </View>
//     );
//   },
// );

// Textinput field

const TextInputField: React.FC<TextInputType> = React.memo(
  ({ placeholder, inputStyle, value, handleOnChange, showPass, inputType }) => {
    const isMultiline = inputType === "multiline";
    const isPassword = inputType === "password";
    const isPhone = inputType === "phone";

    return (
      <View style={{ position: "relative" }}>
        <TextInput
          placeholder={placeholder}
          style={[
            styles.input,
            inputStyle,
            isMultiline && {
              height: verticalScale(120),
              textAlignVertical: "top",
            },
          ]}
          value={value}
          onChangeText={handleOnChange}
          placeholderTextColor={Colors.light.black}
          multiline={isMultiline}
          maxLength={isMultiline ? 250 : 50}
          keyboardType={isPhone ? "number-pad" : "default"}
          secureTextEntry={isPassword && showPass}
        />
      </View>
    );
  },
);

const styles = StyleSheet.create({
  dropDownheight: {
    maxHeight: verticalScale(120),
  },
  checkbox: {
    height: moderateScale(16),
    width: moderateScale(16),
    borderWidth: 2,
    borderColor: Colors.dark.radioBtn,
    marginRight: 8,
    borderRadius: moderateScale(8),
  },

  checkmark: {
    width: moderateScale(8),
    height: moderateScale(8),
    borderRadius: moderateScale(4),
    backgroundColor: Colors.light.radioBtn,
  },
  label: {
    fontSize: moderateScale(15),
    color: Colors.light.value,
    paddingVertical: 4,
  },
  input: {
    fontSize: moderateScale(15),
    color: Colors.light.black,
    backgroundColor: Colors.light.input,
    paddingLeft: 15,
    borderRadius: 6,
    height: verticalScale(50),
    justifyContent: "center",
  },
  inputContainer: {
    marginTop: verticalScale(20),
  },
  dobContainer: {
    backgroundColor: Colors.light.input,
    paddingLeft: 15,
    borderRadius: 6,
    height: verticalScale(45),
    paddingRight: scale(10),
    justifyContent: "center",
  },
  eye: {
    position: "absolute",
    // top: verticalScale(42),
    right: 12,
    bottom: verticalScale(12),
    alignSelf: "flex-end",
  },
  mandSign: {
    color: Colors.light.red,
    paddingLeft: 2,
  },
});
