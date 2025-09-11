import { Text, Pressable, TouchableOpacity } from "react-native"
import { MaterialIcons } from "@expo/vector-icons"
import { colors } from "@/styles/colors"
import { styles } from "./styles"
import { View } from "react-native"

type Props = {
    name: string
    url: string
    onDetails: () => void
}

export function Link(props: Props){
    return(
        <View style={styles.container}>
            <View style={styles.details}>
                <Text style={styles.name} numberOfLines={1}>
                    {props.name}
                </Text>
                <Text style={styles.url} numberOfLines={1}>
                    {props.url}
                </Text>
            </View>
            <TouchableOpacity onPress={props.onDetails}>
                <MaterialIcons name="more-horiz" size={20} color={colors.gray[400]}/>
            </TouchableOpacity>
        </View>
    )
}