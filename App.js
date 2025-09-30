import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MovieListScreen from "./components/MovieListScreen";
import MovieDetailsScreen from "./components/MovieDetailsScreen";

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

function MoviesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Movies List" component={MovieListScreen} />
      <Stack.Screen name="Movie Details" component={MovieDetailsScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator>
        <Drawer.Screen name="Movies" component={MoviesStack} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
