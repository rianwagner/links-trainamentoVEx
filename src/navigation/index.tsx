import { NavigationContainer } from "@react-navigation/native"
import { createStackNavigator } from "@react-navigation/stack"
import { colors } from "@/styles/colors"
import Home from "@/app/index"
import Add from "@/app/add"

export type RootStackParamList = {
  Home: undefined
  Add: undefined
}

const Stack = createStackNavigator<RootStackParamList>()

export function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: colors.gray[950] },
          animation: "none"
        }}
      >
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Add" component={Add} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}