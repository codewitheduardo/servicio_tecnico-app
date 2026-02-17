import React, { useEffect } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import * as NavigationBar from "expo-navigation-bar";

import { Colors } from "../../constants/colors";

interface ScreenContainerProps {
  children: React.ReactNode;
  scrollable?: boolean;
  style?: ViewStyle;
  hasHeader?: boolean;
  maxWidth?: number;
  maxHeight?: number;
}

const ScreenContainerContent: React.FC<ScreenContainerProps> = ({
  children,
  scrollable = true,
  style,
  hasHeader = false,
  maxWidth,
  maxHeight,
}) => {
  const insets = useSafeAreaInsets();

  const paddingTop = hasHeader ? 0 : insets.top + 10;

  const containerStyle: ViewStyle = {
    paddingTop,
    width: "100%",
    maxWidth,
    maxHeight,
    alignSelf: "center",
    justifyContent: maxHeight ? "center" : undefined,
  };

  if (scrollable) {
    return (
      <ScrollView
        contentContainerStyle={[styles.scroll, containerStyle, style]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    );
  }

  return (
    <View style={[styles.nonScrollable, containerStyle, style]}>
      {children}
    </View>
  );
};

const ScreenContainer: React.FC<ScreenContainerProps> = (props) => {
  useEffect(() => {
    if (Platform.OS === "android") {
      NavigationBar.setBackgroundColorAsync("#000000");
      NavigationBar.setButtonStyleAsync("light");
    }
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={props.hasHeader ? 80 : 0}
      >
        <ScreenContainerContent {...props} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ScreenContainer;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flexGrow: 1,
    backgroundColor: Colors.background,
  },
  nonScrollable: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});
