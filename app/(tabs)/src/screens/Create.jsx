// import { useState } from 'react'
// import { Pressable, StyleSheet, Text, TextInput, View,FlatList } from 'react-native'


// const Create = ({data,setData}) => {
//   const [itemname, setItemName] = useState('')
//   const [stock, setStock] = useState('')
// const[edit,setEdit]=useState(false)
// const [editItemid,seteditItemid]=useState(null)
//   const handlerAddItems=()=>{
//     const newItem={
//       id:Date.now(),
//       name:itemname,
//       stock:stock
//     }
//     setData([...data,newItem])
//     setItemName('')
//     setStock('')
//     setEdit(false)
//   }

//    const deleteItemHandler=(id)=>{
// setData(data.filter((item)=>
// item.id!==id))
//    }
//    const edithandler=(item)=>{
//     setEdit(true)
// setItemName(item.name);
// seteditItemid(item.id)
//    }
//    const updateHandler=()=>{
//      setData(data.map((item)=>
//     item.id===editItemid ? {...item,name:itemname,stock:stock}:item))
//    }
//   return (
//     <View style={styles.container}>
//       <TextInput 
//       placeholder="Enter an item name"
//       placeholderTextColor={"#999"}
//       style={styles.input}
//       value={itemname}
//       onChangeText={(item)=>
//         setItemName(item)
//       }/>
//       <TextInput 
//       placeholder="Enter stock amount..."
//       placeholderTextColor={"#999"}
//       style={styles.input}
//       value={stock}
//       onChangeText={(item)=>
//         setStock(item)
//       }/>
//      <Pressable style={styles.button} onPress={()=>edit?updateHandler ():handlerAddItems()}>
//       <Text style={styles.btnText}>
//         { edit ?' EDIT ITEM IN STOCK':'ADD ITEM IN STOCKS'}
//       </Text>
//      </Pressable>
//         <View style={{marginTop:10}}>
//         <View style={styles.headingContainer}>
//           <Text style={styles.headingText}>All Items in the stack</Text>
    
//         </View>
//       <FlatList
//       data={data}
//       keyExtractor={(item)=>item.id}
//       renderItem={({item})=>(
//         <View style={[styles.itemcontainer,{backgroundColor: item.stock<20 ? "#FFCCCC":"#D7F68FFF"}]}>
//           <Text style={styles.itemtext}>{item.name}</Text>

//           <View style={{flexDirection:'row',gap:20}}>
//                       <Text style={styles.itemtext}>{item.stock}</Text> 
//  <Pressable onPress={()=>edithandler(item)}><Text style={styles.itemtext}>Edit</Text></Pressable>
//          <Pressable onPress={()=>deleteItemHandler(item.id)}>
//             <Text style={styles.itemtext}>Delete</Text></Pressable>
//           </View>
//           </View>
        
    
//       )}
//       contentContainerStyle={{gap:10}}/>
//         </View>
//     </View>
//   )
// }

// export default Create

// const styles = StyleSheet.create({
//   container:{
//     paddingVertical:"4%",
// gap:10
//   },
//   input:{
//     borderWidth:1.5,
//     borderColor:"#D7F68FFF",
//     paddingHorizontal:15,
//     paddingVertical:10,
//     borderRadius:7
//   },
//   button:{
//     paddingHorizontal:15,
//     paddingVertical:10,
//     borderRadius:7,
//     backgroundColor:"#CABFEEFF",
//     justifyContent:"center",
//     alignItems:"center"
//   },
//   btnText:{
// color:"white",
// fontWeight:"bold",
// fontsize:15
//   },
//     headingContainer:{
//     flexDirection:"row",
//     justifyContent:"space-between",
//     paddingHorizontal:15,
//     paddingVertical:10
//   },
//   headingText:{
//     fontWeight:"500",
//     fontSize:14,
//     marginVertical:10
//   },
//   itemcontainer:{
//   flexDirection:"row",
//     justifyContent:"space-between",
//     paddingHorizontal:15,
// paddingVertical:10,
// borderRadius:7
//   },
//   itemtext:{
//     fontWeight:"500",
//     fontSize:14
//   }
// })

