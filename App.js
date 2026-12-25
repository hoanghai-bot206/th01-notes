import React, { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import NotesListScreen from "./src/screens/NotesListScreen";
import NoteDetailScreen from "./src/screens/NoteDetailScreen";
import NoteFormScreen from "./src/screens/NoteFormScreen";

const Stack = createNativeStackNavigator();
const KEY = "@th01_notes";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(KEY).then(data => {
      if (data) setNotes(JSON.parse(data));
    }).catch(console.log).finally(() => setLoading(false));
  }, []);

  const save = async data => {
    setNotes(data);
    await AsyncStorage.setItem(KEY, JSON.stringify(data));
  };

  const add = note => save([
    { ...note, id: Date.now().toString(), createdAt: new Date().toISOString() },
    ...notes
  ]);

  const update = note => save(notes.map(n => n.id === note.id ? note : n));
  const remove = id => save(notes.filter(n => n.id !== id));

  if (loading) return <View style={{flex:1,justifyContent:"center"}}><ActivityIndicator size="large" /></View>;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{
        headerStyle:{backgroundColor:"#14263D"},
        headerTintColor:"#fff",
        contentStyle:{backgroundColor:"#F3F5F9"}
      }}>
        <Stack.Screen name="NotesList" options={{title:"Ghi chú của tôi"}}>
          {props => <NotesListScreen {...props} notes={notes} onDelete={remove}/>}
        </Stack.Screen>
        <Stack.Screen name="NoteDetail" options={{title:"Chi tiết ghi chú"}}>
          {props => <NoteDetailScreen {...props} notes={notes} onDelete={remove}/>}
        </Stack.Screen>
        <Stack.Screen name="NoteForm" options={{title:"Thông tin ghi chú"}}>
          {props => <NoteFormScreen {...props} notes={notes} onAdd={add} onUpdate={update}/>}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
