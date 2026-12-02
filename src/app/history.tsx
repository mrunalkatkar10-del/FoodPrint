import React,{useCallback,useState} from "react";
import {ScrollView,Text,View,TouchableOpacity,StyleSheet,Alert} from "react-native";
import {useFocusEffect,router} from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
type Meal={id:string;meal:string;category:string;servings:number;footprint:number;date:string};const KEY="foodprint_meals";
export default function HistoryScreen(){
 const [meals,setMeals]=useState<Meal[]>([]);
 const load=useCallback(async()=>{try{const raw=await AsyncStorage.getItem(KEY);setMeals(raw?JSON.parse(raw):[])}catch{setMeals([])}},[]);
 useFocusEffect(useCallback(()=>{load()},[load]));
 const total=meals.reduce((a,m)=>a+m.footprint,0);
 function clear(){Alert.alert("Clear history?","This removes saved meals from this device.",[{text:"Cancel",style:"cancel"},{text:"Clear",style:"destructive",onPress:async()=>{await AsyncStorage.removeItem(KEY);setMeals([])}}])}
 return <ScrollView contentContainerStyle={s.page}><Text style={s.title}>Meal history 📋</Text>
 <View style={s.summary}><Text style={s.white}>All logged meals</Text><Text style={s.big}>{total.toFixed(1)} kg CO₂e</Text><Text style={s.white}>{meals.length} meal entries</Text></View>
 {meals.length===0?<View style={s.empty}><Text style={s.emoji}>🥗</Text><Text style={s.emptyTitle}>No meals yet</Text><Text style={s.gray}>Add your first meal to start tracking.</Text></View>:meals.map(m=><View key={m.id} style={s.card}><View style={s.row}><Text style={s.meal}>{m.meal}</Text><Text style={s.green}>{m.footprint.toFixed(1)} kg</Text></View><Text style={s.gray}>{m.category} · {m.servings} serving(s)</Text><Text style={s.date}>{new Date(m.date).toLocaleString()}</Text></View>)}
 <TouchableOpacity style={s.button} onPress={()=>router.push("/add-meal")}><Text style={s.buttonText}>＋ Add another meal</Text></TouchableOpacity>
 {meals.length>0&&<TouchableOpacity style={s.clear} onPress={clear}><Text style={s.red}>Clear meal history</Text></TouchableOpacity>}
 <TouchableOpacity style={s.back} onPress={()=>router.replace("/")}><Text style={s.green}>Back to Home</Text></TouchableOpacity>
 <Text style={s.note}>Carbon values are illustrative estimates, not a certified environmental assessment.</Text></ScrollView>
}
const s=StyleSheet.create({page:{padding:22,paddingBottom:36},title:{fontSize:28,fontWeight:"800",color:"#286B45",marginTop:18,marginBottom:20},summary:{backgroundColor:"#286B45",padding:22,borderRadius:18,marginBottom:22},white:{color:"white"},big:{color:"white",fontSize:29,fontWeight:"800",marginVertical:8},empty:{backgroundColor:"white",padding:25,borderRadius:16,alignItems:"center"},emoji:{fontSize:36},emptyTitle:{color:"#263D2D",fontSize:18,fontWeight:"800",marginTop:10},gray:{color:"#718071",marginTop:6},card:{backgroundColor:"white",padding:17,borderRadius:15,marginBottom:12},row:{flexDirection:"row",justifyContent:"space-between",gap:10},meal:{flex:1,color:"#263D2D",fontSize:17,fontWeight:"800"},green:{color:"#286B45",fontWeight:"800"},date:{color:"#9AA39A",fontSize:11,marginTop:5},button:{backgroundColor:"#286B45",padding:17,borderRadius:14,alignItems:"center",marginTop:20},buttonText:{color:"white",fontSize:17,fontWeight:"700"},clear:{padding:15,alignItems:"center"},red:{color:"#B23A3A",fontWeight:"700"},back:{padding:14,alignItems:"center"},note:{color:"#829082",fontSize:11,textAlign:"center",marginTop:10}});
