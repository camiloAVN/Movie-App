import {
  View,
  Text,
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient'
import { useMovies } from '@/presentation/hooks/useMovies';
import MainSlideshow from '@/presentation/components/movies/MainSlideshow';
import MovieHorizontalList from '@/presentation/components/movies/MovieHorizontalList';

const HomeScreen = () => {
  const safeArea = useSafeAreaInsets();
  const { nowPlayingQuery, popularQuery, upcomingQuery, topRatedQuery } =
    useMovies();

  if (nowPlayingQuery.isLoading) {
    return (
      <View className="justify-center items-center flex-1">
        <ActivityIndicator color="purple" size={40} />
      </View>
    );
  }

  return (
    <ScrollView>
      <LinearGradient
        // Colores del gradiente
        colors={['#DAE3E1', '#DAE3E1', '#FC3C19']}
        // Puntos de inicio y fin del gradiente
        // [x, y] donde 0,0 es la esquina superior izquierda
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className='mt-2 pb-10'
      >
        <View 
        className="mt-2 pb-10" 
        style={{ paddingTop: safeArea.top }}>
          <Text className="text-3xl font-bold px-4 mb-2">MoviesApp</Text>

          {/* Carousel de imágenes */}
          <MainSlideshow movies={nowPlayingQuery.data ?? []} />

          {/*  Popular */}
          <MovieHorizontalList
            title="Populares"
            movies={popularQuery.data ?? []}
            className="mb-5"
          />

          {/*  Top Rated */}
          <MovieHorizontalList
            title="Mejor Calificadas"
            movies={topRatedQuery.data?.pages.flat() ?? []}
            className="mb-5"
            loadNextPage={topRatedQuery.fetchNextPage}
          />

          {/*  Próximamente */}
          <MovieHorizontalList
            title="Próximamente"
            movies={upcomingQuery.data ?? []}
            className="mb-5"
          />

          <MovieHorizontalList
            movies={upcomingQuery.data ?? []}
            className="mb-5"
          />
        </View>


      </LinearGradient>
    </ScrollView>
  );
};
export default HomeScreen;
