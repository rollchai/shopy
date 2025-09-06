import React, { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import AllItems from './AllItems'
import Create from './Create'



const HomeScreen = () => {
    const [view, setView] = useState(0)
    const[data,setData]=useState(
        [
    {id:1,name:"wheat",stock:5,unit:"KG" },
    {id:2,name:"Basmati",stock:5,unit:"KG" },
    {id:3,name:"rice",stock:5,unit:"KG" },
    {id:4,name:"rajsthani rice",stock:5,unit:"KG" },
    {id:5,name:"aata",stock:5,unit:"KG" },
    {id:6,name:"ghee",stock:5,unit:"KG" },
    {id:7,name:"apple",stock:5,unit:"KG" },  
        ]
    )
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <View style={styles.buttoncontainer}>

        <Pressable style={[styles.button,view===0?{backgroundColor:"#72C37AFF"}:null]} onPress={()=>setView(0)}>
            <Text style={[styles.textbtn,view===0 ? {color:"white"}:null]}>
                All Items
            </Text>
        </Pressable>
        <Pressable style={[styles.button,view===1?{backgroundColor:"#72C37AFF"}:null]}
        onPress={()=>setView(1)}>
            <Text style={[styles.textbtn,view===1 ? {color:"white"}:null]}>
                Low Stock
            </Text>
        </Pressable>
        <Pressable style={[styles.button,view===2?{backgroundColor:"#72C37AFF"}:null]}
        onPress={()=>setView(2)}>
            <Text style={[styles.textbtn,view===2 ? {color:"white"}:null]}>
                create
            </Text>
        </Pressable>
      </View>
      {view===0 && <AllItems data={data}/>}
      {view===1 && <AllItems data={data.filter((item)=>
        item.stock<20
      )}/>}
      {view===2 && <Create data={data} setData={setData}/>}
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
container:{
    width:"100%",
    height:"100%",
    backgroundColor:"#ffffff",
    padding:"7%"
},
title:{
fontSize:24,
fontWeight:"bold",
color:"#333"  ,
marginBottom:10  

},
buttoncontainer:{
    flexDirection:"row",
    gap:10,
    marginVertical:10
},
button:{
    padding:"2%",
    borderRadius:50,
    borderWidth:0.8,
    borderColor:"#72C37AFF"
},
textbtn:{
    color:"green",
    fontSize:12
}

})