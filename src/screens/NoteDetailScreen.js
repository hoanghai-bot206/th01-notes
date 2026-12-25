import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";

export default function NoteDetailScreen({route,navigation,notes,onDelete}) {
  const note=notes.find(n=>n.id===route.params.noteId);
  if(!note) return <Text>Không tìm thấy ghi chú.</Text>;

  return (
    <View style={s.container}>
      <View style={s.card}>
        <Text style={s.title}>{note.title}</Text>
        <Text style={s.date}>{new Date(note.createdAt).toLocaleString("vi-VN")}</Text>
        <View style={s.line}/>
        <Text style={s.content}>{note.content}</Text>
      </View>
      <TouchableOpacity style={s.edit} onPress={()=>navigation.navigate("NoteForm",{noteId:note.id})}>
        <Text style={s.button}>Chỉnh sửa ghi chú</Text>
      </TouchableOpacity>
      <TouchableOpacity style={s.delete} onPress={()=>Alert.alert("Xóa","Bạn chắc chắn muốn xóa?",[
        {text:"Hủy"},
        {text:"Xóa",style:"destructive",onPress:()=>{onDelete(note.id);navigation.goBack();}}
      ])}>
        <Text style={s.button}>Xóa ghi chú</Text>
      </TouchableOpacity>
    </View>
  );
}
const s=StyleSheet.create({
  container:{flex:1,padding:18},
  card:{backgroundColor:"#fff",padding:20,borderRadius:15},
  title:{fontSize:24,fontWeight:"bold",color:"#14263D"},
  date:{color:"#94A3B8",marginTop:10,fontSize:12},
  line:{height:1,backgroundColor:"#ddd",marginVertical:18},
  content:{fontSize:16,lineHeight:27,color:"#334155"},
  edit:{backgroundColor:"#FF851B",padding:16,borderRadius:12,marginTop:20},
  delete:{backgroundColor:"#DC2626",padding:16,borderRadius:12,marginTop:12},
  button:{color:"#fff",fontWeight:"bold",textAlign:"center"}
});
