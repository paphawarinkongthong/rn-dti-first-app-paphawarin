import { StyleSheet, Text, View } from 'react-native'

export default function About() {
  return (
    <View>
      <Text style={styles.about}>about</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    about:{
        color:'purple',
        fontWeight:'bold',
        textAlign:'center',
        fontSize:50,
        marginTop:30
    }
})