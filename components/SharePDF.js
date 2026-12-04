// Add button component. Currently used to toggle modal to add stressors, supports, etc.

// external imports
import React, {useState} from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useSQLiteContext } from "expo-sqlite";
import { shareAsync } from "expo-sharing";
import * as Print from "expo-print";
import {
   StyleSheet,
   Pressable,
   TouchableOpacity,
   View,
   Text,
} from "react-native";

// internal imports
import { COLORS } from "@/constants/Colors";

export default function SharePDF() {

   const database = useSQLiteContext();

  // const [data, setData] = useState([])

   const css = 
      `
      @page {margin: 1in;}
      `
   ;
   const printToFile = async () => {
      let output = "";
      let data = [];
      await database
         .getAllAsync("SELECT * FROM achievements;")
         .then((entries) => {
            data = entries.map((achievement) => ({
                  achievement_id: achievement.achievement_id,
                  text: achievement.text,
               }))
         });

      output = `<html><head><style>${css}</style></head><body><h1>Achievements:</h1>`;
      output += await data.map((achievement) => "<p>   " + achievement.text + "</p>").join(" ");
      output += "<h1>Goals:</h1>";
      output += `<h2>Thanks for coming!</h2></body></html>`;

      const html = output;
      console.log(html);
      const { uri } = await Print.printToFileAsync({ html });
      console.log("File has been saved to:", uri);
      await shareAsync(uri, { UTI: ".pdf", mimeType: "application/pdf" });
   };

   // Todo:
   // Let users select which data they want to share
   // spruce up the pdf
   // see if you can move back to useState or not
   return (
      <View style={styles.container}>
         <TouchableOpacity style={styles.button} onPress={printToFile}>
            <MaterialCommunityIcons
               name="share"
               size={35}
               color="#4455cc"
            ></MaterialCommunityIcons>
         </TouchableOpacity>
      </View>
   );
}

const styles = StyleSheet.create({
   container: {
      position: "absolute",
      right: 5,
      bottom: 55,
   },
   button: {
      alignItems: "center",
      justifyContent: "center",
      height: 60,
      width: 60,
      borderRadius: 30,
      backgroundColor: "#99aacc",
      elevation: 5, // For Android shadow
      shadowColor: "#000", // For iOS shadow
      shadowOffset: { width: 0, height: 2 }, // For iOS shadow
      shadowOpacity: 0.8, // For iOS shadow
   },
});
