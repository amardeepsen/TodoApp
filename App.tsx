import { View, Text } from 'react-native'
import React from 'react'
import HomeScreen from './src/screens/HomeScreen'
import PostsScreen from './src/screens/PostScreen'

const App = () => {
  return (
    <View style={{flex:1,backgroundColor:"grey"}}>
      {/* <HomeScreen /> */}
      <PostsScreen />
    </View>
  )
}

export default App