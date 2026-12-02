import React, {useCallback,useState} from "react";
import {ScrollView,Text,View,TouchableOpacity,StyleSheet} from "react-native";
import {router,useFocusEffect} from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
type Meal={id:string;meal:string;category:string;servings:number;footprint:number;date:string};
const KEY="foodprint_meals";
const isToday=(s:string)=>{const d=new Date(s),n=new Date();return d.toDateString()===n.toDateString()};
export default function HomeScreen(){
 const [meals,setMeals]=useState<Meal[]>([]);
 const load=useCallback(async()=>{try{const s=await AsyncStorage.getItem(KEY);setMeals(s?JSON.parse(s):[])}catch{setMeals([])}},[]);
 useFocusEffect(useCallback(()=>{load()},[load]));
 const today=meals.filter(m=>isToday(m.date)).reduce((a,m)=>a+m.footprint,0);
 const total=meals.reduce((a,m)=>a+m.footprint,0);
 return <ScrollView contentContainerStyle={s.page}>
  <Text style={s.logo}>🌱 FoodPrint</Text><Text style={s.sub}>Eat better. Live greener.</Text>
  <View style={s.hero}><Text style={s.white}>Today's carbon footprint</Text><Text style={s.big}>{today.toFixed(1)} kg</Text><Text style={s.white}>CO₂e · {meals.filter(m=>isToday(m.date)).length} meals today</Text></View>
  <View style={s.row}><View style={s.stat}><Text style={s.statNum}>{meals.length}</Text><Text>Meals logged</Text></View><View style={s.stat}><Text style={s.statNum}>{total.toFixed(1)}</Text><Text>Total kg CO₂e</Text></View></View>
  <Text style={s.heading}>Your food journey</Text>
  <TouchableOpacity style={s.button} onPress={()=>router.push("/add-meal")}><Text style={s.buttonText}>＋ Add a Meal</Text></TouchableOpacity>
  <TouchableOpacity style={s.secondary} onPress={()=>router.push("/history")}><Text style={s.secondaryText}>View Meal History</Text></TouchableOpacity>
  <View style={s.tip}><Text style={s.tipTitle}>🌿 Eco tip</Text><Text>Try adding a variety of plant-based meals to your weekly menu.</Text></View>
  <Text style={s.note}>Footprint values are approximate prototype estimates.</Text>
 </ScrollView>
}
const s=StyleSheet.create({page:{padding:22,paddingBottom:40},logo:{fontSize:30,fontWeight:"800",color:"#286B45",marginTop:20},sub:{color:"#718071",fontSize:16,marginBottom:24},hero:{backgroundColor:"#286B45",padding:24,borderRadius:22,marginBottom:16},white:{color:"white"},big:{color:"white",fontSize:42,fontWeight:"800",marginVertical:8},row:{flexDirection:"row",gap:12,marginBottom:28},stat:{flex:1,backgroundColor:"white",padding:16,borderRadius:16},statNum:{fontSize:24,fontWeight:"800",color:"#286B45"},heading:{fontSize:22,fontWeight:"800",color:"#263D2D",marginBottom:16},button:{backgroundColor:"#286B45",padding:17,borderRadius:15,alignItems:"center",marginBottom:12},buttonText:{color:"white",fontSize:17,fontWeight:"700"},secondary:{backgroundColor:"white",padding:17,borderRadius:15,alignItems:"center"},secondaryText:{color:"#286B45",fontSize:17,fontWeight:"700"},tip:{backgroundColor:"#E4EFDF",padding:20,borderRadius:18,marginTop:28},tipTitle:{fontSize:18,fontWeight:"800",color:"#286B45",marginBottom:8},note:{color:"#829082",fontSize:11,textAlign:"center",marginTop:20}});
