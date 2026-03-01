import {Text, View, StyleSheet, ScrollView, Image} from 'react-native';
import {Colors} from "../constants/theme";
import {TESTGAMES} from "../constants/testProducts";
import {SteamGame} from "../types";


interface testGames {
    steamGames: SteamGame[];
}


export default function ChoiceSectionScroll({steamGames}: testGames){
    return(
        <View style={styles.container}>
            <Text style={styles.headerText}>This Month's Choice</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollContainer}>
                    {steamGames && steamGames.map((steamGame) => (
                        <View  key={steamGame.id} style={styles.gameContainer}>
                            <View style={styles.gameTextContainer}>
                                <Text style={styles.gameText}>{steamGame.name}</Text>
                                <Text style={styles.gameText}>{steamGame.description}</Text>
                                <Text style={styles.gameText}>{steamGame.price}</Text>
                            </View>
                            <View style={styles.gameImageContainer}>
                                <Image source={{ uri: steamGame.productImage}} style={styles.gameImage} />
                            </View>
                        </View>
                    ))}
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginTop:16,
        height: '25%',
        paddingBottom:20,
    },
    scrollContainer: {
        paddingHorizontal: 16,
    },
    gameContainer: {
        flexDirection:'row',
        backgroundColor: Colors.surfaceDark,
        marginRight:16,
        paddingLeft:8,
        height: '100%',
        width: '15%'
    },
    gameTextContainer:{
        flexDirection:'column',
        width:'60%',
        backgroundColor: 'red',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    gameText:{
        width: '100%',
        fontSize:8,
    },
    gameImageContainer:{
        width: "40%",
        justifyContent: 'center',
        alignItems: 'center',
        padding:2
    },
    gameImage:{
        width: '100%',
        height: '100%',
        justifyContent: "center",
        alignItems: "center"
    },
    headerText: {
        color: Colors.textPrimary,
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'left',
        paddingHorizontal:16,
    },
})
