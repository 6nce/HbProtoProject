import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {Genre} from "../types";
import {Colors} from "../constants/theme";

interface GenreRowProps {
    genres: Genre[];
}

export default function GenreRow({genres}: GenreRowProps) {

    return(
        <View style={styles.container}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollContainer} contentContainerStyle={styles.contentContainer}>
                {genres && genres.map((genre) => (
                    <View key={genre.id} style={styles.genreButton}>
                        <Text style={styles.genreText}>{genre.name}</Text>
                    </View>
                ))}
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    scrollContainer: {
        paddingHorizontal: 16,
        backgroundColor: Colors.surface,
    },
    container:{
        alignItems: 'center',
        justifyContent: 'flex-start',
        backgroundColor: Colors.surface,
        width: '100%',
        paddingBottom: 12,
    },
    genreButton: {
        backgroundColor:  Colors.surfaceDark,
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight:4
    },
    genreText: {
        color: Colors.textPrimary,
        fontSize: 10,
    },
    contentContainer: {
        alignSelf: 'center',
    }
})
