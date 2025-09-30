import { useEffect, useState } from "react";
import { View, FlatList, ActivityIndicator } from "react-native";
import axios from "axios";
import MovieCard from "./MovieCard";

const API_KEY = "aa6fc65fcedb7431af3ac2fbe6484cd0";
const BASE_URL = "https://api.themoviedb.org/3";

export default function MovieListScreen({ navigation }) {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`
      );
      setMovies(prev => [...prev, ...response.data.results]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMovies(); }, [page]);

  return (
    <View style={{ flex: 1, backgroundColor: "#111" }}>
      <FlatList
        data={movies}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <MovieCard movie={item} navigation={navigation} />
        )}
        onEndReached={() => setPage(prev => prev + 1)}
        onEndReachedThreshold={0.5}
        ListFooterComponent={loading ? <ActivityIndicator size="large" color="#fff" /> : null}
      />
    </View>
  );
}
