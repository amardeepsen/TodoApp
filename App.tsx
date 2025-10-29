import { View, Text } from 'react-native'
import React from 'react'
import HomeScreen from './src/screens/HomeScreen'

const App = () => {
  return (
    <View style={{flex:1,backgroundColor:"grey"}}>
      <HomeScreen />
    </View>
  )
}

export default App