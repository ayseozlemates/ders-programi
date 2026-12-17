import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { courses } from '../../data/courses';

export default function CourseDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const course = courses.find((item) => String(item.id) === String(id));

  if (!course) {
    return (
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.errorTitle}>Ders Bulunamadı</Text>
          <Text style={styles.errorText}>
            "{id}" koduna sahip bir ders kaydı bulunamadı. Lütfen ders programına geri dönün.
          </Text>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backButtonText}>Ders Programına Dön</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.name}>{course.name}</Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Gün:</Text>
          <Text style={styles.value}>{course.day}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Saat:</Text>
          <Text style={styles.value}>{course.time}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Sınıf:</Text>
          <Text style={styles.value}>{course.classroom}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Öğretim Elemanı:</Text>
          <Text style={styles.value}>{course.instructor}</Text>
        </View>

        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Ders Programına Dön</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
  },
  value: {
    flex: 1,
    textAlign: 'right',
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#B91C1C',
  },
  errorText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#374151',
  },
  backButton: {
    marginTop: 8,
    backgroundColor: '#111827',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});