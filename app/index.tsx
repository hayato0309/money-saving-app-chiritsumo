import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Text } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Home() {
  const [count, setCount] = useState(0);

  // 起動時に保存した値を読み込み
  useEffect(() => {
    const loadCount = async () => {
      try {
        const value = await AsyncStorage.getItem('count');
        if (value !== null) setCount(parseInt(value, 10));
      } catch (e) {
        console.error('読み込みエラー', e);
      }
    };
    loadCount();
  }, []);

  // カウントを増やして保存
  const increment = async () => {
    try {
      const newCount = count + 1;
      setCount(newCount);
      await AsyncStorage.setItem('count', newCount.toString());
    } catch (e) {
      console.error('保存エラー', e);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Count: {count}</Text>
      <Button mode="contained" onPress={increment}>
        Increment
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 18,
    marginBottom: 16,
  },
});
