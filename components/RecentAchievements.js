// Recent achievement component. Displays recently completed acheivements on the
//  start/home page.

// external imports
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useSQLiteContext } from "expo-sqlite";

// internal imports
import Tile from "@/components/Tile";

const RecentAchievements = () => {
   const database = useSQLiteContext();

   const [achievements, setAchievements] = useState([]);
   const [isLoading, setIsLoading] = useState(false);

   useEffect(() => {
      getAchievements();
   }, []);

   const fetchAchievements = async () => {
      let achievements = [];
      try {
         const entries = database.getAllSync(
            "SELECT * FROM achievements ORDER BY date DESC;",
         );
         achievements = entries.map((achievement) => ({
            id: achievement.achievement_id,
            text: achievement.text,
            timestamp: achievement.date,
         }));
      } catch (error) {
         console.error("Error fetching achievements document:", error);
      }
      return achievements;
   };

   const getAchievements = async () => {
      setIsLoading(true);
      const achievementsData = await fetchAchievements();
      const sortedAchievements = achievementsData.sort(
         (a, b) => a.timestamp - b.timestamp,
      );
      const recentAchievements = sortedAchievements.slice(-3).reverse();
      setAchievements(recentAchievements);
      setIsLoading(false);
   };

   return achievements.length === 0 ? (
      <View></View>
   ) : (
      <View style={recentAcheivementsStyles.recentAcheivementsContainer}>
         <Text style={recentAcheivementsStyles.title}>Recent Achievements</Text>
         <View style={recentAcheivementsStyles.tileContainer}>
            {achievements.map((achievement) => (
               <Tile
                  key={achievement.id}
                  text={achievement.text}
                  timestamp={achievement.timestamp}
               />
            ))}
         </View>
      </View>
   );
};

const recentAcheivementsStyles = StyleSheet.create({
   recentAcheivementsContainer: {
      marginTop: 10,
   },
   title: {
      fontWeight: "bold",
      fontSize: 15,
   },
   tileContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
   },
});

export default RecentAchievements;
