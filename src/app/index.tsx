import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';

export default function IndexScreen({navigation}: any) {
  const router = useRouter(); // เรียกใช้งาน hook

  useEffect(() => {
    const timer = setTimeout(() => {
      // เปลี่ยนจาก navigation.replace เป็น router.replace
      router.replace('/taxi_fare'); 
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        
        <Image 
          source={require('@/assets/taxi.png')} 
          //ปรับขนาดรูปให้เหมาะสมกับรูป
          style={[styles.logo, { width: 150, height: 150 }]} 
          resizeMode="contain"
        />
        <Text style={styles.title}>Taxi Fare Calculator</Text>
        <Text style={styles.subtitle}>คำนวณค่าโดยสารแท็กซี่</Text>
        
        <ActivityIndicator size="large" color="#FFA500" style={styles.loader} />
      </View>

      <View style={styles.developerSection}>
        <Image 
          source={require('@/assets/profile.jpg')} 
          style={styles.profilePic} 
        />
        <Text style={styles.devText}>พัฒนาโดย</Text>
        <Text style={styles.devInfo}>6852D10008 นาย ดลพิษิฐ สุทธิโรจน์รักษา</Text> 
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF8FC',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 40,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#5922f0',
  },
  subtitle: {
    fontSize: 16,
    color: '#5922f0',
    marginTop: 5,
  },
  loader: {
    marginTop: 30,
  },
  developerSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  profilePic: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 10,
  },
  devText: {
    fontSize: 12,
    color: '#555',
  },
  devInfo: {
    fontSize: 12,
    color: '#555',
    fontWeight: 'bold',
  },
});