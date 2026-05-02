import { globalStyles } from "@/styles/global";
import { ScrollView, Text, View } from "react-native";

import CopyButton from "@/components/CopyButton";
import HomeHeader from "@/components/HomeHeader";
import MacroGrid from "@/components/MacroGrid";
import RecentMeals from "@/components/RecentMeal";
import ReminderToggle from "@/components/ReminderToggle";
import ShareButton from "@/components/ShareButton";
import { getMeals, Meal } from "@/storage/meals";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

export default function HomeScreen() {
  const [meals, setMeals] = useState<Meal[]>([]);

  const loadMeals = async () => {
    const data = await getMeals();
    setMeals(data);
    console.log("Loaded meals:", data);
  };

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, []),
  );

  return (
    <ScrollView style={globalStyles.container}>
      <View style={globalStyles.header}>
        <Text style={globalStyles.title}>MacroZone</Text>
        <ShareButton meals={meals} />
      </View>
      <HomeHeader />
      <MacroGrid meals={meals} />
      <CopyButton meals={meals} />
      <ReminderToggle />
      <RecentMeals meals={meals} onDelete={loadMeals} />
    </ScrollView>
  );
}

// export default function HomeScreen() {
//   return (
//     <View style={globalStyles.container}>
//       <Text style={globalStyles.title}>MacroZone</Text>
//       <HomeHeader />
//     </View>
//   );
// }

// export default function HomeScreen() {
//   return (
//     <View>
//       <Text>Welcome to Macrozone!</Text>
//       <Text>Running on: {Platform.OS}</Text>
//       <Text>Device Model: {Device.modelName}</Text>
//       <Text>Device Brand: {Device.brand}</Text>
//       <Text>OS Version: {Device.osVersion}</Text>
//     </View>
//   );
// }
