import { useState } from 'react';
import { StyleSheet, View, FlatList, Text } from 'react-native';
import { Card, Button, TextInput } from 'react-native-paper';

const BOOKS = [
  {
    id: '1',
    title: 'Harry Potter 1',
    author: 'J.K. Rowling',
    rating: 4,
    pageCount: 800,
    imageUrl: 'https://acdn-us.mitiendanube.com/stores/001/542/126/products/9789878000107-b82c22cfb174dca93016944484618644-1024-1024.jpg',
    available: true,
    summary: 'Un niño huérfano descubre que es un mago y comienza su educación en Hogwarts, enfrentándose a sus primeros desafíos mágicos.',
  },
  {
    id: '2',
    title: 'El Señor de los Anillos',
    author: 'J.R.R. Tolkien',
    rating: 5,
    pageCount: 1200,
    imageUrl: 'https://images.cdn1.buscalibre.com/fit-in/360x360/66/1a/661a3760157941a94cb8db3f5a9d5060.jpg',
    available: true,
    summary: 'Un grupo de héroes emprende un viaje épico para destruir un anillo de poder maligno que amenaza con dominar la Tierra Media.',
  },
  {
    id: '3',
    title: 'Dune',
    author: 'Frank Herbert',
    rating: 3,
    pageCount: 900,
    imageUrl: 'https://images.cdn2.buscalibre.com/fit-in/360x360/0d/73/0d739e6e0e837d7637f97f9aad3639b4.jpg',
    available: true,
    summary: 'En un planeta desértico donde la especia es la sustancia más valiosa del universo, un joven se convierte en el líder de una rebelión que cambiará el destino de todos.',
  },
  {
    id: '4',
    title: '1984',
    author: 'George Orwell',
    rating: 4,
    pageCount: 230,
    imageUrl: 'https://images.cdn1.buscalibre.com/fit-in/360x360/b0/39/b039af065268818b7bd3b0e016f8db65.jpg',
    available: false,
    summary: 'En un mundo gobernado por un régimen totalitario, un hombre lucha contra la vigilancia constante y la manipulación de la verdad.',
  },
];

const SUMMARY_LIMIT = 150;

const BookList = () => {
  const [search, setSearch] = useState('');
  const [expandedBooks, setExpandedBooks] = useState({});

  const toggleSummary = (id) => {
    setExpandedBooks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredBooks = BOOKS.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  const renderBook = ({ item }) => {
    const isExpanded = expandedBooks[item.id];
    const summary =
      isExpanded || item.summary.length <= SUMMARY_LIMIT
        ? item.summary
        : item.summary.slice(0, SUMMARY_LIMIT) + '...';

    return (
      <Card style={styles.card}>
        <Card.Cover source={{ uri: item.imageUrl }} />
        <Card.Title title={item.title} subtitle={item.author} />
        <Card.Content>
          <Card.Content><Text>{summary}</Text></Card.Content>
        </Card.Content>
        <Card.Actions>
          <Button mode='outlined' onPress={() => toggleSummary(item.id)}>
            {isExpanded ? 'Ocultar resumen' : 'Ver resumen'}
          </Button>
          <Button
            mode='contained'
            buttonColor={item.available ? '#177F10FF' : '#999'}
            onPress={() => {}}
          >
            {item.available ? 'Reservar libro' : 'No disponible'}
          </Button>
        </Card.Actions>
      </Card>
    );
  };

  return (
    <View style={styles.container}>
      <TextInput
        label='Buscar...'
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
        mode='outlined'
      />
      <FlatList
        data={filteredBooks}
        renderItem={renderBook}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

export default BookList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  searchInput: {
    marginBottom: 16,
  },
  card: {
    marginBottom: 16,
  },
});