import { useState, useEffect } from "react";

function App() {
  const recipes = {
    コロッケ: ["コロッケ入れる", "3秒待つ", "取り出す"],
    唐揚げ: ["唐揚げ入れる", "5分待つ", "取り出す"],
  };

  const [selectedRecipe, setSelectedRecipe] = useState("コロッケ");
  const [step, setStep] = useState(0);
  const [timeLeft, setTimeLeft] = useState(null);

  const tasks = recipes[selectedRecipe];
  const currentTask = tasks[step];

  useEffect(() => {
    const matchSecond = currentTask?.match(/(\d+)秒/);
    const matchMinute = currentTask?.match(/(\d+)分/);

    if (matchSecond) {
      setTimeLeft(Number(matchSecond[1]));
    } else if (matchMinute) {
      setTimeLeft(Number(matchMinute[1]) * 60);
    } else {
      setTimeLeft(null);
    }
  }, [currentTask]);

  useEffect(() => {
    if (timeLeft === null) return;
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  return (
    <div>
      <h1>FryNavi</h1>

      <h2>レシピを選ぶ</h2>

      <select
        value={selectedRecipe}
        onChange={(e) => {
          setSelectedRecipe(e.target.value);
          setStep(0);
        }}
      >
        {Object.keys(recipes).map((recipeName) => (
          <option key={recipeName} value={recipeName}>
            {recipeName}
          </option>
        ))}
      </select>

      <h2>{selectedRecipe}</h2>

      <p>{currentTask || "完了！"}</p>

      {timeLeft !== null && <h2>残り {timeLeft}秒</h2>}

      <button
        onClick={() => {
          if (step < tasks.length) {
            setStep(step + 1);
          }
        }}
      >
        完了
      </button>
    </div>
  );
}

export default App;