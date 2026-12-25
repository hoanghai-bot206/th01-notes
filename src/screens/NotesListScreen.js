import React, { useState } from "react";
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Alert } from "react-native";
import NoteCard from "../components/NoteCard";

export default function NotesListScreen({navigation, notes, onDelete}) {
  const [keyword, setKeyword] = useState("");
  const data = notes.filter(n => (n.title+n.content).toLowerCase().includes(keyword.toLowerCase()));

  return (
    <View style={s.container}>
      <View style={s.banner}>
        <Text style={s.heading}>Xin chào!</Text>
        <Text style={{color:"#ddd"}}>Lưu giữ những ý tưởng của bạn.</Text>
      </View>
      <TextInput style={s.search} placeholder="Tìm kiếm ghi chú..." value={keyword} onChangeText={setKeyword}/>
      <View style={s.row}>
        <Text style={s.section}>Ghi chú ({notes.length})</Text>
        <TouchableOpacity style={s.add} onPress={()=>navigation.navigate("NoteForm")}>
          <Text style={{color:"#fff",fontWeight:"bold"}}>+ Thêm mới</Text>
        </TouchableOpacity>
      </View>
      <FlatList data={data} keyExtractor={n=>n.id}
        renderItem={({item})=><View>
          <NoteCard note={item} onPress={()=>navigation.navigate("NoteDetail",{noteId:item.id})}/>
          <TouchableOpacity onPress={()=>Alert.alert("Xóa ghi chú","Bạn chắc chắn?",[
            {text:"Hủy"},
            {text:"Xóa",style:"destructive",onPress:()=>onDelete(item.id)}
          ])}>
            <Text style={s.delete}>Xóa ghi chú</Text>
          </TouchableOpacity>
        </View>}
        ListEmptyComponent={<Text style={s.empty}>Chưa có ghi chú. Hãy thêm ghi chú mới!</Text>}
      />
    </View>
  );
}

const s=StyleSheet.create({
  container:{flex:1,padding:18},
  banner:{backgroundColor:"#14263D",padding:22,borderRadius:15,marginBottom:18},
  heading:{fontSize:25,fontWeight:"bold",color:"#fff",marginBottom:7},
  search:{backgroundColor:"#fff",padding:14,borderRadius:12,marginBottom:18},
  row:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginBottom:15},
  section:{fontSize:18,fontWeight:"bold",color:"#14263D"},
  add:{backgroundColor:"#FF851B",padding:12,borderRadius:10},
  delete:{color:"#DC2626",textAlign:"right",marginBottom:12},
  empty:{textAlign:"center",marginTop:60,color:"#64748B"}
});
