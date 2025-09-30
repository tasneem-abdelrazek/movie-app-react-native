import { Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from '@expo/vector-icons';

export default function MovieCard({ movie, navigation }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("Movie Details", { movieId: movie.id })}
    >
      <Image
        style={styles.image}
        source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
      />
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.8)"]}
        style={styles.gradient}
      >
        <Text style={styles.title}>{movie.title}</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Movie Details", { movieId: movie.id })}
        >
          <Ionicons name="information-circle-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Details</Text>
        </TouchableOpacity>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 10,
    marginHorizontal: 15,
    borderRadius: 15,
    overflow: "hidden",
    elevation: 5,
  },
  image: { height: 300, width: "100%" },
  gradient: { position: "absolute", bottom: 0, width: "100%", padding: 15 },
  title: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  button: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    backgroundColor: "#f5a623",
    alignSelf: "flex-start",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  buttonText: { color: "#fff", marginLeft: 5, fontWeight: "bold" },
});
