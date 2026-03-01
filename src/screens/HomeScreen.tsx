import {View, Text, StyleSheet} from 'react-native';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import { Colors } from '../constants/theme';
import GenreRow from "../components/GenreRow";
import {GENRES} from "../constants/genres";
import ChoiceSectionScroll from "../components/ChoiceSectionScroll";
import {TESTGAMES} from "../constants/testProducts";


export default function HomeScreen() {
    return (
        <View style={styles.container}>
            <Header />
            <SearchBar />
            <GenreRow genres={GENRES} />
            <ChoiceSectionScroll steamGames={TESTGAMES}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
        backgroundColor: Colors.background,
    }
})