import { Ionicons } from '@expo/vector-icons';
import {View, StyleSheet, TextInput} from 'react-native';
import {useState} from 'react';
import {Colors} from "../constants/theme";


export default function SearchBar() {
    const [searchText, setSearchText] = useState('');


    return(
        <View style={styles.container}>
            <View style={styles.searchBoxOutlineContainer}>
                <Ionicons name="search" size={20} color="#FFF" />
                <TextInput
                    style={styles.textInput}
                    placeholder='Try Searching for "Marathon" or "Resident Evil"'
                    placeholderTextColor={'white'}
                    value={searchText}
                    onChangeText={(text) => setSearchText(text)}
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'flex-start',
        backgroundColor: Colors.surface,
        width: '100%',
        paddingBottom: 12,
    },
    searchBoxOutlineContainer: {
        borderRadius: 25,
        flexDirection: 'row',
        backgroundColor:  Colors.surfaceDark,
        height: 45,
        width: '90%',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginTop:10,
    },
    textInput: {
        flex: 1,
        color: 'white',
        fontSize: 12,
        paddingHorizontal:12
    }
})