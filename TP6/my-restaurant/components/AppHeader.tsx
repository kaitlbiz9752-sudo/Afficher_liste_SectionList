import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const AppHeader: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Restaurant</Text>
    </View>
  );
};

export default AppHeader;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F4CE14',
    paddingTop: 50,
    paddingBottom: 16,
  },
  title: {
    textAlign: 'center',
    fontSize: 28,
    fontWeight: 'bold',
    color: 'black',
  },
});