import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState } from 'react'
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'

const Create = ({ data, setData }) => {
  const [itemname, setItemName] = useState('')
  const [stock, setStock] = useState('')
  const [edit, setEdit] = useState(false)
  const [editItemid, seteditItemid] = useState(null)

  // 🔹 Load saved items when app starts
  useEffect(() => {
    const loadItems = async () => {
      try {
        const saved = await AsyncStorage.getItem('items')
        if (saved) {
          setData(JSON.parse(saved))
        }
      } catch (err) {
        console.log('Error loading items:', err)
      }
    }
    loadItems()
  }, [])

  // 🔹 Save items whenever data changes
  useEffect(() => {
    AsyncStorage.setItem('items', JSON.stringify(data))
  }, [data])

  const handlerAddItems = () => {
    const newItem = {
      id: Date.now().toString(), // make sure it's a string for FlatList keyExtractor
      name: itemname,
      stock: stock
    }
    setData([...data, newItem])
    setItemName('')
    setStock('')
    setEdit(false)
  }

  const deleteItemHandler = (id) => {
    setData(data.filter((item) => item.id !== id))
  }

  const edithandler = (item) => {
    setEdit(true)
    setItemName(item.name)
    setStock(item.stock.toString())
    seteditItemid(item.id)
  }

  const updateHandler = () => {
    setData(
      data.map((item) =>
        item.id === editItemid ? { ...item, name: itemname, stock: stock } : item
      )
    )
    setItemName('')
    setStock('')
    setEdit(false)
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter an item name"
        placeholderTextColor={"#999"}
        style={styles.input}
        value={itemname}
        onChangeText={(item) => setItemName(item)}
      />
      <TextInput
        placeholder="Enter stock amount..."
        placeholderTextColor={"#999"}
        style={styles.input}
        value={stock}
        onChangeText={(item) => setStock(item)}
        keyboardType="numeric"
      />
      <Pressable
        style={styles.button}
        onPress={() => (edit ? updateHandler() : handlerAddItems())}
      >
        <Text style={styles.btnText}>
          {edit ? 'EDIT ITEM IN STOCK' : 'ADD ITEM IN STOCKS'}
        </Text>
      </Pressable>

      <View style={{ marginTop: 10 }}>
        <View style={styles.headingContainer}>
          <Text style={styles.headingText}>All Items in the stack</Text>
        </View>

        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View
              style={[
                styles.itemcontainer,
                { backgroundColor: item.stock < 20 ? "#FFCCCC" : "#D7F68FFF" }
              ]}
            >
              <Text style={styles.itemtext}>{item.name}</Text>
              <View style={{ flexDirection: 'row', gap: 20 }}>
                <Text style={styles.itemtext}>{item.stock}</Text>
                <Pressable onPress={() => edithandler(item)}>
                  <Text style={styles.itemtext}>Edit</Text>
                </Pressable>
                <Pressable onPress={() => deleteItemHandler(item.id)}>
                  <Text style={styles.itemtext}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
          contentContainerStyle={{ gap: 10 }}
        />
      </View>
    </View>
  )
}

export default Create

const styles = StyleSheet.create({
  container: {
    paddingVertical: "4%",
    gap: 10
  },
  input: {
    borderWidth: 1.5,
    borderColor: "#D7F68FFF",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7
  },
  button: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
    backgroundColor: "#CABFEEFF",
    justifyContent: "center",
    alignItems: "center"
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 15
  },
  headingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10
  },
  headingText: {
    fontWeight: "500",
    fontSize: 14,
    marginVertical: 10
  },
  itemcontainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7
  },
  itemtext: {
    fontWeight: "500",
    fontSize: 14
  }
})
