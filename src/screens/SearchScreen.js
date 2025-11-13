// src/screens/SearchScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, TouchableOpacity } from 'react-native';

const SCREENS = [
  { id: '1', name: 'Home' },
  { id: '2', name: 'Details' },
  { id: '3', name: 'Profile' },
  { id: '4', name: 'Settings' },
];

const SearchScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredScreens, setFilteredScreens] = useState(SCREENS);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query) {
      const newData = SCREENS.filter((screen) => {
        const screenData = screen.name ? screen.name.toUpperCase() : ''.toUpperCase();
        const textData = query.toUpperCase();
        return screenData.indexOf(textData) > -1;
      });
      setFilteredScreens(newData);
    } else {
      setFilteredScreens(SCREENS);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => navigation.navigate(item.name)}>
      <View style={styles.item}>
        <Text style={styles.itemText}>{item.name}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search for a screen..."
        value={searchQuery}
        onChangeText={handleSearch}
      />
      <FlatList
        data={filteredScreens}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        style={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f7',
    padding: 20,
  },
  searchInput: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  list: {
    flex: 1,
  },
  item: {
    backgroundColor: '#fff',
    padding: 20,
    marginVertical: 8,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#eee',
  },
  itemText: {
    fontSize: 18,
  },
});

export default SearchScreen;
