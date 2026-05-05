import { Link } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'

export default function Index() {
  return (
    <View>
      <Text style={styles.xx}>Welcome to SAU</Text>
      <Text style={styles.yy}>Hello</Text>
      <Link href={'/about'} style={styles.ll}> ไปหน้า About</Link>
      <Link href={'/contact'} style={styles.ll}> ไปหน้า Contact</Link>
    </View>
  )
}

const styles = StyleSheet.create({
    xx:{
        display:'flex',
        color:'blue',
        fontWeight:'bold',
        textAlign:'center',
        fontSize: 20,
        marginTop: 50        
    },
    yy:{
        marginTop: 10,
        color:'green',
        fontWeight:'bold',
        textAlign:'center',
        fontSize: 15,
    },
    ll:{
        backgroundColor:'#ff6666',
        padding:5,
        margin:10,
        borderRadius:3,
        textAlign:'center'
    }
})