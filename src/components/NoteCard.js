import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function NoteCard({note,onPress}) {
  return (
    <TouchableOpacity style={s.card} onPress={onPress}>
      <View style={s.row}>
        <Text style={s.title} numberOfLines={1}>{note.title}</Text>
        <Text>📝</Text>
      </View>
      <Text style={s.content} numberOfLines={2}>{note.content}</Text>
      <Text style={s.date}>{new Date(note.createdAt).toLocaleDateString("vi-VN")}</Text>
    </TouchableOpacity>
  );
}
const s=StyleSheet.create({
  card:{backgroundColor:"#fff",padding:16,borderRadius:14,marginBottom:8,elevation:2},
  row:{flexDirection:"row",justifyContent:"space-between",marginBottom:8},
  title:{fontSize:17,fontWeight:"bold",color:"#14263D",flex:1},
  content:{fontSize:14,color:"#64748B",lineHeight:21},
  date:{fontSize:12,color:"#94A3B8",marginTop:12}
});
