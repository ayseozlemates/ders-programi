import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function CourseCard({ course, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}
    >
      <View style={styles.topRow}>
        <Text style={styles.name}>{course.name}</Text>
        <Text style={styles.classroom}>{course.classroom}</Text>
      </View>

      <View style={styles.bottomRow}>
        <Text style={styles.meta}>
          {course.day} • {course.time}
        </Text>
        <Text style={styles.instructor}>{course.instructor}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 10,
  },
  cardPressed: {
    opacity: 0.85,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  classroom: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1D4ED8',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  meta: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  instructor: {
    flex: 1,
    textAlign: 'right',
    fontSize: 13,
    color: '#6B7280',
  },
});