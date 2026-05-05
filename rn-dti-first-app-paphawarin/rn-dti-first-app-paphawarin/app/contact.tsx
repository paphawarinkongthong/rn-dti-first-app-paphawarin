import { StyleSheet, Text, View } from 'react-native'

export default function Contact() {
  return (
    <View>
      <Text style={styles.contact}>contact</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    contact:{
        color:'purple',
        fontWeight:'bold',
        textAlign:'center',
        fontSize:50,
        marginTop:30
    }
})