import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';
import CourseCard from '../components/CourseCard';
import { courses } from '../data/courses';

export default function CourseListScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <CourseCard
            course={item}
            onPress={() => router.push(`/ders/${item.id}`)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  listContent: {
    padding: 16,
  },
});