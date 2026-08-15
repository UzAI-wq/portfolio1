import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Code2, Cpu, Hammer, BarChart3, Play, RefreshCw, CheckCircle2 } from 'lucide-react';

export default function AcademySkills() {
  const [activeTab, setActiveTab] = useState<'arduino' | 'mechanics' | 'soldering' | 'pitch'>('arduino');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);
  const [simulationStep, setSimulationStep] = useState(0);

  const skillsData = {
    arduino: {
      title: "Arduino & Sxema Muhandisligi",
      desc: "Arduino mikrokontrollerlari bilan ishlash, tranzistorlar, relelar, rezistorlar va turli datchiklarni (ultratovushli, infraqizil) C++ tilida optimal dasturlash.",
      techs: ["C++ (Arduino)", "Arduino IDE", "Microcontrollers", "Input/Output pins", "Analog & Digital Signals", "Schematic Blueprints"],
      snippet: `// RoboSumo datchikli harakat kodi - Qahramonjon
#define LEFT_MOTOR_SPEED 5
#define RIGHT_MOTOR_SPEED 6
#define ULTRASONIC_PIN 3 // Masofa datchigi pin

void setup() {
  Serial.begin(9600);
  pinMode(LEFT_MOTOR_SPEED, OUTPUT);
  pinMode(RIGHT_MOTOR_SPEED, OUTPUT);
  pinMode(ULTRASONIC_PIN, INPUT);
}

void loop() {
  int distance = readUltrasonicDistance();
  Serial.print("Masofa: ");
  Serial.println(distance);
  
  if (distance < 30) { // Raqib 30 sm ichida bo'lsa
    attackRival();
  } else {
    spinToFindRival();
  }
  delay(100);
}

void attackRival() {
  analogWrite(LEFT_MOTOR_SPEED, 255); // To'liq tezlik
  analogWrite(RIGHT_MOTOR_SPEED, 255);
}

void spinToFindRival() {
  analogWrite(LEFT_MOTOR_SPEED, 120); // Sekin aylanib qidirish
  analogWrite(RIGHT_MOTOR_SPEED, 0);
}`,
      simulationLogs: [
        "Initializing Arduino IDE compiler...",
        "Compiling sadikov_qahramonjon_robosumo.ino...",
        "Sketch uses 444 bytes (1%) of program storage space.",
        "Global variables use 9 bytes (0%) of dynamic memory.",
        "Uploading code to Board via COM3 Serial Port...",
        "Upload complete! Running microcontroller loop...",
        "-----------------------------------------",
        "COM3 Serial Output: Initialized success.",
        "Masofa: 85cm | Status: Raqib yo'q. Aylanish rejimida...",
        "Masofa: 62cm | Status: Raqib yo'q. Aylanish rejimida...",
        "Masofa: 24cm | Status: RAQIB TOPILDI! Hujum boshlandi!",
        "Pin 5 & 6 (PWM Out): 255 (Full Power to DC Motors)",
        "Masofa: 12cm | Status: Raqib surib chiqarilmoqda...",
        "Masofa: 95cm | Status: Raqib maydondan chiqib ketdi. G'alaba!"
      ]
    },
    mechanics: {
      title: "Robo-Mexanika va Motorlar",
      desc: "Robot shassilarini yig'ish, servo motorlar va L298N motor drayverlari yordamida g'ildiraklar harakatini hamda to'p tepish, zarba berish mexanizmlarini yaratish.",
      techs: ["L298N Motor Driver", "Servo Motors", "DC Reductors", "Infrared Line Sensors", "Chassis Design", "Battery Systems (Li-ion)"],
      snippet: `// Tobofutbol (Robot Football) to'p tepish kodi
#define KICK_SERVO_PIN 9
#define LEFT_FORWARD 10
#define RIGHT_FORWARD 11

void setup() {
  pinMode(KICK_SERVO_PIN, OUTPUT);
  pinMode(LEFT_FORWARD, OUTPUT);
  pinMode(RIGHT_FORWARD, OUTPUT);
}

void loop() {
  // Bluetoothdan keladigan buyruqlarni qabul qilish (masalan, 'S' -> zarba)
  if (Serial.available()) {
    char cmd = Serial.read();
    if (cmd == 'S') {
      performKickZarba();
    }
  }
}

void performKickZarba() {
  // Servo motor orqali to'pga tezkor va kuchli zarba berish
  digitalWrite(KICK_SERVO_PIN, HIGH);
  delay(150); // Tezkor urish vaqti
  digitalWrite(KICK_SERVO_PIN, LOW);
  delay(200); // Orqaga qaytish vaqti
}`,
      simulationLogs: [
        "Initializing Robbit Board Core drivers...",
        "L298N motor driver test: OK (Voltage 7.4V)",
        "Servo Motor calibration: Home angle set to 0°",
        "Awaiting Bluetooth signal on HC-05 Receiver Module...",
        "Bluetooth: Connected to SAD1KOV__ Android Control App",
        "Received command: 'F' (Move Forward)",
        "Applying PWM 200 on PIN 10 & 11: Driving forward...",
        "Received command: 'S' (Strike Ball Signal)",
        "Executing performKickZarba()...",
        "KICK_SERVO_PIN -> Pulse generated. Strike Arm active!",
        "Zarba muvaffaqiyatli amalga oshirildi! GOL! ⚽",
        "Servo reset to original state."
      ]
    },
    soldering: {
      title: "Elektronika & Payvandlash (Soldering)",
      desc: "Simlar, diodlar, rezistorlar va mikrosxemalarni lehimlash moslamasi (soldering iron) bilan ishonchli va xavfsiz ulash hamda multimetr orqali tekshirish.",
      techs: ["Soldering Iron", "Tin Wire & Rosin", "Multimeter Tests", "Breadboard Prototyping", "Safety Glasses", "Buzzer Warning Systems"],
      snippet: `// Robot sxemasi xavfsizlik va quvvat indikatori
#define VOLTAGE_READ_PIN A0
#define ERROR_BUZZER 8
#define LED_INDICATOR 13

void setup() {
  pinMode(ERROR_BUZZER, OUTPUT);
  pinMode(LED_INDICATOR, OUTPUT);
}

void loop() {
  int sensorValue = analogRead(VOLTAGE_READ_PIN);
  float voltage = sensorValue * (5.0 / 1023.0) * 2; // Batareya kuchlanishi
  
  if (voltage < 6.4) { // Akkumulyator quvvati kritik kamaysa
    digitalWrite(LED_INDICATOR, HIGH);
    triggerLowBatteryBuzzer();
  } else {
    digitalWrite(LED_INDICATOR, LOW);
  }
  delay(1000);
}

void triggerLowBatteryBuzzer() {
  tone(ERROR_BUZZER, 1000, 500); // 1kHz tovush, 500ms davomiylik
}`,
      simulationLogs: [
        "Connecting Multimeter probes to VCC and GND pins...",
        "Current Voltage detected: 7.21V (Good level)",
        "Checking soldering joints on Shield Shield board...",
        "Continuous test: PIN 13 -> LED Board path connected.",
        "Continuous test: PIN 8 -> Buzzer board path connected.",
        "Launching low battery simulation...",
        "Input voltage forced drop: A0 reading: 310 (~3.03V scale -> 6.06V battery)",
        "Voltage is under 6.4V limit!",
        "LED_INDICATOR -> HIGH (Red LED glowing)",
        "Buzzer Active: Sounding alarm 'Beep' 1000Hz...",
        "Simulation successfully finished. Hardware logic works!"
      ]
    },
    pitch: {
      title: "Startupfest Taqdimot Mahorati",
      desc: "Arduino datchikli robotimizni hakamlarga mukammal ko'rsatish, uning texnik afzalliklari va real hayotdagi foydasini 3 daqiqada tushuntira olish siri.",
      techs: ["Robot Demo", "Problem Solving", "Public Speaking", "Handling Tough Questions", "Ferghana Pitching", "Team Presentation"],
      snippet: `# "STARTUPFEST" Robot Demo Plan by Qahramonjon
## 1. Kirish va O'zimni Tanishtirish
- Ismim Qahramonjon, 13 yoshdaman. Robbit Akademiyasida 2 yildan beri amaliy robotlar yasayman.

## 2. Bizning Robotning Muammosi & Yechimi
- Inson hayoti uchun xavfli bo'lgan kichik hududlarni o'rganish yoki datchiklar orqali avtomatik nazorat qilish.
- Biz yaratgan robot arzon detallardan yig'ilgan, mukammal C++ dasturida ishlaydi.

## 3. Amaliy Demonstration (Eng hayajonli qism)
- Robotni stol ustiga tushirib datchiklar yordamida raqibini qanday surib chiqarayotganini yoki to'pni qanday tepayotganini ko'rsatish.

## 4. Hakamlarning savollariga tayyor javoblar:
- "Sxemalarni kim yig'di?" -> "Hammasini o'z qo'llarim bilan o'qituvchim yordamida yig'ganman!"`,
      simulationLogs: [
        "Loading Pitch Presentation outline: 'Startupfest 2025'...",
        "Setting 3-minute strict countdown timer...",
        "Presenter: Sadikov Qahramonjon (Age 13) takes the stage.",
        "Qahramonjon: 'Assalomu alaykum hakamlar! Men 13 yoshdaman va bugun...' ",
        "Showing robot's main chassis and battery system to judges...",
        "Demonstrating active ultrasonic tracking: Robot targets obstacle instantly!",
        "Judges are impressed by the compact design and 100% working Arduino code.",
        "Timer: 1 minute remaining. Explaining the low budget of the project.",
        "Qahramonjon: 'Ushbu loyihani yig'ishga juda kam xarajat ketgan, lekin foydasi...' ",
        "Judges Ask: 'Kodni o'zingiz yozganingizga ishonchingiz komilmi?'",
        "Response: 'Albatta, loop ichidagi readUltrasonic funksiyasini darsda yozganmiz!'",
        "Pitch ended. Score: 9.8 / 10. -> TOP 10 IN FERGHANA! 🏆"
      ]
    }
  };

  const currentSkill = skillsData[activeTab];

  // Handles clicking the simulation run button
  const startSimulation = () => {
    setIsSimulating(true);
    setSimulationLogs([]);
    setSimulationStep(0);
  };

  useEffect(() => {
    if (isSimulating) {
      if (simulationStep < currentSkill.simulationLogs.length) {
        const timer = setTimeout(() => {
          setSimulationLogs((prev) => [...prev, currentSkill.simulationLogs[simulationStep]]);
          setSimulationStep((prev) => prev + 1);
        }, 300);
        return () => clearTimeout(timer);
      } else {
        setIsSimulating(false);
      }
    }
  }, [isSimulating, simulationStep, activeTab]);

  // Clean logs if active tab changes
  useEffect(() => {
    setSimulationLogs([]);
    setIsSimulating(false);
    setSimulationStep(0);
  }, [activeTab]);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-transparent">
      {/* Dynamic Grid Background overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e903_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e903_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-cyan-400 tracking-wider uppercase mb-3 shadow-md"
          >
            <Cpu className="w-3.5 h-3.5 animate-spin text-cyan-400" /> O'quv Dasturi & Amaliyot
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-slate-100 tracking-tight">
            Akademiya va <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-400">Amaliy Sandbox</span>
          </h2>
          
          <p className="text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
            Robbit Akademiyasida 2 yilda o'rgangan mukammal datchikli robototexnika yo'nalishlarim. Quyida datchikli kodlarimni o'qing va "Bajarish" tugmasini bosib, robot mikrokontrollerining jonli tahlilini sinab ko'ring!
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {[
            { id: 'arduino', label: 'Arduino & C++', icon: <Cpu className="w-4 h-4" /> },
            { id: 'mechanics', label: 'Mexanika & Motorlar', icon: <Code2 className="w-4 h-4" /> },
            { id: 'soldering', label: 'Elektronika & Lehim', icon: <Hammer className="w-4 h-4" /> },
            { id: 'pitch', label: 'Startupfest Taqdimot', icon: <BarChart3 className="w-4 h-4" /> }
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all border cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-950/80 to-purple-950/80 border-cyan-500/40 text-cyan-400 shadow-lg shadow-cyan-500/5 scale-[1.02]'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Core Workspace Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Description & Tech Badges */}
          <motion.div
            key={`desc-${activeTab}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-4 flex flex-col justify-between p-6 sm:p-8 bg-slate-900/60 border border-slate-800 rounded-2xl relative shadow-2xl backdrop-blur-md"
          >
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest font-bold block mb-2">
                O'quv Moduli
              </span>
              <h3 className="text-2xl font-display font-black text-slate-100 mb-4">
                {currentSkill.title}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                {currentSkill.desc}
              </p>

              <div className="border-t border-slate-800 pt-6 mb-6">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-3">
                  Texnik elementlar & datchiklar:
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentSkill.techs.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-slate-300 font-bold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-950/80 border border-cyan-500/30 rounded-xl flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />
              <p className="text-xs text-slate-300 font-medium">
                sad1kov__ tomonidan 100% mustaqil tarzda sinovdan o'tgan.
              </p>
            </div>
          </motion.div>

          {/* Right Block: Dynamic Interactive Code Sandbox Simulator */}
          <div className="lg:col-span-8 flex flex-col rounded-2xl border border-slate-800 bg-[#050608] overflow-hidden shadow-2xl relative">
            
            {/* Window bar */}
            <div className="flex items-center justify-between px-5 py-3 bg-[#0d1017] border-b border-[#1f2937]">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  {activeTab === 'pitch' ? 'presentation_structure.md' : `sadikov_qahramonjon_${activeTab}_code.${activeTab === 'arduino' || activeTab === 'mechanics' || activeTab === 'soldering' ? 'ino' : 'md'}`}
                </span>
              </div>
              <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-semibold">
                Robbit Compiler v3.1
              </div>
            </div>

            {/* Split Screen Container */}
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-800/80 min-h-[420px]">
              
              {/* Code Panel */}
              <div className="p-5 font-mono text-xs overflow-y-auto max-h-[420px] bg-[#07090e] text-slate-300 relative group">
                <pre className="whitespace-pre-wrap selection:bg-cyan-500/20">{currentSkill.snippet}</pre>
                
                {/* Visual marker */}
                <div className="absolute top-4 right-4 p-1 bg-slate-900 rounded border border-slate-800 opacity-60 text-[10px]">
                  {activeTab === 'pitch' ? 'MD' : 'INO'}
                </div>
              </div>

              {/* Console / Simulator Panel */}
              <div className="p-5 bg-black text-emerald-400 font-mono text-xs flex flex-col justify-between min-h-[220px] md:min-h-auto max-h-[420px] overflow-y-auto">
                <div className="flex-1 space-y-2 overflow-y-auto pb-4 max-h-[320px]">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 border-b border-slate-800/60 pb-1.5 mb-2">
                    <span>LIVE ARDUINO BOARD SERIAL MONITOR</span>
                    <span>COM3 BAJARISH</span>
                  </div>
                  
                  {/* Idle State */}
                  {simulationLogs.length === 0 && !isSimulating && (
                    <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-12">
                      <Terminal className="w-12 h-12 mb-3 text-slate-600 animate-pulse" />
                      <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Board Tayyor</p>
                      <p className="text-[11px] text-slate-500 mt-1 max-w-[200px]">
                        "Bajarish" tugmasini bosing va kontroller sinovini ko'ring!
                      </p>
                    </div>
                  )}

                  {/* Log entries */}
                  {simulationLogs.map((log, index) => {
                    const isError = log.includes('WARNING') || log.includes('error') || log.includes('Low Battery');
                    const isSuccess = log.includes('success') || log.includes('OK') || log.includes('Connected') || log.includes('GOL') || log.includes("G'alaba") || log.includes('TOP 10');
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`leading-relaxed ${
                          isError ? 'text-amber-400' : isSuccess ? 'text-cyan-400' : 'text-emerald-500/90'
                        }`}
                      >
                        <span className="text-slate-600 select-none mr-2">$&gt;</span>
                        {log}
                      </motion.div>
                    );
                  })}

                  {/* Active Loading Marker */}
                  {isSimulating && (
                    <div className="flex items-center gap-1.5 text-cyan-400 py-1">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Kodni tahlil qilish va yuklash...</span>
                    </div>
                  )}
                </div>

                {/* Control Footer */}
                <div className="border-t border-slate-800/80 pt-3 flex items-center justify-between bg-black z-10">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                    {isSimulating ? "Ulanish faol" : "COM3 Serial Port"}
                  </span>
                  
                  <button
                    onClick={startSimulation}
                    disabled={isSimulating}
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 disabled:text-slate-500 text-black font-semibold rounded-lg font-sans transition-all text-xs hover:scale-105 cursor-pointer"
                  >
                    {isSimulating ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Yuklanmoqda
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-black" /> Bajarish
                      </>
                    )}
                  </button>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
