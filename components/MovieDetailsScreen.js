import { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";

const API_KEY = "aa6fc65fcedb7431af3ac2fbe6484cd0";
const BASE_URL = "https://api.themoviedb.org/3";

export default function MovieDetailsScreen({ route }) {
  const movieId = route?.params?.movieId;
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    if (movieId) {
      axios.get(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`)
        .then(res => setMovie(res.data))
        .catch(err => console.error(err));
    }
  }, [movieId]);

  if (!movie) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <ScrollView style={styles.container}>
      <Image
        style={styles.image}
        source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
      />
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.8)"]}
        style={styles.gradient}
      >
        <Text style={styles.title}>{movie.title}</Text>
      </LinearGradient>
      <View style={styles.infoContainer}>
        <Text style={styles.info}>Release Date: {movie.release_date}</Text>
        <Text style={styles.info}>Rating: {movie.vote_average}</Text>
        <Text style={styles.overview}>{movie.overview}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111" },
  image: { width: "100%", height: 400 },
  gradient: { width: "100%", padding: 20 },
  title: { color: "#fff", fontSize: 28, fontWeight: "bold" },
  infoContainer: { padding: 15 },
  info: { color: "#fff", fontSize: 16, marginVertical: 5 },
  overview: { color: "#ddd", fontSize: 16, marginTop: 10, lineHeight: 22 },
});
