import { StyleSheet, Text, View, FlatList, Pressable } from 'react-native';

const ReadingList = ({ readings, onDelete }) => {
  const renderReadingItem = (itemData) => (
    <View style={styles.readingContainer}>
      <Pressable
        onPress={() => onDelete(itemData.item.id)}
        style={styles.readingItem}
        android_ripple={{ color: '#A64A08' }}
      >
        <Text style={styles.readingText}>{itemData.item.text}</Text>
      </Pressable>
    </View>
  );

  return (
    <FlatList
      data={readings}
      renderItem={renderReadingItem}
      keyExtractor={(item) => item.id}
    />
  );
};

const styles = StyleSheet.create({
  readingContainer: {
    overflow: 'hidden',
    borderRadius: 6,
  },
  readingItem: {
    margin: 12,
    padding: 8,
    borderRadius: 6,
    backgroundColor: '#206B21FF',
  },
  readingText: {
    color: '#FFF',
  },
});

export default ReadingList;