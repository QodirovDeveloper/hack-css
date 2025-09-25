import React, { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

const API = "https://68d4b142e29051d1c0abd1b4.mockapi.io/hackercss";
const GAME_API = "https://68d4b142e29051d1c0abd1b4.mockapi.io/game/1";

// Qo‘shimcha useEffect (bg rangini boshqarish uchun)
export function useBodyFeedback(feedback) {
  useEffect(() => {
    if (feedback === "correct") {
      document.body.classList.add("bg-correct");
    } else if (feedback === "wrong") {
      document.body.classList.add("bg-wrong");
    }

    if (feedback) {
      const timeout = setTimeout(() => {
        document.body.classList.remove("bg-correct");
        document.body.classList.remove("bg-wrong");
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [feedback]);
}

const SAVOLLAR = [
  {
    question: "Qaysi teg 1-bosqichli sarlavha uchun ishlatiladi?",
    options: ["<h0></h0>", "<H1></H1>", "<h1></h1>"],
    correct: 2,
  },
  {
    question: "CSS da qizil rangni qanday yozamiz?",
    options: ["color == red;", "color: red;", "colour: red;"],
    correct: 1,
  },
  {
    question: "HTML da paragraflar qaysi teg bilan yoziladi?",
    options: ["<p></p>", "<para></para>", "<text></text>"],
    correct: 0,
  },
  {
    question: "HTML hujjatining sarlavhasi qaysi teg ichida yoziladi?",
    options: ["<title>", "<head>", "<header>"],
    correct: 0,
  },
  {
    question: "Rasm qo‘shish uchun qaysi teg ishlatiladi?",
    options: ["<img>", "<picture>", "<src>"],
    correct: 0,
  },
  {
    question: "Havola (link) yaratish uchun qaysi tegdan foydalanamiz?",
    options: ["<a>", "<link>", "<href>"],
    correct: 0,
  },
  {
    question: "Ro‘yxat elementini belgilash uchun qaysi teg ishlatiladi?",
    options: ["<ul>", "<li>", "<ol>"],
    correct: 1,
  },
  {
    question: "CSS da fon rangini belgilash uchun qaysi xossa ishlatiladi?",
    options: ["background-color", "color", "bgcolor"],
    correct: 0,
  },
  {
    question: "HTML da eng kichik sarlavha qaysi teg?",
    options: ["<h6>", "<small>", "<p>"],
    correct: 0,
  },
  {
    question:
      "CSS da matnni markazga joylashtirish uchun qaysi xossa ishlatiladi?",
    options: ["text-align: center;", "align: center;", "margin: auto;"],
    correct: 0,
  },
  {
    question: "HTML da jadval yaratish uchun qaysi teg ishlatiladi?",
    options: ["<table>", "<tab>", "<grid>"],
    correct: 0,
  },
  {
    question: "Jadval satrini yaratish uchun qaysi teg ishlatiladi?",
    options: ["<tr>", "<td>", "<th>"],
    correct: 0,
  },
  {
    question: "Jadval ustunini belgilash uchun qaysi teg ishlatiladi?",
    options: ["<td>", "<tr>", "<th>"],
    correct: 0,
  },
  {
    question: "Form yaratish uchun qaysi teg ishlatiladi?",
    options: ["<form>", "<input>", "<button>"],
    correct: 0,
  },
  {
    question:
      "CSS da shrift o‘lchamini belgilash uchun qaysi xossa ishlatiladi?",
    options: ["font-size", "text-size", "size"],
    correct: 0,
  },
  {
    question: "HTML fayllar qaysi kengaytma bilan saqlanadi?",
    options: [".html", ".htm", ".xml"],
    correct: 0,
  },
  {
    question: "CSS fayllarini HTML ga ulash uchun qaysi teg ishlatiladi?",
    options: ["<css>", "<link>", "<style>"],
    correct: 1,
  },
  {
    question: "Ichki (inline) CSS yozish uchun qaysi atributdan foydalaniladi?",
    options: ["class", "id", "style"],
    correct: 2,
  },
  {
    question:
      "HTML da foydalanuvchi matn kiritishi uchun qaysi teg ishlatiladi?",
    options: ["<textarea>", "<input>", "<text>"],
    correct: 1,
  },
  {
    question:
      "Rasmga muqobil matn (alt text) berish uchun qaysi atribut ishlatiladi?",
    options: ["src", "alt", "title"],
    correct: 1,
  },
  {
    question:
      "CSS da element chegarasini berish uchun qaysi xossa ishlatiladi?",
    options: ["border", "outline", "frame"],
    correct: 0,
  },
  {
    question:
      "CSS da element orasidagi tashqi bo‘shliq qaysi xossa bilan belgilanadi?",
    options: ["margin", "padding", "space"],
    correct: 0,
  },
  {
    question:
      "CSS da element ichidagi ichki bo‘shliq qaysi xossa bilan belgilanadi?",
    options: ["margin", "padding", "gap"],
    correct: 1,
  },
  {
    question: "HTML da tartiblangan ro‘yxat uchun qaysi teg ishlatiladi?",
    options: ["<ul>", "<ol>", "<li>"],
    correct: 1,
  },
  {
    question:
      "CSS da elementlarni yonma-yon joylashtirish uchun qaysi xossa ishlatiladi?",
    options: ["display", "float", "position"],
    correct: 0,
  },
];

export default function App() {
  const urlParams = new URLSearchParams(window.location.search);
  const isAdmin = urlParams.get("admin") === "true";
  return <div>{isAdmin ? <AdminPanel /> : <UserGame />}</div>;
}

// 👨‍🏫 Admin panel with START button
function AdminPanel() {
  const [players, setPlayers] = useState([]);
  const [startTime, setStartTime] = useState(null);
  const [remaining, setRemaining] = useState(null);

  useEffect(() => {
    fetchPlayers();
    fetchGameTime();
    const interval = setInterval(() => {
      fetchPlayers();
      fetchGameTime();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!startTime) return;

    const interval = setInterval(() => {
      const now = new Date();
      const start = new Date(startTime);
      const end = new Date(start.getTime() + 10 * 60000); // 10 daqiqa
      const diff = end - now;

      if (diff <= 0) {
        setRemaining("00:00");
        clearInterval(interval);
      } else {
        const min = Math.floor(diff / 60000);
        const sec = Math.floor((diff % 60000) / 1000);
        setRemaining(
          `${min.toString().padStart(2, "0")}:${sec
            .toString()
            .padStart(2, "0")}`
        );
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime]);

  const fetchPlayers = async () => {
    const res = await axios.get(API);
    const sorted = res.data.sort((a, b) => b.score - a.score);
    setPlayers(sorted);
  };

  const fetchGameTime = async () => {
    const res = await axios.get(GAME_API);
    setStartTime(res.data.startTime);
  };

  const startGame = async () => {
    const now = new Date().toISOString();
    await axios.put(GAME_API, { startTime: now });
    setStartTime(now);
  };

  return (
    <div className="box admin">
      <h1>📊 Admin Panel</h1>
      <p>
        <strong>O‘yin Boshlanish Vaqti:</strong>{" "}
        {startTime
          ? new Date(startTime).toLocaleString("uz-UZ", {
              // day: "2-digit",
              // month: "long",
              hour: "2-digit",
              minute: "2-digit",
            })
          : "Boshlanmagan"}
      </p>

      <p style={{fontSize: "30px"}}>
        <strong>⏳ Qolgan Vaqt:</strong> {remaining || "Hisoblanmoqda..."}
      </p>

      <button onClick={startGame}>🟢 O‘yin Boshlash</button>

      <table>
        <thead>
          <tr>
            <th>Ism</th>
            {/* <th>Parol</th> */}
            <th>Ball</th>
            <th>Level</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {players.map((p) => (
            <tr key={p.id}>
              <td>{p.username}</td>
              {/* <td>{p.password}</td> */}
              <td>{p.score}</td>
              <td>{p.level}</td>
              <td>{p.finished ? "✅ Tugatdi" : "⏳ Jarayonda"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 👶 Foydalanuvchi o‘yini
function UserGame() {
  const [ism, setIsm] = useState("");
  const [parol, setParol] = useState("");
  const [me, setMe] = useState(null);
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [allowGuess, setAllowGuess] = useState(false);
  const [targetId, setTargetId] = useState("");
  const [guess, setGuess] = useState("");
  const [guessOptions, setGuessOptions] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [startTime, setStartTime] = useState(null);
  const [remaining, setRemaining] = useState(null);

  useBodyFeedback(feedback);

  useEffect(() => {
    fetchGameTime();
    const int = setInterval(fetchPlayers, 5000);
    return () => clearInterval(int);
  }, []);

  const fetchPlayers = async () => {
    const res = await axios.get(API);
    setPlayers(res.data);
    if (me) {
      const updated = res.data.find((u) => u.id === me.id);
      if (updated) setMe(updated);
    }
  };

  const fetchGameTime = async () => {
    const res = await axios.get(GAME_API);
    setStartTime(res.data.startTime);
  };

  // timer hisoblash
  useEffect(() => {
    if (!startTime) return;

    const interval = setInterval(() => {
      const now = new Date();
      const start = new Date(startTime);
      const end = new Date(start.getTime() + 10 * 60000); // 10 min
      const diff = end - now;

      if (diff <= 0) {
        setRemaining("00:00");
        clearInterval(interval);
      } else {
        const min = Math.floor(diff / 60000);
        const sec = Math.floor((diff % 60000) / 1000);
        setRemaining(
          `${min.toString().padStart(2, "0")}:${sec
            .toString()
            .padStart(2, "0")}`
        );
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime]);

  useEffect(() => {
    const int = setInterval(() => {
      setAllowGuess(true);
      setTimeout(() => setAllowGuess(false), 55000);
    }, 60000);
    return () => clearInterval(int);
  }, []);

  const handleJoin = async (e) => {
    e.preventDefault();
    if (!ism || !parol) return;
    setLoading(true);
    const res = await axios.get(API);
    const existing = res.data.find(
      (u) => u.username === ism && u.password === parol
    );

    if (existing) {
      setMe(existing);
    } else {
      const newUser = {
        username: ism,
        password: parol,
        score: 0,
        level: 0,
        finished: false,
      };
      const post = await axios.post(API, newUser);
      setMe(post.data);
    }
    setLoading(false);
    fetchPlayers();
  };

  const handleAnswer = async (index) => {
    const correctIndex = SAVOLLAR[me.level].correct;
    const isCorrect = index === correctIndex;
    setFeedback(isCorrect ? "correct" : "wrong");
    setTimeout(() => setFeedback(null), 2000);

    const newScore = isCorrect ? me.score + 1 : me.score;
    const newLevel = me.level + 1;
    const isFinished = newLevel >= SAVOLLAR.length;

    const updated = {
      ...me,
      score: newScore,
      level: newLevel,
      finished: isFinished,
    };

    const res = await axios.put(`${API}/${me.id}`, updated);
    setMe(res.data);
    fetchPlayers();
  };

  const prepareGuessOptions = (victim) => {
    const passwords = players
      .filter((p) => p.id !== victim.id)
      .map((p) => p.password);
    const shuffled = passwords.sort(() => 0.5 - Math.random()).slice(0, 2);
    shuffled.push(victim.password);
    return shuffled.sort(() => 0.5 - Math.random());
  };

  const handleSelectTarget = (e) => {
    const id = e.target.value;
    setTargetId(id);
    const target = players.find((p) => p.id === id);
    if (target) {
      const options = prepareGuessOptions(target);
      setGuessOptions(options);
    }
  };

  const handleGuess = async (e) => {
    e.preventDefault();
    const victim = players.find((p) => p.id === targetId);
    if (!victim) return;

    const isCorrect = guess === victim.password;
    setFeedback(isCorrect ? "correct" : "wrong");
    setTimeout(() => setFeedback(null), 2000);

    if (isCorrect) {
      await axios.put(`${API}/${me.id}`, {
        ...me,
        score: me.score + victim.score,
      });
      await axios.put(`${API}/${victim.id}`, {
        ...victim,
        score: 0,
        finished: true,
      });
    } else {
      await axios.put(`${API}/${me.id}`, {
        ...me,
        score: Math.max(0, me.score - 1),
      });
    }

    setGuess("");
    setTargetId("");
    setGuessOptions([]);
    fetchPlayers();
  };

  if (!startTime) return <p>⏳ O‘yin boshlanishini kutyapmiz...</p>;

  if (!me) {
    return (
      <div className="box">
        <h1>HackCSS — O‘yin</h1>
        <form onSubmit={handleJoin}>
          <input
            type="text"
            placeholder="Ismingiz"
            value={ism}
            onChange={(e) => setIsm(e.target.value)}
          />
          <input
            type="password"
            placeholder="Parolingiz"
            value={parol}
            onChange={(e) => setParol(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Kutilmoqda..." : "Kirish / Ro‘yxatdan o‘tish"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className={`box ${feedback}`}>
      <h2>Salom, {me.username}</h2>
      <p>Ball: {me.score}</p>
      <p>⏰ Qolgan vaqt: {remaining}</p>

      {me.finished ? (
        <p>Barcha savollarga javob berdingiz</p>
      ) : (
        <div className="quiz">
          <h3>{SAVOLLAR[me.level]?.question}</h3>
          {SAVOLLAR[me.level]?.options.map((opt, i) => (
            <button key={i} onClick={() => handleAnswer(i)}>
              {opt}
            </button>
          ))}
        </div>
      )}

      {allowGuess && (
        <div className="guess">
          <h4>🔐 Raqib parolini top!</h4>
          <form onSubmit={handleGuess}>
            <select value={targetId} onChange={handleSelectTarget}>
              <option value="">Raqibni tanlang</option>
              {players
                .filter((p) => p.id !== me.id && !p.finished)
                .map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.username}
                  </option>
                ))}
            </select>
            <div>
              {guessOptions.map((opt, idx) => (
                <label key={idx}>
                  <input
                    type="radio"
                    value={opt}
                    checked={guess === opt}
                    onChange={(e) => setGuess(e.target.value)}
                  />
                  {opt}
                </label>
              ))}
            </div>
            <button type="submit">Topish</button>
          </form>
        </div>
      )}
    </div>
  );
}
