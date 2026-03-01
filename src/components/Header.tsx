import {View, Text, StyleSheet, Image} from 'react-native';
import HumbleLogo from '../../assets/HumbleLogoWhite.png'
import charityLogo from '../../assets/charityLogo.png'


export default function Header() {
    return (
        <View style={styles.headerContainer}>
            <View style={styles.brandContainer}>
                <View style={styles.logoContainer}>
                    <Image source={HumbleLogo} style={styles.humbleLogo} />
                </View>
                <View style={styles.charityContainer}>
                    <View style={styles.charityInner}>
                        <Text style={styles.charityText}>Featured Charity:</Text>
                        <View style={styles.charityLogoContainer}>
                            <Image source={charityLogo} style={styles.charityLogo} />
                        </View>
                    </View>
                </View>
            </View>
            <Text style={styles.welcomeText}>Hello There!</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    headerContainer: {
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        backgroundColor: '#34363F',

    },
    brandContainer: {
        paddingTop: 16,
        paddingHorizontal: 16,
        justifyContent: 'space-between',
        flexDirection: 'row',
        alignItems: 'center',
    },
    logoContainer: {
        flex: 1,
    },
    charityContainer: {
        flex: 1,
        alignItems: 'flex-end',
    },
    charityLogoContainer: {
        backgroundColor: '#25272D',
        borderRadius: 20,
        padding: 6,
        paddingTop: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    charityText:{
        fontSize: 8,
        textAlign: 'center',
        paddingBottom:2,
        color: 'white'
    },
    humbleLogo: {
        width: 100,
        height:undefined,
        aspectRatio: 3.4,
        resizeMode: 'contain',
    },
    charityLogo:{
        width: 75,
        padding:2,
        height:undefined,
        aspectRatio: 4.27,
        resizeMode: 'contain',
    },
    charityInner: {
        alignItems: 'center',
    },
    welcomeText:{
        fontSize: 20,
        fontWeight: "bold",
        marginLeft: 20,
        marginTop: 14,
        color: 'white'
    }

})