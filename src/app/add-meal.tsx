import React,{useMemo,useState} from "react";
import {ScrollView,Text,TextInput,TouchableOpacity,StyleSheet,Alert,View} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {router} from "expo-router";
const KEY="foodprint_meals";
const categories=[{name:"Plant-based",factor:0.7},{name:"Dairy",factor:1.5},{name:"Chicken / poultry",factor:3.5},{name:"Fish",factor:3},{name:"Red meat",factor:6.5},{name:"Other / mixed",factor:2.5}];
export default function AddMealScreen(){
 const [meal,setMeal]=useState("");const [selected,setSelected]=useState(categories[0]);const [servings,setServings]=useState("1");
 const count=Math.max(1,Math.min(20,parseInt(servings,10)||1));const footprint=useMemo(()=>selected.factor*count,[selected,count]);
 async function save(){if(!meal.trim()){Alert.alert("Meal name needed","Enter your meal name.");return}
 const entry={id:String(Date.now()),meal:meal.trim(),category:selected.name,servings:count,footprint,date:new Date().toISOString()};
 try{const raw=await AsyncStorage.getItem(KEY);const prev=raw?JSON.parse(raw):[];await AsyncStorage.setItem(KEY,JSON.stringify([entry,...prev]));router.replace("/history")}catch{Alert.alert("Couldn't save","Please try again.")}}
 return <ScrollView contentContainerStyle={s.page}><Text style={s.title}>Add a meal 🍽️</Text><Text style={s.sub}>Record what you ate and estimate its footprint.</Text>
 <Text style={s.label}>Meal name</Text><TextInput style={s.input} placeholder="e.g. Vegetable pulao" value={meal} onChangeText={setMeal}/>
 <Text style={s.label}>Food category</Text>{categories.map(c=><TouchableOpacity key={c.name} style={[s.cat,selected.name===c.name&&s.selected]} onPress={()=>setSelected(c)}><Text>{c.name}</Text><Text>{selected.name===c.name?"✓":""}</Text></TouchableOpacity>)}
 <Text style={s.label}>Servings</Text><TextInput style={s.input} keyboardType="number-pad" value={servings} onChangeText={setServings}/>
 <View style={s.result}><Text style={s.white}>Estimated footprint</Text><Text style={s.big}>{footprint.toFixed(1)} kg CO₂e</Text><Text style={s.white}>Approximate prototype value</Text></View>
 <TouchableOpacity style={s.button} onPress={save}><Text style={s.buttonText}>Save Meal</Text></TouchableOpacity><TouchableOpacity style={s.back} onPress={()=>router.back()}><Text style={s.green}>Cancel</Text></TouchableOpacity>
 </ScrollView>
}
const s=StyleSheet.create({page:{padding:22,paddingBottom:36},title:{fontSize:28,fontWeight:"800",color:"#286B45",marginTop:18},sub:{color:"#718071",marginBottom:20,marginTop:5},label:{fontSize:16,fontWeight:"700",color:"#263D2D",marginTop:16,marginBottom:9},input:{backgroundColor:"white",padding:15,borderRadius:12,fontSize:16},cat:{backgroundColor:"white",padding:14,borderRadius:12,marginBottom:8,flexDirection:"row",justifyContent:"space-between"},selected:{borderWidth:2,borderColor:"#286B45",backgroundColor:"#E4EFDF"},result:{backgroundColor:"#286B45",padding:22,borderRadius:18,marginTop:24},white:{color:"white"},big:{color:"white",fontSize:29,fontWeight:"800",marginVertical:8},button:{backgroundColor:"#286B45",padding:17,borderRadius:14,alignItems:"center",marginTop:20},buttonText:{color:"white",fontSize:17,fontWeight:"700"},back:{padding:16,alignItems:"center"},green:{color:"#286B45",fontSize:16,fontWeight:"700"}});
