import { Stack } from "expo-router";

export default function Rootlayout() {
  return (
    <Stack>
        <Stack.Screen 
            name="index" 
            options={{
                title:'INDEX',
                headerTitleAlign:'center',
                headerTitleStyle:{
                    color:'#e6ff42ff'
                },
                headerStyle:{
                    backgroundColor:'#0ca8c3ff'
                },
            }}
        />
        <Stack.Screen name="layout" options={{title:'LAYOUT'}}/>
        <Stack.Screen name="contact" options={{title:'CONTACT'}}/>
    </Stack>
  )
}
