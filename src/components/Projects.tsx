import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Calendar, Star, Play, CheckCircle2, Cpu, ArrowRight, Layers, Target, Eye, RefreshCw, Trophy, 
  Flame, Zap, ShieldAlert, RotateCw, Home, Sprout, Bot, Send, Droplets, Sun, Wind, Lock, Unlock, 
  Terminal, Code2, Wifi, Bell, Camera, ChevronRight, Activity, Database
} from 'lucide-react';
import { Project } from '../types';

import sumoImg from '../assets/images/mini_sumo_robot_1784292089809.jpg';
import footballImg from '../assets/images/robofutbol_robot_1784292112059.jpg';
import combatImg from '../assets/images/robowar_combat_robot_1784292132492.jpg';
import smartHomeImg from '../assets/images/smart_home_iot_1786768171603.jpg';
import greenhouseImg from '../assets/images/smart_greenhouse_1786768190094.jpg';
import aiVisionImg from '../assets/images/ai_vision_sorting_1786768205397.jpg';
import iotTelegramImg from '../assets/images/iot_telegram_bot_1786768219891.jpg';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'robotics' | 'smart_systems' | 'programming'>('all');
  const [modalView, setModalView] = useState<'demo' | 'code'>('demo');
  
  // 1. RoboSumo States
  const [sumoDistance, setSumoDistance] = useState(55); // in cm
  const [sumoMode, setSumoMode] = useState<'searching' | 'attacking'>('searching');
  const [sumoSpeed, setSumoSpeed] = useState(120);
  const [sumoLogs, setSumoLogs] = useState<string[]>([
    "COM3: Initializing Sumo board pins...",
    "COM3: Sensors calibrated. Black line margin detected.",
    "COM3: Ultrasonic searching... Range: 55cm. Mode: SEARCH"
  ]);

  // 2. Robofutbol States
  const [footballScore, setFootballScore] = useState(0);
  const [isKicking, setIsKicking] = useState(false);
  const [footballLogs, setFootballLogs] = useState<string[]>([
    "Bluetooth: Connected to SAD1KOV__ Android Control App",
    "Awaiting command... Robot in home position.",
    "Battery voltage: 7.4V. Ready to kick."
  ]);

  // 3. Robowar States
  const [spinnerSpeed, setSpinnerSpeed] = useState(0); // 0 to 8000 RPM
  const [isFlamethrowing, setIsFlamethrowing] = useState(false);
  const [robowarLogs, setRobowarLogs] = useState<string[]>([
    "RC Receiver: 2.4GHz Bind Successful (CH1-CH4 active).",
    "Brushless ESC calibrated: 14.8V (4S Lipo) detected.",
    "Gas valve solenoid: Closed. Igniter: Ready."
  ]);

  // 4. Smart Home States
  const [doorLocked, setDoorLocked] = useState(true);
  const [lightOn, setLightOn] = useState(false);
  const [gasLeakAlert, setGasLeakAlert] = useState(false);
  const [homeTemp, setHomeTemp] = useState(24.5);
  const [smartHomeLogs, setSmartHomeLogs] = useState<string[]>([
    "NodeMCU ESP8266: Wi-Fi connected to 'Robbit_Lab_5G'",
    "RFID RC522: Scanner listening for authorized 13.56MHz tags...",
    "MQ-2 Gas Sensor: Ambient levels clean (65 PPM). Normal."
  ]);

  // 5. Smart Greenhouse States
  const [soilMoisture, setSoilMoisture] = useState(48); // %
  const [pumpRunning, setPumpRunning] = useState(false);
  const [growLightOn, setGrowLightOn] = useState(true);
  const [greenhouseVent, setGreenhouseVent] = useState(false);
  const [greenhouseLogs, setGreenhouseLogs] = useState<string[]>([
    "AgroTech Controller: DHT22 Temp 26.2°C, Air Humidity 72%",
    "Capacitive Soil Sensor: Moisture 48% (Optimal zone).",
    "Fito LED Spectrum: 450nm Blue + 660nm Red Active."
  ]);

  // 6. AI Vision Sorting States
  const [selectedColor, setSelectedColor] = useState<'red' | 'green' | 'blue' | 'yellow'>('red');
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [sortedCount, setSortedCount] = useState({ red: 3, green: 5, blue: 4, yellow: 2 });
  const [aiLogs, setAiLogs] = useState<string[]>([
    "OpenCV Engine: Camera feed 1920x1080@60fps loaded.",
    "Model: YOLOv8-Nano TensorRT compiled. Latency: 12ms.",
    "Conveyor Belt: Stepper motor idling at 50 RPM."
  ]);

  // 7. IoT Telegram Bot States
  const [botMessages, setBotMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string; time: string }>>([
    { sender: 'user', text: '/status', time: '14:02' },
    { sender: 'bot', text: '🟢 [ESP32 ONLINE]\n• Harorat: 25.4°C\n• Rele 1 (Chiroq): OFF\n• Rele 2 (Nasos): OFF\n• Tizim holati: Barqaror', time: '14:02' }
  ]);

  const projects: (Project & { categoryTag: 'robotics' | 'smart_systems' | 'programming'; codeLanguage: string; codeSnippet: string })[] = [
    {
      id: 'robosumo',
      categoryTag: 'robotics',
      title: 'RoboSumo - Aqlli Sumo Roboti',
      description: 'Raqib robotni infraqizil va ultratovush datchiklari yordamida aniqlab, ringdan surib chiqaruvchi mukammal Arduino Sumo robot.',
      longDescription: 'RoboSumo - bu maxsus robototexnika ringida (dohyo) jang qilish uchun mo\'ljallangan avtonom sumo robotdir. Robot oldidagi ultratovushli masofa datchigi orqali raqibni aniqlaydi va pastdagi chiziq datchiklari (TCRT5000) yordamida ringning oq chizig\'idan chiqib ketmasdan o\'zini himoya qiladi. Raqib yaqinlashganda motorlar drayveri (L298N) orqali to\'liq tezlikda (PWM 255) ishlaydi va uni ringdan surib chiqaradi.',
      techStack: ['Arduino Uno', 'Ultrasonic Sensor', 'Line Sensors (TCRT5000)', 'L298N Driver', 'Li-ion Batteries', 'C++ (Arduino)'],
      role: 'Konstruktor & C++ Dasturchisi',
      duration: '2 oy (Akademiya chempionati)',
      status: 'completed',
      imageUrl: sumoImg,
      codeLanguage: 'cpp',
      codeSnippet: `// RoboSumo - Autonomous Combat Engine
#define TRIG_PIN 9
#define ECHO_PIN 10
#define MOTOR_LEFT_F 5
#define MOTOR_LEFT_B 6
#define MOTOR_RIGHT_F 10
#define MOTOR_RIGHT_B 11
#define LINE_SENSOR_L A0
#define LINE_SENSOR_R A1

void setup() {
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  delay(5000); // 5-second tournament rule delay
}

void loop() {
  int distance = readUltrasonic();
  int lineL = analogRead(LINE_SENSOR_L);
  int lineR = analogRead(LINE_SENSOR_R);

  if (lineL > 700 || lineR > 700) {
    // White line detected -> Emergency reverse!
    driveMotors(-255, -255);
    delay(300);
    driveMotors(200, -200); // Spin away
  } else if (distance < 20) {
    // Enemy in front! FULL ATTACK
    driveMotors(255, 255);
  } else {
    // Search enemy (Rotation pattern)
    driveMotors(130, -130);
  }
}`,
      features: [
        'Avtomatlashtirilgan datchiklar integratsiyasi (Raqibni masofadan aniqlash).',
        'L298N drayveri orqali ikkita kuchli DC motorni tezkor boshqarish.',
        'Ring oq chizig\'ini aniqlovchi datchiklar bilan zudlik bilan orqaga qaytish algoritmi.',
        'Mustahkam va og\'ir metal oson sirpanmaydigan shassi.'
      ]
    },
    {
      id: 'robofutbol',
      categoryTag: 'robotics',
      title: 'Robofutbol - Futbolchi Robot',
      description: 'Bluetooth orqali masofadan boshqariladigan va maxsus pnevmatik va servo motorli to\'p tepish (kick) mexanizmiga ega bo\'lgan sport robot tizimi.',
      longDescription: 'Robofutbol robototi - bu futbol maydonida to\'pni boshqarish va raqib darvozasiga zarba berish uchun yaratilgan amaliy sport qurilmasidir. Android telefondagi maxsus boshqaruv ilovasi orqali Bluetooth signallari (HC-05 moduli) qabul qilinib, robot oldinga, orqaga va aylanib harakatlanadi. To\'pni qabul qilgach, jismoniy servo motorga ulangan maxsus mexanizm to\'pga tezkor ravishda kuchli zarba beradi.',
      techStack: ['Arduino Nano', 'Bluetooth HC-05', 'Servo SG90', 'High-Speed DC Motors', 'Custom Chassis', 'C++ Logic'],
      role: 'Elektronika & Korpus loyihachisi',
      duration: '1 oy (Robbit chempionati)',
      status: 'completed',
      imageUrl: footballImg,
      codeLanguage: 'cpp',
      codeSnippet: `// Robofutbol - Bluetooth Receiver & Kicker
#include <SoftwareSerial.h>
#include <Servo.h>

SoftwareSerial BT(2, 3); // RX, TX
Servo kickServo;

void setup() {
  BT.begin(9600);
  kickServo.attach(9);
  kickServo.write(0); // Reset position
}

void loop() {
  if (BT.available()) {
    char cmd = BT.read();
    if (cmd == 'F') moveForward();
    else if (cmd == 'B') moveBackward();
    else if (cmd == 'L') turnLeft();
    else if (cmd == 'R') turnRight();
    else if (cmd == 'K') {
      // Powerful Kick Action
      kickServo.write(110);
      delay(120);
      kickServo.write(0);
    }
  }
}`,
      features: [
        'HC-05 moduli yordamida barqaror Bluetooth aloqasi (15 metrgacha).',
        'G\'ildiraklarni to\'g\'ri yo\'naltirish uchun drayverlarni optimal sozlash.',
        'Servo motor yordamida to\'pga 0.15 soniyalik tezlikda kuchli zarba beruvchi leksan mexanizmi.',
        'Zarbalarga chidamli mustahkam himoya bamperi.'
      ]
    },
    {
      id: 'robowar',
      categoryTag: 'robotics',
      title: 'Robowar - Jangovar Jang Robot',
      description: 'Vertikal aylanuvchi po\'lat disk quroliga hamda dushmanlarni kuydirish va qo\'rqitish uchun o\'rnatilgan realistik olov otish (flamethrower) apparatiga ega bo\'lgan og\'ir toifadagi jangovar robot.',
      longDescription: `Robowar - bu robotlar jangi (Battlebots) chempionatlari uchun mo'ljallangan maxsus jangovar robotdir. Uning old qismida daqiqasiga 8000 marta aylanadigan va 400 gramm og'irlikdagi po'lat vertikal disk joylashgan bo'lib, u raqib korpusini parchalab tashlaydi. Qo'shimcha ravishda, robotga o'rnatilgan pnevmatik olov otish (flamethrower) apparati dushman elektronikasini yuqori harorat bilan ishdan chiqaradi hamda jangga haqiqiy shou va realistik olovli vizual effekt bag'ishlaydi.`,
      techStack: ['Arduino Mega 2560', '8000RPM Brushless Motor', 'High-Amperage ESC (80A)', 'Butane Gas Valve Solenoid', 'Olov Purkagich Tizimi', 'Lipo Batteries (4S)', 'C++ RC control'],
      role: 'Hardware Designer & Developer',
      duration: '3 oy (Mustaqil loyiha)',
      status: 'completed',
      imageUrl: combatImg,
      codeLanguage: 'cpp',
      codeSnippet: `// Robowar Combat System & Flamethrower Controller
#define ESC_PIN 9
#define GAS_SOLENOID_PIN 7
#define SPARK_IGNITER_PIN 8
#define RC_CH3 A0 // Throttle for weapon
#define RC_CH4 A1 // Switch for Flamethrower

void loop() {
  int weaponThrottle = pulseIn(RC_CH3, HIGH);
  int flameSwitch = pulseIn(RC_CH4, HIGH);

  // Brushless Weapon Disk Control (PWM 1000-2000us)
  int escSignal = map(weaponThrottle, 1000, 2000, 1000, 2000);
  escSignal = constrain(escSignal, 1000, 2000);
  analogWrite(ESC_PIN, escSignal);

  // Flamethrower Trigger Logic
  if (flameSwitch > 1700) {
    digitalWrite(SPARK_IGNITER_PIN, HIGH); // Start spark
    delay(50);
    digitalWrite(GAS_SOLENOID_PIN, HIGH);  // Open Butane valve
  } else {
    digitalWrite(GAS_SOLENOID_PIN, LOW);
    digitalWrite(SPARK_IGNITER_PIN, LOW);
  }
}`,
      features: [
        'Daqiqasiga 8000 marta aylanadigan va kinetik energiya yig\'uvchi vertikal po\'lat disk quroli.',
        'Realistik olov otadigan (flamethrower) apparat: butane gaz klapani va elektron uchqun chiqargich tizimi.',
        'O\'ta mustahkam temir va litiyli po\'lat qoplamali zirhli korpus.',
        'RC pult orqali 2.4GHz chastotada tezkor va xavfsiz boshqaruv aloqasi.'
      ]
    },
    {
      id: 'smart-home',
      categoryTag: 'smart_systems',
      title: 'Aqlli Uy - IoT & RFID Xavfsizlik Tizimi',
      description: 'RFID eshik qulfi, MQ-2 gaz va tutun sizib chiqishini aniqlash, LCD displey va releylar orqali avtomatlashtirilgan xona boshqaruv majmuasi.',
      longDescription: 'Aqlli Uy loyihasi - inson xavfsizligi va qulayligini ta\'minlovchi to\'liq IoT majmuasidir. Eshik 13.56MHz RFID kartalar orqali ochiladi, xonadagi harorat va namlik datchiklari LCD ekranda aks etadi. Xonada gaz yoki tutun sizib chiqqanda (MQ-2 datchigi) darhol tovushli signalizatsiya (Buzzer) va qizil ogohlantirish chirog\'i yonadi hamda markaziy rele elektr ta\'minotini himoyaga oladi.',
      techStack: ['NodeMCU ESP8266', 'RFID-RC522', 'MQ-2 Gas Sensor', 'I2C LCD 1602', '4-Channel Relay', 'PIR Motion Sensor', 'C++ / Blynk'],
      role: 'IoT Muhandisi & Dasturchi',
      duration: '1.5 oy',
      status: 'completed',
      imageUrl: smartHomeImg,
      codeLanguage: 'cpp',
      codeSnippet: `// Smart Home Security & RFID Door Lock
#include <SPI.h>
#include <MFRC522.h>
#include <LiquidCrystal_I2C.h>

#define SS_PIN D8
#define RST_PIN D0
#define GAS_PIN A0
#define RELAY_LIGHT D3
#define DOOR_SERVO D4
#define BUZZER_PIN D5

MFRC522 rfid(SS_PIN, RST_PIN);
LiquidCrystal_I2C lcd(0x27, 16, 2);

byte authorizedUID[4] = {0x7B, 0x9A, 0x2F, 0x01};

void loop() {
  int gasLevel = analogRead(GAS_PIN);
  if (gasLevel > 400) {
    // GAS LEAK ALERT!
    digitalWrite(BUZZER_PIN, HIGH);
    lcd.setCursor(0, 1);
    lcd.print("! GAS LEAK ALERT !");
  } else {
    digitalWrite(BUZZER_PIN, LOW);
  }

  // Check RFID Card
  if (rfid.PICC_IsNewCardPresent() && rfid.PICC_ReadCardSerial()) {
    if (checkUID(rfid.uid.uidByte)) {
      lcd.clear();
      lcd.print("Eshik Ochildi!");
      openDoor();
    }
  }
}`,
      features: [
        'MFRC522 RFID modul orqali faqat ruxsat berilgan kalitlar bilan eshikni ochish.',
        'MQ-2 gaz datchigi orqali yong\'in va gaz xavfini oldindan aniqlash.',
        'PIR harakat datchigi yordamida inson kirganda chiroqni avtomatik yoqish.',
        'I2C LCD 1602 displeyda telemetriya ko\'rsatkichlarini real vaqtda yangilash.'
      ]
    },
    {
      id: 'smart-greenhouse',
      categoryTag: 'smart_systems',
      title: 'Aqlli Issiqxona - AgroTech Avtomatika',
      description: 'Tuproq namligini o\'lchab avtomatik sug\'oruvchi, harorat bo\'yicha darchani ochuvchi va fito-chiroqlar bilan o\'simliklarni tez yetishtiruvchi aqlli tizim.',
      longDescription: 'Aqlli Issiqxona (Smart Greenhouse) - zamonaviy qishloq xo\'jaligini avtomatlashtirish uchun ishlab chiqilgan ekotizimdir. Kapasitiv tuproq namligi datchigi tuproq quriganda (30% dan past) mikro-suv nasosini avtomatik yoqadi. DHT22 datchigi harorat 30°C dan oshganini sezsa, servo darcha orqali issiqxonani shamollatadi. O\'simliklarning fotosintez jarayoni uchun maxsus 450nm/660nm fito-chiroqlar tuni bilan o\'sishni tezlashtiradi.',
      techStack: ['Arduino Mega', 'Capacitive Soil Moisture', 'DHT22 Sensor', 'Submersible 5V Pump', 'Fito Grow LED', 'Servo SG90', 'Relay 5V'],
      role: 'AgroTech Konstruktori',
      duration: '2 oy',
      status: 'completed',
      imageUrl: greenhouseImg,
      codeLanguage: 'cpp',
      codeSnippet: `// Smart Greenhouse AgroTech Controller
#include "DHT.h"
#include <Servo.h>

#define DHTPIN 2
#define DHTTYPE DHT22
#define SOIL_PIN A0
#define PUMP_RELAY 4
#define FITO_LIGHT_RELAY 5
#define VENT_SERVO_PIN 6

DHT dht(DHTPIN, DHTTYPE);
Servo ventServo;

void loop() {
  float temp = dht.readTemperature();
  float hum = dht.readHumidity();
  int soilRaw = analogRead(SOIL_PIN);
  int soilPercent = map(soilRaw, 1023, 300, 0, 100);

  // Auto Irrigation Logic
  if (soilPercent < 35) {
    digitalWrite(PUMP_RELAY, LOW); // Pump ON (Active Low)
  } else if (soilPercent > 70) {
    digitalWrite(PUMP_RELAY, HIGH); // Pump OFF
  }

  // Automatic Window Ventilation
  if (temp > 30.0) {
    ventServo.write(90); // Open roof vent
  } else {
    ventServo.write(0);  // Close
  }
  delay(1000);
}`,
      features: [
        'Tuproq namligi tushib ketganda inson aralashuvisiz tomchilatib sug\'orish.',
        'DHT22 yuqori aniqlikdagi harorat va havoning nisbiy namligi datchigi.',
        'Fotosintezni 2.5 baravarga tezlashtiruvchi fito-spektrli yoritish boshqaruvi.',
        'Haddan tashqari issiqda avtomatik ochiluvchi shamollatish darchasi.'
      ]
    },
    {
      id: 'ai-vision-sorting',
      categoryTag: 'programming',
      title: 'AI Vision & Saralash Konveyer Tizimi',
      description: 'Kompyuter ko\'rish (OpenCV + Python) orqali konveyerdagi detallar rangini va shaklini aniqlab, servo robot qo\'l orqali saralovchi sun\'iy intellekt majmuasi.',
      longDescription: 'Ushbu loyiha dasturiy ta\'minot va sanoat robototexnikasining eng yuqori integratsiyasidir. Kamera orqali kelayotgan jonli videoni Python va OpenCV dasturi qayta ishlaydi. Har bir detalning HSV rang spektrini aniqlab, markaz koordinatalarini (X, Y) hisoblaydi va UART/Serial port orqali Arduino-ga ulangan 4-o\'qli robot qo\'lga yuboradi. Robot qo\'l qizil detallarni 1-qutiga, yashillarni 2-qutiga, ko\'klarni 3-qutiga avtomatik saralaydi.',
      techStack: ['Python 3.11', 'OpenCV', 'NumPy', 'YOLOv8', 'Arduino Serial API', '4-Axis Robotic Arm', 'Stepper Conveyor'],
      role: 'Software & AI Developer',
      duration: '2.5 oy',
      status: 'completed',
      imageUrl: aiVisionImg,
      codeLanguage: 'python',
      codeSnippet: `# AI Vision Object Tracking & Color Sorting System
import cv2
import numpy as np
import serial
import time

arduino = serial.Serial(port='COM4', baudrate=115200, timeout=.1)
time.sleep(2)

cap = cv2.VideoCapture(0)

# Color HSV Boundaries
COLOR_RANGES = {
    'RED': ((0, 120, 70), (10, 255, 255)),
    'GREEN': ((36, 100, 100), (86, 255, 255)),
    'BLUE': ((94, 80, 2), (126, 255, 255))
}

while True:
    ret, frame = cap.read()
    if not ret: break
    hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)

    for color_name, (lower, upper) in COLOR_RANGES.items():
        mask = cv2.inRange(hsv, np.array(lower), np.array(upper))
        contours, _ = cv2.findContours(mask, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)
        
        for cnt in contours:
            if cv2.contourArea(cnt) > 1500:
                x, y, w, h = cv2.boundingRect(cnt)
                cv2.rectangle(frame, (x, y), (x+w, y+h), (0, 255, 0), 2)
                cv2.putText(frame, f"AI: {color_name}", (x, y-10), 
                            cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255,255,255), 2)
                # Send sorting command to Robot Arm
                arduino.write(f"SORT:{color_name}:{x+w//2}\n".encode())
                time.sleep(0.5)

    cv2.imshow("Robbit AI Vision Sort", frame)
    if cv2.waitKey(1) == ord('q'): break`,
      features: [
        'OpenCV algoritmlari yordamida rang va shakllarni 60fps tezlikda real vaqtda aniqlash.',
        'Python va C++ Arduino o\'rtasida yuqori tezlikdagi Serial bayt almashinuvi.',
        'Sanoat darajasidagi 4-o\'qli servo manipulyator orqali nuqsonli detallarni ajratish.',
        'Saralangan mahsulotlar statistikasini ekranda avtomatik hisoblash.'
      ]
    },
    {
      id: 'iot-telegram-bot',
      categoryTag: 'programming',
      title: 'Cloud IoT & Telegram Bot Telemetriya Markazi',
      description: 'ESP32 mikrokontrolleri va Python Telegram Bot orqali barcha datchiklarni dunyoning istalgan nuqtasidan boshqarish va telemetriya olish dasturi.',
      longDescription: 'Ushbu to\'liq dasturiy IoT tizimi Telegram mesenjeri orqali xonadondagi yoki laboratoriyadagi barcha robot va qurilmalarni masofadan boshqarish imkonini beradi. ESP32 Wi-Fi orqali bulutli serverga (MQTT/HTTPS) ulanadi. Foydalanuvchi Telegram botga /status yuborganda jonli datchik ko\'rsatkichlarini (harorat, gaz, eshik holati) chiroyli xabar va grafik sifatida oladi. /lamp_on yoki /water_pump kabi buyruqlar relelarni bir zumda faollashtiradi.',
      techStack: ['Python', 'aiogram 3.x', 'ESP32 Wi-Fi', 'MQTT Broker', 'Asyncio Webhook', 'C++ ArduinoJson', 'REST API'],
      role: 'Full-Stack IoT & Bot Dasturchisi',
      duration: '1.5 oy',
      status: 'completed',
      imageUrl: iotTelegramImg,
      codeLanguage: 'python',
      codeSnippet: `# Telegram IoT Telemetry & Relay Controller (aiogram 3.x)
import asyncio
from aiogram import Bot, Dispatcher, types
from aiogram.filters import Command
import paho.mqtt.client as mqtt

BOT_TOKEN = "7129849182:AAF9XkExampleToken"
bot = Bot(token=BOT_TOKEN)
dp = Dispatcher()

# MQTT Cloud Client for ESP32
mqtt_client = mqtt.Client()
mqtt_client.connect("broker.hivemq.com", 1883, 60)

@dp.message(Command("status"))
async def cmd_status(message: types.Message):
    telemetry = (
        "📊 <b>[ROBBIT IOT TELEMETRIYA]</b>\n\n"
        "🌡️ Harorat: <b>25.4°C</b>\n"
        "💧 Tuproq namligi: <b>62% (Yaxshi)</b>\n"
        "⚡ Elektr kuchlanish: <b>12.2V</b>\n"
        "🚪 RFID Eshik: <b>Qulflangan 🔒</b>\n"
        "🌐 Ulanish: <b>ESP32 Online (Ping 14ms)</b>"
    )
    await message.reply(telemetry, parse_mode="HTML")

@dp.message(Command("light_on"))
async def cmd_light(message: types.Message):
    mqtt_client.publish("robbit/devices/relay1", "ON")
    await message.reply("💡 Xona chirog'i yoqildi!")

async def main():
    await dp.start_polling(bot)

if __name__ == "__main__":
    asyncio.run(main())`,
      features: [
        'Telegram Bot orqali real vaqtda /status, /light_on, /pump_on buyruqlarini ijro etish.',
        'Favqulodda holatlarda (gaz sizishi, ruxsatsiz kirish) botga zudlik bilan SOS bildirishnoma kelishi.',
        'MQTT va REST API orqali mikrokontroller bilan 100ms dan kam kechikishdagi aloqa.',
        'Asinxron Python (aiogram) arxitekturasi va ma\'lumotlar jurnali (telemetry logging).'
      ]
    }
  ];

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(p => p.categoryTag === activeTab);

  // Simulations
  const handleSumoScan = () => {
    const nextDistance = sumoDistance <= 15 ? 55 : 12;
    const nextMode = nextDistance <= 20 ? 'attacking' : 'searching';
    const nextSpeed = nextMode === 'attacking' ? 255 : 120;
    
    setSumoDistance(nextDistance);
    setSumoMode(nextMode);
    setSumoSpeed(nextSpeed);
    
    const newLog = nextMode === 'attacking' 
      ? `[ALERT] Raqib yaqin masofada (${nextDistance}cm)! Rejim: HUJUM. Motor tezligi: 255 (PWM Full)`
      : `[INFO] Raqib uzoqlashdi (${nextDistance}cm). Rejim: SEARCHING. Motor tezligi: 120 (Aylanish)`;
      
    setSumoLogs((prev) => [newLog, ...prev.slice(0, 4)]);
  };

  const handleFootballKick = () => {
    if (isKicking) return;
    setIsKicking(true);
    
    const newLog1 = "Bluetooth cmd: 'S' (Strike Ball Signal Received)";
    const newLog2 = "KICK SERVO active: Angle 0° -> 110° in 120ms!";
    
    setFootballLogs((prev) => [newLog2, newLog1, ...prev.slice(0, 3)]);

    setTimeout(() => {
      setFootballScore((prev) => prev + 1);
      const goalLog = "⚽ GOL! Robot to'pni darvozaga aniq urdi! Hisob yangilandi.";
      setFootballLogs((prev) => [goalLog, ...prev.slice(0, 4)]);
      setIsKicking(false);
    }, 400);
  };

  const handleSpinnerSpeedChange = (speed: number) => {
    setSpinnerSpeed(speed);
    const newLog = speed === 0 
      ? "Weapon Motor: STOPPED." 
      : `🔄 Po'lat disk tezligi: ${speed} RPM. Tok kuchi: ${(speed / 100).toFixed(1)}A.`;
    setRobowarLogs((prev) => [newLog, ...prev.slice(0, 3)]);
  };

  const handleTriggerFlamethrower = () => {
    if (isFlamethrowing) return;
    setIsFlamethrowing(true);
    const newLog1 = "🔥 [TRIGGER] Gaz solenoid klapani: OCHILDI (Butane 100%)";
    const newLog2 = "⚡ [IGNITER] Elektron razryad: YONDIRILDI!";
    const newLog3 = "🔥 [WARN] Olov purkagich faol! Harorat: 450°C";
    setRobowarLogs((prev) => [newLog3, newLog2, newLog1, ...prev.slice(0, 3)]);

    setTimeout(() => {
      setIsFlamethrowing(false);
      setRobowarLogs((prev) => ["💨 Gaz solenoid klapani: YOPILDI. Purkash tugatildi.", ...prev.slice(0, 3)]);
    }, 2000);
  };

  // Smart Home Handlers
  const handleToggleDoor = () => {
    const nextLocked = !doorLocked;
    setDoorLocked(nextLocked);
    const log = nextLocked 
      ? "🔒 RFID RC522: Eshik qulflanish buyrug'i berildi. Servo: 0°" 
      : "🔓 RFID Tag (UID: 7B:9A:2F): TASDIQLANDI! Eshik ochildi. Servo: 90°";
    setSmartHomeLogs(prev => [log, ...prev.slice(0, 3)]);
  };

  const handleToggleGasAlert = () => {
    const nextAlert = !gasLeakAlert;
    setGasLeakAlert(nextAlert);
    const log = nextAlert 
      ? "🚨 [MQ-2 ALERT] Gaz sizishi aniqlandi (780 PPM)! Buzzer: ON, Qizil LED: ON" 
      : "✅ [MQ-2 OK] Gaz darajasi me'yorga qaytdi (75 PPM). Signalizatsiya o'chirildi.";
    setSmartHomeLogs(prev => [log, ...prev.slice(0, 3)]);
  };

  // Smart Greenhouse Handlers
  const handleTriggerPump = () => {
    if (pumpRunning) return;
    setPumpRunning(true);
    setSoilMoisture(prev => Math.min(100, prev + 25));
    const log = "💧 Suv nasosi: 5V Relay ON. Drip irrigation faollashdi!";
    setGreenhouseLogs(prev => [log, ...prev.slice(0, 3)]);

    setTimeout(() => {
      setPumpRunning(false);
      setGreenhouseLogs(prev => ["✅ Tuproq yetarli darajada sug'orildi. Nasos: OFF.", ...prev.slice(0, 3)]);
    }, 1800);
  };

  // AI Vision Handlers
  const handleAiScan = (color: 'red' | 'green' | 'blue' | 'yellow') => {
    if (isAiProcessing) return;
    setSelectedColor(color);
    setIsAiProcessing(true);
    
    const colorNames = { red: "Qizil (Red)", green: "Yashil (Green)", blue: "Ko'k (Blue)", yellow: "Sariq (Yellow)" };
    const log1 = `📷 AI Camera: Detal skanerlandi -> [${colorNames[color]}]`;
    const log2 = `🤖 Robot Arm: X, Y koordinatalar hisoblandi -> Quti #${color === 'red' ? 1 : color === 'green' ? 2 : color === 'blue' ? 3 : 4} ga saralanmoqda...`;
    setAiLogs(prev => [log2, log1, ...prev.slice(0, 2)]);

    setTimeout(() => {
      setSortedCount(prev => ({ ...prev, [color]: prev[color] + 1 }));
      setIsAiProcessing(false);
      setAiLogs(prev => [`✅ [AI SUCCESS] ${colorNames[color]} detal muvaffaqiyatli saralandi!`, ...prev.slice(0, 3)]);
    }, 1200);
  };

  // Telegram Bot Handlers
  const handleSendBotCmd = (cmd: string) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = { sender: 'user' as const, text: cmd, time };
    
    let botReplyText = "";
    if (cmd === '/status') {
      botReplyText = `📊 [ESP32 TELEMETRIYA]\n• Harorat: ${homeTemp}°C\n• Eshik: ${doorLocked ? 'Qulflangan 🔒' : 'Ochiq 🔓'}\n• Chiroq: ${lightOn ? 'YONIQLI 💡' : 'O\'CHIQLI 🌑'}\n• Gaz: ${gasLeakAlert ? 'XAVF ⚠️' : 'Normal ✅'}`;
    } else if (cmd === '/light_toggle') {
      const nextLight = !lightOn;
      setLightOn(nextLight);
      botReplyText = nextLight ? "💡 Rele 1: Xona chirog'i yoqildi!" : "🌑 Rele 1: Xona chirog'i o'chirildi.";
    } else if (cmd === '/pump') {
      handleTriggerPump();
      botReplyText = "💧 Issiqxona suv nasosi 2 soniyaga ishga tushirildi!";
    } else if (cmd === '/door') {
      handleToggleDoor();
      botReplyText = doorLocked ? "🔓 Eshik qulfi masofadan ochildi!" : "🔒 Eshik masofadan qulflandi.";
    } else {
      botReplyText = "🤖 Mavjud buyruqlar:\n/status - Tizim holati\n/light_toggle - Chiroqni yoqish/o'chirish\n/pump - Suv nasosi\n/door - Eshik qulfi";
    }

    const botMsg = { sender: 'bot' as const, text: botReplyText, time };
    setBotMessages(prev => [...prev.slice(-6), userMsg, botMsg]);
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#FFD70005_1px,transparent_1px),linear-gradient(to_bottom,#FFD70005_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#181818] border border-[#FFD700]/30 rounded-lg text-xs font-mono text-[#FFD700] tracking-wider uppercase mb-3 shadow-md"
          >
            <Layers className="w-3.5 h-3.5" /> 7 Ta Muhandislik & Dasturlash Loyihalari
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight">
            Mening <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-amber-300 to-yellow-500">Robotlarim & Loyihalarim</span>
          </h2>
          
          <p className="text-slate-300 text-sm sm:text-base mt-4 leading-relaxed">
            Robbit Akademiyasidagi 2 yillik ta'lim va amaliyot davomida o'z qo'llarim bilan yig'gan robotlarim, Aqlli Uy/Issiqxona tizimlari hamda AI dasturlash loyihalarim. Har bir loyiha ustiga bosib, jonli simulyatorni va manba kodlarini sinab ko'ring!
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {[
              { id: 'all', label: 'Barcha Loyihalar (7)', icon: Layers },
              { id: 'robotics', label: 'Robotlar & Jang (3)', icon: Bot },
              { id: 'smart_systems', label: 'Aqlli Uy & AgroTech (2)', icon: Home },
              { id: 'programming', label: 'Dasturlash & AI (2)', icon: Code2 },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-display font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#FFD700] text-black shadow-lg shadow-[#FFD700]/20'
                      : 'bg-[#181818] text-slate-400 hover:text-white border border-[#333333] hover:border-[#555]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative flex flex-col justify-between bg-[#151515] border border-[#2b2b2b] hover:border-[#FFD700]/50 rounded-2xl overflow-hidden cursor-pointer backdrop-blur-md hover:shadow-xl hover:shadow-[#FFD700]/5 transition-all duration-300"
              onClick={() => {
                setSelectedProject(project);
                setModalView('demo');
              }}
            >
              <div>
                {/* Image & Status Area */}
                <div className="relative h-52 sm:h-56 overflow-hidden bg-black">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-black/20 to-transparent z-10" />
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Status indicator */}
                  <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 text-[10px] font-mono rounded-lg border bg-emerald-950/90 border-emerald-800 text-emerald-400 font-bold shadow">
                      Tayyor (100%)
                    </span>
                    {project.id === 'robosumo' && (
                      <span className="px-2.5 py-1 text-[10px] font-mono rounded-lg border bg-yellow-950/90 border-yellow-800 text-yellow-400 flex items-center gap-1 font-bold shadow">
                        <Trophy className="w-3 h-3 fill-yellow-400 text-yellow-400" /> Startap Tanlovi
                      </span>
                    )}
                    {project.categoryTag === 'programming' && (
                      <span className="px-2.5 py-1 text-[10px] font-mono rounded-lg border bg-[#FFD700]/20 border-[#FFD700]/40 text-[#FFD700] flex items-center gap-1 font-bold shadow">
                        <Code2 className="w-3 h-3" /> Python / C++
                      </span>
                    )}
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#FFD700] mb-2 font-bold">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{project.duration}</span>
                  </div>
                  
                  <h3 className="font-display font-black text-white text-xl group-hover:text-[#FFD700] transition-colors mb-3">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-300 text-sm line-clamp-3 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Bottom Tech / Actions */}
              <div className="p-6 border-t border-[#262626] bg-[#111111]/80 flex flex-col gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech, i) => (
                    <span 
                      key={i} 
                      className="px-2 py-0.5 bg-[#1c1c1c] border border-[#333333] text-slate-300 text-[10px] font-mono rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="px-2 py-0.5 bg-[#1c1c1c] border border-[#333333] text-slate-400 text-[10px] font-mono rounded-md">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#262626]">
                  <span className="text-xs font-mono font-bold text-slate-400 group-hover:text-[#FFD700] flex items-center gap-1 transition-colors">
                    <Play className="w-3 h-3 text-[#FFD700] fill-[#FFD700]" /> Simulyatorni ochish
                  </span>
                  <div className="w-7 h-7 rounded-full bg-[#222222] group-hover:bg-[#FFD700] group-hover:text-black flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* DETAILED PROJECT MODAL WITH SIMULATOR & SOURCE CODE */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-[#141414] border border-[#FFD700]/30 rounded-3xl overflow-hidden shadow-2xl z-10 my-8 max-h-[90vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="relative h-64 sm:h-72 shrink-0 bg-black">
                <img 
                  src={selectedProject.imageUrl} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover filter brightness-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/50 to-transparent" />
                
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 bg-black/70 hover:bg-[#FFD700] hover:text-black text-white rounded-full border border-white/20 transition-colors z-20 cursor-pointer shadow-lg"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Title & Role overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#FFD700] text-black">
                      {selectedProject.role}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-black/60 border border-white/20 text-slate-300">
                      ⏱️ {selectedProject.duration}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              {/* View Switcher: Demo Simulator vs Source Code */}
              <div className="px-6 pt-4 pb-2 bg-[#181818] border-b border-[#292929] flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setModalView('demo')}
                    className={`px-4 py-1.5 rounded-xl text-xs font-display font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                      modalView === 'demo'
                        ? 'bg-[#FFD700] text-black shadow'
                        : 'bg-[#222222] text-slate-400 hover:text-white border border-[#333]'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5" /> Jonli Simulyator & Boshqaruv
                  </button>
                  <button
                    onClick={() => setModalView('code')}
                    className={`px-4 py-1.5 rounded-xl text-xs font-display font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                      modalView === 'code'
                        ? 'bg-[#FFD700] text-black shadow'
                        : 'bg-[#222222] text-slate-400 hover:text-white border border-[#333]'
                    }`}
                  >
                    <Code2 className="w-3.5 h-3.5" /> Manba Kodi ({selectedProject.codeLanguage.toUpperCase()})
                  </button>
                </div>
                <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                  <Activity className="w-3 h-3 animate-pulse" /> Interaktiv Test
                </span>
              </div>

              {/* Modal Body Content */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-8 flex-1">
                
                {modalView === 'demo' ? (
                  <>
                    {/* Description */}
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-widest text-[#FFD700] mb-2 font-bold">
                        Loyiha Haqida To'liq Ma'lumot
                      </h4>
                      <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                        {selectedProject.longDescription}
                      </p>
                    </div>

                    {/* INTERACTIVE HARDWARE SIMULATOR */}
                    <div className="p-6 rounded-2xl bg-[#0d0d0d] border border-[#FFD700]/30 relative overflow-hidden shadow-inner">
                      <div className="flex items-center justify-between mb-4 border-b border-[#292929] pb-3">
                        <div className="flex items-center gap-2">
                          <Terminal className="w-4 h-4 text-[#FFD700]" />
                          <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                            Real Vaqtdagi Qurilma Simulyatori
                          </span>
                        </div>
                        <span className="text-[10px] font-mono bg-emerald-950/80 text-emerald-400 px-2 py-0.5 rounded border border-emerald-800">
                          COM Port: CONNECTED
                        </span>
                      </div>

                      {/* 1. ROBOSUMO SIMULATOR */}
                      {selectedProject.id === 'robosumo' && (
                        <div className="space-y-4 text-slate-300">
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Ultrasonic masofa datchigini sinab ko'ring. Datchik 20cm dan yaqinroq masofada dushmanni aniqlasa, robot to'liq tezlikda (PWM 255) hujumga o'tadi:
                          </p>

                          <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-[#141414] border border-[#2b2b2b] rounded-xl">
                            <div>
                              <div className="text-xs font-mono text-slate-400">Datchik Masofasi:</div>
                              <div className="text-2xl font-bold font-display text-[#FFD700]">{sumoDistance} sm</div>
                            </div>
                            <div>
                              <div className="text-xs font-mono text-slate-400">Robot Holati:</div>
                              <div className={`text-sm font-bold font-mono px-3 py-1 rounded-full ${
                                sumoMode === 'attacking' 
                                  ? 'bg-red-950/80 text-red-400 border border-red-800 animate-pulse' 
                                  : 'bg-[#222] text-slate-300 border border-[#444]'
                              }`}>
                                {sumoMode === 'attacking' ? '⚔️ TO\'LIQ HUJUM (255)' : '🔄 QIDIRUV (120)'}
                              </div>
                            </div>
                            <button
                              onClick={handleSumoScan}
                              className="px-4 py-2 bg-[#FFD700] hover:bg-amber-400 text-black font-bold font-display rounded-xl text-xs transition-all shadow-md cursor-pointer"
                            >
                              {sumoDistance <= 20 ? "Raqibni Uzoqlashtirish" : "Raqibni Yaqinlashtirish"}
                            </button>
                          </div>

                          <div className="p-3 bg-[#080808] border border-[#222222] rounded-xl font-mono text-[11px] text-emerald-400 h-24 overflow-y-auto space-y-1">
                            {sumoLogs.map((log, index) => (
                              <div key={index}>&gt; {log}</div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 2. ROBOFUTBOL SIMULATOR */}
                      {selectedProject.id === 'robofutbol' && (
                        <div className="space-y-4 text-slate-300">
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Robotni masofadan boshqarish buyrug'ini yuboring. To'pni qabul qilib "TEPISH" tugmasini bossangiz, servo motor va pnevmatika ishga tushib zarba beradi:
                          </p>

                          <div className="grid grid-cols-2 gap-2">
                            <button 
                              onClick={() => setFootballLogs(prev => ["HC-05 received: Move Forward (ENA: 200)", ...prev.slice(0, 3)])}
                              className="p-2.5 bg-[#181818] hover:bg-[#222] border border-[#333] text-slate-200 text-xs rounded-xl font-sans cursor-pointer flex items-center justify-center gap-1 font-bold"
                            >
                              ⬆️ Oldinga Yurish
                            </button>
                            <button 
                              onClick={() => setFootballLogs(prev => ["HC-05 received: Rotate Left (Spin)", ...prev.slice(0, 3)])}
                              className="p-2.5 bg-[#181818] hover:bg-[#222] border border-[#333] text-slate-200 text-xs rounded-xl font-sans cursor-pointer flex items-center justify-center gap-1 font-bold"
                            >
                              🔄 Burilish (Spin)
                            </button>
                          </div>

                          <button
                            onClick={handleFootballKick}
                            disabled={isKicking}
                            className={`w-full py-3 rounded-xl font-bold font-display text-black text-sm transition-all shadow-lg cursor-pointer ${
                              isKicking 
                                ? 'bg-amber-400 animate-pulse' 
                                : 'bg-gradient-to-r from-[#FFD700] to-amber-400 hover:from-amber-400 hover:to-yellow-500'
                            }`}
                          >
                            {isKicking ? 'ZARBA BERILDI! ⚽' : "TO'PNI TEPISH (KICK) ⚽"}
                          </button>

                          <div className="flex items-center justify-between bg-[#141414] p-3 rounded-xl border border-[#2b2b2b]">
                            <span className="text-xs font-mono text-slate-400 font-bold">Urilgan Gollar Soni:</span>
                            <span className="text-xl font-display font-black text-[#FFD700]">{footballScore} GOL</span>
                          </div>

                          <div className="p-3 bg-[#080808] border border-[#222222] rounded-xl font-mono text-[11px] text-emerald-400 h-24 overflow-y-auto space-y-1">
                            {footballLogs.map((log, index) => (
                              <div key={index}>&gt; {log}</div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 3. ROBOWAR SIMULATOR */}
                      {selectedProject.id === 'robowar' && (
                        <div className="space-y-4 text-slate-300">
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Qurol tezligini (RPM) boshqaring hamda realistik olov otuvchi (flamethrower) apparatni faollashtiring:
                          </p>

                          <div className="bg-[#050608] border border-[#2b2b2b] rounded-2xl p-4 flex flex-col items-center relative overflow-hidden">
                            <div className="flex justify-center py-4 relative w-full">
                              <div className="w-28 h-28 rounded-full border-4 border-slate-700/80 bg-slate-900 flex items-center justify-center relative shadow-2xl overflow-hidden">
                                <motion.div 
                                  animate={spinnerSpeed > 0 ? { rotate: 360 } : {}}
                                  transition={spinnerSpeed > 0 ? { repeat: Infinity, duration: Math.max(0.15, 2.5 - (spinnerSpeed / 3000)), ease: 'linear' } : {}}
                                  className="w-24 h-24 rounded-full border-4 border-dashed border-[#FFD700] flex items-center justify-center relative"
                                >
                                  <div className="w-4 h-16 bg-slate-400 absolute rounded-full" />
                                  <div className="w-16 h-4 bg-slate-400 absolute rounded-full" />
                                  <div className="w-8 h-8 rounded-full bg-[#111111] border-2 border-[#FFD700] z-10" />
                                </motion.div>
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                  <span className="text-[10px] font-mono text-slate-300 mt-16 font-bold bg-slate-950/90 px-2 py-0.5 rounded border border-slate-800">
                                    {spinnerSpeed} RPM
                                  </span>
                                </div>
                              </div>

                              {isFlamethrowing && (
                                <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center z-20">
                                  <div className="relative w-full h-full flex items-center justify-center">
                                    <motion.div 
                                      animate={{ scale: [1, 1.4, 0.8], opacity: [0.9, 0.9, 0], y: [-20, -100] }}
                                      transition={{ repeat: Infinity, duration: 0.3 }}
                                      className="w-14 h-14 rounded-full bg-gradient-to-t from-red-600 via-amber-500 to-yellow-300 blur-md absolute"
                                    />
                                    <span className="absolute bottom-2 text-xs font-bold text-red-500 animate-ping font-mono">🔥 FLAMETHROWER ACTIVE 🔥</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="flex justify-between text-xs font-mono text-slate-300">
                              <span className="flex items-center gap-1 font-bold text-white"><RotateCw className="w-3.5 h-3.5 animate-spin text-[#FFD700]" /> Po'lat Disk Tezligi:</span>
                              <span className="font-bold text-[#FFD700]">{spinnerSpeed} RPM</span>
                            </div>
                            <input
                              type="range"
                              min="0"
                              max="8000"
                              step="1000"
                              value={spinnerSpeed}
                              onChange={(e) => handleSpinnerSpeedChange(Number(e.target.value))}
                              className="w-full accent-[#FFD700] cursor-pointer"
                            />
                          </div>

                          <button
                            onClick={handleTriggerFlamethrower}
                            disabled={isFlamethrowing}
                            className={`w-full py-3 rounded-xl font-bold font-display text-white transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer ${
                              isFlamethrowing 
                                ? 'bg-red-600 animate-pulse' 
                                : 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700'
                            }`}
                          >
                            <Flame className={`w-4 h-4 ${isFlamethrowing ? 'animate-bounce' : ''}`} />
                            {isFlamethrowing ? 'OLOV OTILMOQDA...' : 'OLOV PURKASH (FLAMETHROWER)'}
                          </button>

                          <div className="p-3 bg-[#080808] border border-[#222222] rounded-xl font-mono text-[11px] text-emerald-400 h-24 overflow-y-auto space-y-1">
                            {robowarLogs.map((log, index) => (
                              <div key={index}>&gt; {log}</div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 4. SMART HOME SIMULATOR */}
                      {selectedProject.id === 'smart-home' && (
                        <div className="space-y-4 text-slate-300">
                          <p className="text-xs text-slate-400 leading-relaxed">
                            RFID eshik qulfini ochish, xona chiroqlarini yoqish hamda MQ-2 gaz datchigi xavfsizlik sirenasini sinab ko'ring:
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {/* RFID Door */}
                            <div className="p-4 bg-[#141414] border border-[#2b2b2b] rounded-xl flex flex-col items-center text-center justify-between gap-3">
                              <div className="text-xs font-mono text-slate-400">RFID Eshik:</div>
                              <div className={`p-3 rounded-full ${doorLocked ? 'bg-red-950 text-red-400 border border-red-800' : 'bg-emerald-950 text-emerald-400 border border-emerald-800'}`}>
                                {doorLocked ? <Lock className="w-6 h-6" /> : <Unlock className="w-6 h-6" />}
                              </div>
                              <div className="text-xs font-bold text-white">{doorLocked ? "Qulflangan" : "Ochiq (Ruxsat)"}</div>
                              <button
                                onClick={handleToggleDoor}
                                className="w-full py-1.5 px-3 bg-[#222] hover:bg-[#333] text-white text-xs font-bold rounded-lg cursor-pointer border border-[#444]"
                              >
                                {doorLocked ? "RFID Karta Tegizish" : "Eshikni Yopish"}
                              </button>
                            </div>

                            {/* Gas Sensor MQ-2 */}
                            <div className="p-4 bg-[#141414] border border-[#2b2b2b] rounded-xl flex flex-col items-center text-center justify-between gap-3">
                              <div className="text-xs font-mono text-slate-400">MQ-2 Gaz Datchigi:</div>
                              <div className={`p-3 rounded-full ${gasLeakAlert ? 'bg-red-600 text-white animate-bounce' : 'bg-[#222] text-slate-400'}`}>
                                <ShieldAlert className="w-6 h-6" />
                              </div>
                              <div className={`text-xs font-bold ${gasLeakAlert ? 'text-red-400 animate-pulse' : 'text-emerald-400'}`}>
                                {gasLeakAlert ? "🚨 GAZ SIZISHI!" : "Toza Havo (65 PPM)"}
                              </div>
                              <button
                                onClick={handleToggleGasAlert}
                                className={`w-full py-1.5 px-3 text-xs font-bold rounded-lg cursor-pointer border ${
                                  gasLeakAlert ? 'bg-red-600 text-white border-red-500' : 'bg-[#222] text-slate-300 border-[#444]'
                                }`}
                              >
                                {gasLeakAlert ? "Signalni O'chirish" : "Gaz Sizishini Sinash"}
                              </button>
                            </div>

                            {/* Room Light Relay */}
                            <div className="p-4 bg-[#141414] border border-[#2b2b2b] rounded-xl flex flex-col items-center text-center justify-between gap-3">
                              <div className="text-xs font-mono text-slate-400">Xona Yoritgichi (Rele):</div>
                              <div className={`p-3 rounded-full ${lightOn ? 'bg-[#FFD700]/20 text-[#FFD700] shadow-lg shadow-[#FFD700]/20' : 'bg-[#222] text-slate-500'}`}>
                                <Sun className="w-6 h-6" />
                              </div>
                              <div className="text-xs font-bold text-white">{lightOn ? "Chiroq Yoniq 💡" : "Chiroq O'chiq 🌑"}</div>
                              <button
                                onClick={() => setLightOn(!lightOn)}
                                className="w-full py-1.5 px-3 bg-[#FFD700] hover:bg-amber-400 text-black text-xs font-bold rounded-lg cursor-pointer shadow"
                              >
                                {lightOn ? "O'chirish" : "Yoqish"}
                              </button>
                            </div>
                          </div>

                          <div className="p-3 bg-[#080808] border border-[#222222] rounded-xl font-mono text-[11px] text-emerald-400 h-24 overflow-y-auto space-y-1">
                            {smartHomeLogs.map((log, index) => (
                              <div key={index}>&gt; {log}</div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 5. SMART GREENHOUSE SIMULATOR */}
                      {selectedProject.id === 'smart-greenhouse' && (
                        <div className="space-y-4 text-slate-300">
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Tuproq namligini o'zgartirib ko'ring yoki mikro-suv nasosini ishga tushiring. Fito-yoritish va harorat nazoratini tekshiring:
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Soil Moisture control */}
                            <div className="p-4 bg-[#141414] border border-[#2b2b2b] rounded-xl space-y-3">
                              <div className="flex justify-between text-xs font-mono">
                                <span className="text-slate-400 flex items-center gap-1 font-bold text-white"><Droplets className="w-4 h-4 text-cyan-400" /> Tuproq Namligi:</span>
                                <span className={`font-bold ${soilMoisture < 35 ? 'text-red-400 animate-pulse' : 'text-emerald-400'}`}>{soilMoisture}%</span>
                              </div>
                              <input
                                type="range"
                                min="10"
                                max="100"
                                value={soilMoisture}
                                onChange={(e) => setSoilMoisture(Number(e.target.value))}
                                className="w-full accent-cyan-400 cursor-pointer"
                              />
                              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                                <span>Quruq (&lt;35% Suv kerak)</span>
                                <span>Ideal (50-70%)</span>
                                <span>Ho'l</span>
                              </div>
                            </div>

                            {/* Water Pump Action */}
                            <div className="p-4 bg-[#141414] border border-[#2b2b2b] rounded-xl flex flex-col justify-between gap-2">
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-mono text-slate-400 font-bold">Avto-Suv Nasosi:</span>
                                <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${pumpRunning ? 'bg-cyan-950 text-cyan-300 border border-cyan-700 animate-pulse' : 'bg-[#222] text-slate-400'}`}>
                                  {pumpRunning ? "PUMP ACTIVE 💦" : "IDLE (Kutish)"}
                                </span>
                              </div>
                              <button
                                onClick={handleTriggerPump}
                                disabled={pumpRunning}
                                className="w-full py-2 bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white font-bold rounded-xl text-xs cursor-pointer shadow flex items-center justify-center gap-1.5"
                              >
                                <Droplets className="w-3.5 h-3.5" /> {pumpRunning ? "Sug'orilmoqda..." : "Tomchilatib Sug'orish (Nasos)"}
                              </button>
                            </div>
                          </div>

                          <div className="p-3 bg-[#080808] border border-[#222222] rounded-xl font-mono text-[11px] text-emerald-400 h-24 overflow-y-auto space-y-1">
                            {greenhouseLogs.map((log, index) => (
                              <div key={index}>&gt; {log}</div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 6. AI VISION SORTING SIMULATOR */}
                      {selectedProject.id === 'ai-vision-sorting' && (
                        <div className="space-y-4 text-slate-300">
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Konveyerga detal rangini tanlang va "Kamera Skaneri"ni bosing. AI model detalni taniydi va 4-o'qli robot qo'l uni saralaydi:
                          </p>

                          <div className="p-4 bg-[#141414] border border-[#2b2b2b] rounded-xl space-y-4">
                            <div className="flex items-center justify-between flex-wrap gap-2">
                              <span className="text-xs font-mono text-slate-400 font-bold">Konveyerdagi Detal Rangi:</span>
                              <div className="flex items-center gap-2">
                                {(['red', 'green', 'blue', 'yellow'] as const).map((color) => (
                                  <button
                                    key={color}
                                    onClick={() => handleAiScan(color)}
                                    disabled={isAiProcessing}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono uppercase cursor-pointer transition-all ${
                                      color === 'red' ? 'bg-red-900/80 hover:bg-red-700 text-red-200 border border-red-700' :
                                      color === 'green' ? 'bg-emerald-900/80 hover:bg-emerald-700 text-emerald-200 border border-emerald-700' :
                                      color === 'blue' ? 'bg-blue-900/80 hover:bg-blue-700 text-blue-200 border border-blue-700' :
                                      'bg-amber-900/80 hover:bg-amber-700 text-amber-200 border border-amber-700'
                                    }`}
                                  >
                                    {color}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Sorted Stats */}
                            <div className="grid grid-cols-4 gap-2 text-center">
                              <div className="p-2 bg-[#1b1b1b] rounded-lg border border-red-900/50">
                                <div className="text-[10px] font-mono text-red-400">Qizil (Red)</div>
                                <div className="text-lg font-bold text-white">{sortedCount.red} ta</div>
                              </div>
                              <div className="p-2 bg-[#1b1b1b] rounded-lg border border-emerald-900/50">
                                <div className="text-[10px] font-mono text-emerald-400">Yashil (Green)</div>
                                <div className="text-lg font-bold text-white">{sortedCount.green} ta</div>
                              </div>
                              <div className="p-2 bg-[#1b1b1b] rounded-lg border border-blue-900/50">
                                <div className="text-[10px] font-mono text-blue-400">Ko'k (Blue)</div>
                                <div className="text-lg font-bold text-white">{sortedCount.blue} ta</div>
                              </div>
                              <div className="p-2 bg-[#1b1b1b] rounded-lg border border-amber-900/50">
                                <div className="text-[10px] font-mono text-amber-400">Sariq (Yellow)</div>
                                <div className="text-lg font-bold text-white">{sortedCount.yellow} ta</div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-[#080808] border border-[#222222] rounded-xl font-mono text-[11px] text-emerald-400 h-24 overflow-y-auto space-y-1">
                            {aiLogs.map((log, index) => (
                              <div key={index}>&gt; {log}</div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 7. IOT TELEGRAM BOT SIMULATOR */}
                      {selectedProject.id === 'iot-telegram-bot' && (
                        <div className="space-y-4 text-slate-300">
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Telegram Bot orqali ESP32 mikrokontrolleriga masofaviy buyruqlar yuboring va jonli telemetriya hisobotini oling:
                          </p>

                          {/* Chat UI */}
                          <div className="bg-[#0e1621] border border-[#1f2d3d] rounded-2xl p-4 space-y-3 shadow-inner">
                            <div className="flex items-center justify-between pb-2 border-b border-[#1f2d3d]">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xs">
                                  🤖
                                </div>
                                <div>
                                  <div className="text-xs font-bold text-white">@Sadikov_IoT_Bot</div>
                                  <div className="text-[10px] text-blue-400 font-mono">bot • active</div>
                                </div>
                              </div>
                              <span className="text-[10px] font-mono text-slate-400 bg-black/40 px-2 py-0.5 rounded">
                                ESP32 Wi-Fi
                              </span>
                            </div>

                            {/* Chat Messages */}
                            <div className="space-y-2 h-44 overflow-y-auto p-1 font-sans text-xs">
                              {botMessages.map((msg, i) => (
                                <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                  <div className={`p-2.5 rounded-2xl max-w-[85%] whitespace-pre-line ${
                                    msg.sender === 'user' 
                                      ? 'bg-blue-600 text-white rounded-br-none' 
                                      : 'bg-[#182533] text-slate-200 rounded-bl-none border border-[#2b3e52]'
                                  }`}>
                                    <div>{msg.text}</div>
                                    <div className="text-[9px] text-slate-400 text-right mt-1 font-mono">{msg.time}</div>
                                  </div>
                                </div>
                              ))}
                            </div>

                            {/* Quick Command Buttons */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-2 border-t border-[#1f2d3d]">
                              <button
                                onClick={() => handleSendBotCmd('/status')}
                                className="p-1.5 bg-[#182533] hover:bg-blue-900/60 border border-[#2b3e52] text-xs font-mono text-blue-300 rounded-lg cursor-pointer"
                              >
                                📊 /status
                              </button>
                              <button
                                onClick={() => handleSendBotCmd('/light_toggle')}
                                className="p-1.5 bg-[#182533] hover:bg-blue-900/60 border border-[#2b3e52] text-xs font-mono text-blue-300 rounded-lg cursor-pointer"
                              >
                                💡 /light_toggle
                              </button>
                              <button
                                onClick={() => handleSendBotCmd('/pump')}
                                className="p-1.5 bg-[#182533] hover:bg-blue-900/60 border border-[#2b3e52] text-xs font-mono text-blue-300 rounded-lg cursor-pointer"
                              >
                                💧 /pump
                              </button>
                              <button
                                onClick={() => handleSendBotCmd('/door')}
                                className="p-1.5 bg-[#182533] hover:bg-blue-900/60 border border-[#2b3e52] text-xs font-mono text-blue-300 rounded-lg cursor-pointer"
                              >
                                🚪 /door
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                    </div>

                    {/* Features list */}
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-widest text-[#FFD700] mb-3 font-bold">
                        Asosiy Texnik Xususiyatlari & Imkoniyatlari
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {selectedProject.features.map((feature, i) => (
                          <div key={i} className="flex items-start gap-2.5 bg-[#181818] p-3 rounded-xl border border-[#2b2b2b]">
                            <CheckCircle2 className="w-4 h-4 text-[#FFD700] shrink-0 mt-0.5" />
                            <span className="text-xs text-slate-300 leading-relaxed font-sans">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  /* CODE VIEW */
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-mono uppercase tracking-widest text-[#FFD700] font-bold flex items-center gap-1.5">
                        <Code2 className="w-4 h-4" /> Dastur Manba Kodi ({selectedProject.codeLanguage.toUpperCase()})
                      </h4>
                      <span className="text-xs font-mono text-slate-400 bg-[#1e1e1e] px-2.5 py-1 rounded border border-[#333]">
                        Robbit Academy Verified
                      </span>
                    </div>

                    <div className="relative rounded-2xl bg-[#090a0f] border border-[#2b2b2b] p-4 font-mono text-xs overflow-x-auto text-slate-200">
                      <pre className="leading-relaxed">
                        <code>{selectedProject.codeSnippet}</code>
                      </pre>
                    </div>
                  </div>
                )}

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
