"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Share } from "@/components/share";
import { url } from "@/lib/metadata";

const questions = [
  {
    question: "What is your favorite type of food?",
    options: [
      { text: "Fish", animal: "cat" },
      { text: "Meat", animal: "dog" },
      { text: "Berries", animal: "fox" },
      { text: "Seeds", animal: "hamster" },
      { text: "Grass", animal: "horse" },
    ],
  },
  {
    question: "Which environment do you prefer?",
    options: [
      { text: "Indoor", animal: "cat" },
      { text: "Outdoor", animal: "dog" },
      { text: "Forest", animal: "fox" },
      { text: "Cage", animal: "hamster" },
      { text: "Field", animal: "horse" },
    ],
  },
  {
    question: "What is your energy level?",
    options: [
      { text: "Low", animal: "cat" },
      { text: "High", animal: "dog" },
      { text: "Medium", animal: "fox" },
      { text: "Low", animal: "hamster" },
      { text: "High", animal: "horse" },
    ],
  },
  {
    question: "How do you like to communicate?",
    options: [
      { text: "Purr", animal: "cat" },
      { text: "Bark", animal: "dog" },
      { text: "Howl", animal: "fox" },
      { text: "Squeak", animal: "hamster" },
      { text: "Neigh", animal: "horse" },
    ],
  },
  {
    question: "What is your favorite activity?",
    options: [
      { text: "Nap", animal: "cat" },
      { text: "Play fetch", animal: "dog" },
      { text: "Hunt", animal: "fox" },
      { text: "Run in a wheel", animal: "hamster" },
      { text: "Run freely", animal: "horse" },
    ],
  },
];

const animalImages: Record<string, string> = {
  cat: "/cat.png",
  dog: "/dog.png",
  fox: "/fox.png",
  hamster: "/hamster.png",
  horse: "/horse.png",
};

export function Quiz() {
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);

  const shuffledQuestions = useMemo(() => {
    return questions.map((q) => ({
      ...q,
      options: [...q.options].sort(() => Math.random() - 0.5),
    }));
  }, []);

  const handleAnswer = (animal: string) => {
    setAnswers((prev) => [...prev, animal]);
  };

  const handleNext = () => {
    if (answers.length < questions.length) {
      setShowResult(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setAnswers([]);
    setShowResult(false);
  };

  const resultAnimal = useMemo(() => {
    if (!showResult) return null;
    const counts: Record<string, number> = {
      cat: 0,
      dog: 0,
      fox: 0,
      hamster: 0,
      horse: 0,
    };
    answers.forEach((a) => {
      counts[a] = (counts[a] ?? 0) + 1;
    });
    const max = Math.max(...Object.values(counts));
    const topAnimals = Object.entries(counts)
      .filter(([, v]) => v === max)
      .map(([k]) => k);
    return topAnimals[0];
  }, [answers, showResult]);

  return (
    <div className="w-full max-w-md mx-auto">
      {!showResult && (
        <>
          {shuffledQuestions.map((q, idx) => (
            <div key={idx} className="mb-4">
              <h3 className="font-semibold mb-2">{q.question}</h3>
              <div className="flex flex-col gap-2">
                {q.options.map((opt) => (
                  <Button
                    key={opt.text}
                    variant="outline"
                    onClick={() => handleAnswer(opt.animal)}
                  >
                    {opt.text}
                  </Button>
                ))}
              </div>
            </div>
          ))}
          <Button
            className="mt-4"
            onClick={handleNext}
            disabled={answers.length < questions.length}
          >
            {answers.length < questions.length ? "Continue" : "Show Result"}
          </Button>
        </>
      )}
      {showResult && resultAnimal && (
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">
            You are most like a {resultAnimal}!
          </h2>
          <img
            src={animalImages[resultAnimal]}
            alt={resultAnimal}
            width={512}
            height={512}
            className="mx-auto mb-4"
          />
          <Share text={`I am most like a ${resultAnimal}! Check out this quiz: ${url}`} />
          <Button className="mt-4" onClick={resetQuiz}>
            Retake Quiz
          </Button>
        </div>
      )}
    </div>
  );
}
