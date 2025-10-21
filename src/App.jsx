import React, { useState, useEffect, useRef } from "react";

const allLetters = [
  "ا", "ب", "ت", "ث", "ن", "م", "س", "ك", "ل", "ر", "ف", "ع",
  "ق", "ح", "د", "ج", "خ", "ش", "ص", "ض", "ط", "ظ", "ز", "ذ",
  "غ", "و", "ي", "ه", "ء"
];

const arabicWords = [
  "بيت", "كتب", "مدرسة", "طالب", "جميل", "صغير", "كبير", "قلم", "ورقة",
  "عمل", "وقت", "سماء", "شمس", "قمر", "نور", "ليل", "نهار", "طريق", "سعيد",
  "أمل", "قوي", "سهل", "صعب", "نجاح", "صدق", "فرح", "قلب", "حب", "علم",
  "أرض", "بحر", "نهر", "جبل", "ورد", "هواء", "عين", "رجل", "امرأة", "ولد"
];

export default function App() {
  const [learnedCount, setLearnedCount] = useState(
    () => Number(localStorage.getItem("learnedCount")) || 3
  );
  const [currentText, setCurrentText] = useState("");
  const [userInput, setUserInput] = useState("");
  const [accuracy, setAccuracy] = useState(100);
  const [wpm, setWpm] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const inputRef = useRef(null);

  const learnedLetters = allLetters.slice(0, learnedCount);

  const generateWords = () => {
    const filtered = arabicWords.filter(word =>
      [...word].every(ch => learnedLetters.includes(ch))
    );
    const selected = filtered.sort(() => 0.5 - Math.random()).slice(0, 20);
    return selected.join(" ");
  };

  useEffect(() => {
    const savedText = localStorage.getItem("currentText");
    setCurrentText(savedText || generateWords());
  }, [learnedCount]);

  useEffect(() => {
    localStorage.setItem("learnedCount", learnedCount);
    localStorage.setItem("currentText", currentText);
  }, [learnedCount, currentText]);

  const handleChange = (e) => {
    const value = e.target.value;
    if (!startTime) setStartTime(Date.now());
    setUserInput(value);

    const correct = currentText.slice(0, value.length);
    const correctChars = [...value].filter((c, i) => c === correct[i]).length;
    const acc = Math.round((correctChars / value.length) * 100) || 100;
    setAccuracy(acc);

    if (value === currentText) {
      const duration = (Date.now() - startTime) / 1000 / 60;
      const words = currentText.split(" ").length;
      setWpm(Math.round(words / duration));

      if (acc >= 90 && learnedCount < allLetters.length) {
        setLearnedCount(learnedCount + 1);
      }

      setUserInput("");
      setCurrentText(generateWords());
      setStartTime(null);
    }
  };

  const getCharClass = (char, i) => {
    if (!userInput[i]) return "text-white";
    if (userInput[i] === char) return "text-green-500";
    return "text-red-500";
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gray-800 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-50">🎯 تمارين الطباعة بالعربية</h1>

      <div className="w-full max-w-3xl bg-slate-900 rounded-2xl shadow-md p-6 text-right">
        <div className="mb-4 flex justify-between text-sm text-white">
          <span>الدقة: {accuracy}%</span>
          <span>السرعة: {wpm} WPM</span>
        </div>

        <div className="h-2 bg-gray-200 rounded-full mb-4">
          <div
            className="h-full bg-green-500 rounded-full transition-all"
            style={{ width: `${(learnedCount / allLetters.length) * 100}%` }}
          />
        </div>

        <p className="text-lg leading-relaxed font-mono wrap-break-words mb-4  ">
          {[...currentText].map((char, i) => (
            <span key={i} className={getCharClass(char, i)}>
              {char}
            </span>
          ))}
        </p>

        <input
          ref={inputRef}
          value={userInput}
          onChange={handleChange}
          autoFocus
          className="w-full border text-white border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-green-400 text-lg"
          placeholder="ابدأ الكتابة هنا..."
        />

        <div className="mt-4 text-center text-gray-50 text-sm">
          الحروف التي تم تعلمها:{" "}
          <span className="font-semibold text-green-600">
            {learnedLetters.join(" ")}
          </span>
        </div>
      </div>
    </div>
  );
}