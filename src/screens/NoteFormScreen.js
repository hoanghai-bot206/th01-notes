import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from "react-native";

export default function NoteFormScreen({route,navigation,notes,onAdd,onUpdate}) {
  const id=route.params?.noteId;
  const old=notes.find(n=>n.id===id);
  const [title,setTitle]=useState(old?.title || "");
  const [content,setContent]=useState(old?.content || "");

  const save=()=>{
    if(!title.trim() || !content.trim()) {
      Alert.alert("Thông báo","Vui lòng nhập đầy đủ tiêu đề và nội dung.");
      return;
    }
    if(old) onUpdate({...old,title:title.trim(),content:content.trim()});
    else onAdd({title:title.trim(),content:content.trim()});
    navigation.goBack();
  };

  return (
    <ScrollView style={s.container}>
      <Text style={s.label}>Tiêu đề</Text>
      <TextInput style={s.input} placeholder="Nhập tiêu đề..." value={title} onChangeText={setTitle}/>
      <Text style={s.label}>Nội dung</Text>
      <TextInput style={[s.input,s.content]} placeholder="Nhập nội dung..." multiline textAlignVertical="top" value={content} onChangeText={setContent}/>
      <TouchableOpacity style={s.save} onPress={save}>
        <Text style={s.button}>{old?"Cập nhật":"Lưu ghi chú"}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={s.cancel} onPress={()=>navigation.goBack()}>
        <Text style={{color:"#64748B"}}>Hủy bỏ</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
const s=StyleSheet.create({
  container:{flex:1,padding:18},
  label:{fontSize:15,fontWeight:"bold",color:"#14263D",marginVertical:12},
  input:{backgroundColor:"#fff",padding:15,borderRadius:12,borderWidth:1,borderColor:"#ddd"},
  content:{height:220},
  save:{backgroundColor:"#FF851B",padding:16,borderRadius:12,marginTop:25},
  button:{color:"#fff",fontWeight:"bold",textAlign:"center"},
  cancel:{alignItems:"center",padding:18}
});
