import React, { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function TaxiFareScreen() {
  const [distance, setDistance] = useState<string>('');
  const [time, setTime] = useState<string>('');
  const [fare, setFare] = useState<number>(0);

  // ฟังก์ชันคำนวณค่าโดยสารตามโจทย์
  const calculateFare = () => {
    // Validate UI (เช็คค่าว่าง)
    if (!distance || distance.trim() === '') {
      Alert.alert('แจ้งเตือน', 'กรุณากรอกระยะทาง');
      return;
    }
    if (!time || time.trim() === '') {
      Alert.alert('แจ้งเตือน', 'กรุณากรอกเวลารถติด หากไม่มีให้กรอก 0');
      return;
    }

    const dist = parseFloat(distance);
    const trafficTime = parseFloat(time);

    // Validate ตัวเลข
    if (isNaN(dist) || dist < 0 || isNaN(trafficTime) || trafficTime < 0) {
      Alert.alert('ข้อผิดพลาด', 'กรุณากรอกข้อมูลเป็นตัวเลขที่ถูกต้อง');
      return;
    }

    let totalFare = 0;

    // คำนวณตามระยะทาง (อัตราก้าวหน้า)
    if (dist > 0) {
      totalFare += 35; // 1 กิโลเมตรแรก
    }
    if (dist > 1) {
      const km = Math.min(dist, 10) - 1;
      totalFare += km * 6.50;
    }
    if (dist > 10) {
      const km = Math.min(dist, 20) - 10;
      totalFare += km * 7.00;
    }
    if (dist > 20) {
      const km = Math.min(dist, 40) - 20;
      totalFare += km * 8.00;
    }
    if (dist > 40) {
      const km = Math.min(dist, 60) - 40;
      totalFare += km * 8.50;
    }
    if (dist > 60) {
      const km = Math.min(dist, 80) - 60;
      totalFare += km * 9.00;
    }
    if (dist > 80) {
      const km = dist - 80;
      totalFare += km * 10.50;
    }

    // คำนวณเวลารถติด (นาทีละ 3 บาท)
    if (trafficTime > 0) {
      totalFare += trafficTime * 3;
    }

    setFare(totalFare);
  };

  // ฟังก์ชันยกเลิก / คืนค่าเริ่มต้น (ข้อ 8)
  const handleReset = () => {
    setDistance('');
    setTime('');
    setFare(0);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Taxi Fare</Text>
      </View>

      <View style={styles.body}>
        {/* รูปแท็กซี่ */}
        <Image 
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/1048/1048314.png' }} 
          style={styles.logo} 
          resizeMode="contain"
        />
        <Text style={styles.title}>คำนวณค่าโดยสารแท็กซี่</Text>

        {/* Input: ระยะทาง */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>ระยะทาง (กิโลเมตร) 🛣️</Text>
          <TextInput
            style={styles.input}
            placeholder="กรุณากรอกระยะทาง"
            keyboardType="numeric"
            value={distance}
            onChangeText={setDistance}
          />
        </View>

        {/* Input: เวลารถติด */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>เวลารถติด (นาที) ⏰</Text>
          <TextInput
            style={styles.input}
            placeholder="กรุณากรอกเวลารถติด"
            keyboardType="numeric"
            value={time}
            onChangeText={setTime}
          />
        </View>

        {/* ปุ่มคำนวณ */}
        <TouchableOpacity style={styles.btnCalculate} onPress={calculateFare}>
          <Text style={styles.btnCalculateText}>คำนวณค่าโดยสาร</Text>
        </TouchableOpacity>

        {/* ปุ่มยกเลิก */}
        <TouchableOpacity style={styles.btnCancel} onPress={handleReset}>
          <Text style={styles.btnCancelText}>ยกเลิก</Text>
        </TouchableOpacity>

        {/* Card แสดงผลลัพธ์ */}
        <View style={styles.resultCard}>
          <Text style={styles.resultLabel}>ค่าโดยสารแท็กซี่</Text>
          <Text style={styles.resultValue}>{fare.toFixed(2)}</Text>
          <Text style={styles.resultUnit}>บาท</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF8FC',
  },
  header: {
    backgroundColor: '#FFC300',
    paddingVertical: 15,
    alignItems: 'center',
    paddingTop: 40, // เว้นสำหรับ Status bar
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
  },
  body: {
    padding: 20,
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    marginBottom: 5,
    color: '#333',
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 5,
    padding: 10,
    backgroundColor: '#FFF',
    fontSize: 14,
  },
  btnCalculate: {
    backgroundColor: '#FFC300',
    width: '100%',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 10,
  },
  btnCalculateText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  btnCancel: {
    backgroundColor: '#A6ACAF',
    width: '100%',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  btnCancelText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  resultCard: {
    backgroundColor: '#FDEBD0',
    width: '100%',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F5B041',
  },
  resultLabel: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
  },
  resultValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#E74C3C',
    marginBottom: 5,
  },
  resultUnit: {
    fontSize: 14,
    color: '#555',
  },
});