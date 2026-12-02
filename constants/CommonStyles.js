import { StyleSheet } from "react-native";
import { COLORS } from "@/constants/Colors";

export const COMMONSTYLES = StyleSheet.create({
   bodyContainer: {
      flexGrow: 1,
      backgroundColor: COLORS.lightModeBG,
   },
   mainContentContainer: {
      flex: 1,
      paddingBottom: 40,
      paddingHorizontal: 30,
      backgroundColor: COLORS.lightModeBG,
   },
   scrollContainer: {
      flexGrow: 1,
      marginBottom: 10,
      padding: 10,
      paddingTop: 5,
      width: "auto",
   },
   pageTitle: {
      marginBottom: 5,
      paddingTop: 15,
      paddingHorizontal: 40,
      width: "100%",
      fontWeight: "bold",
      fontSize: 24,
   },
   emptyAlert: {
      marginTop: "60%",
      textAlign: "center",
      width: "60%",
      fontSize: 20,
      color: "#A9A9A9",
   },
   emptyAlertContainer: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
   },
   closeButton: {
      position: "absolute",
      zIndex: 1,
      top: 10,
      right: 10,
      padding: 10,
      borderRadius: 50,
      backgroundColor: "#FFFFFF",
   },
   errorText: {
      color: "red",
      margin: 50,
      marginBottom: 10,
      padding: 10,
      textAlign: "center",
      borderWidth: 2,
      borderRadius: 5,
      borderColor: "red",
      backgroundColor: "#ffe8e9",
   },
   modalInfo: {
      textAlign: "center",
      marginBottom: 20,
      fontSize: 12,
      color: "grey",
   },
   modalInput: {
      marginBottom: 20,
      paddingHorizontal: 10,
      height: 40,
      width: "100%",
      borderWidth: 1,
      borderColor: "gray",
      fontSize: 12,
      color: "black",
   },
   modalTitle: {
      marginBottom: 10,
      fontWeight: "bold",
      fontSize: 24,
   },
   submitButton: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 12,
      paddingHorizontal: 32,
      height: 60,
      width: 180,
      borderRadius: 5,
      backgroundColor: COLORS.primaryColor,
      elevation: 5, // For Android shadow
      shadowColor: "#000", // For iOS shadow
      shadowOffset: { width: 2, height: 4 }, // For iOS shadow
      shadowOpacity: 0.2, // For iOS shadow
      shadowRadius: 10,
   },
   submitButtonText: {
      fontWeight: "bold",
      color: COLORS.lightText,
   },
});
