import type { StackNavigationProp } from "@react-navigation/stack"
import type { RouteProp } from "@react-navigation/native"

export type RootStackParamList = {
  Home: undefined
  Add: undefined
}

export type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, "Home">
export type AddScreenNavigationProp = StackNavigationProp<RootStackParamList, "Add">

export type HomeScreenRouteProp = RouteProp<RootStackParamList, "Home">
export type AddScreenRouteProp = RouteProp<RootStackParamList, "Add">