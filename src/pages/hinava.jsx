import { useState, useRef } from "react";
import { ChevronRight, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import PageLayout from "../components/PageLayout";
import "../App.css";

const quizQuestions = [
  { question: "What is the main ingredient used in Hinava?", options: ["Raw fish", "Chicken", "Salad", "Beef"], correctAnswer: "Raw fish" },
  { question: "During which festival is Hinava served?", options: ["Chinese New Year", "Kaamatan Festival", "Deepavali", "Hari Raya"], correctAnswer: "Kaamatan Festival" },
  { question: "Which citrus is used?", options: ["Orange", "Lemon", "Lime or Calamansi", "Grapefruit"], correctAnswer: "Lime or Calamansi" },
];

const INGREDIENTS = [
  { name: "Fresh fish", detail: "Usually tenggiri (mackerel), thinly sliced or diced" },
  { name: "Lime or calamansi", detail: "Adds the signature tangy flavor" },
  { name: "Ginger & shallots", detail: "Fresh aromatics for depth and balance" },
  { name: "Chillies", detail: "Gives Hinava its gentle heat" },
  { name: "Bambangan seed", detail: "Grated for a distinctive local taste" },
];

const PREP_STEPS = [
  { step: "Prepare the fish", detail: "Slice fresh tenggiri into thin pieces or small cubes." },
  { step: "Add aromatics", detail: "Mix in ginger, shallots, and chillies." },
  { step: "Season", detail: "Add salt and grated bambangan seed." },
  { step: "Finish with citrus", detail: "Squeeze lime or calamansi juice and serve fresh." },
];

const QuizSection = () => {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const question = quizQuestions[index];
  const progress = Math.round(((index + (done ? 1 : 0)) / quizQuestions.length) * 100);

  const next = () => {
    if (!selected) return;
    const correct = selected === question.correctAnswer;
    if (correct) setScore((s) => s + 1);
    setFeedback(correct ? "success" : "error");

    setTimeout(() => {
      setFeedback(null);
      if (index < quizQuestions.length - 1) {
        setIndex(index + 1);
        setSelected("");
      } else {
        setDone(true);
      }
    }, 1200);
  };

  const reset = () => {
    setIndex(0);
    setSelected("");
    setScore(0);
    setDone(false);
    setFeedback(null);
  };

  if (done) {
    return (
      <div className="site-container max-w-3xl">
        <div className="card bg-white shadow-xl">
          <div className="card-body items-center text-center">
            <Sparkles className="h-10 w-10 text-[#4A5F3F]" />
            <h2 className="page-hero-title text-3xl font-bold">Quiz Complete!</h2>
            <div className="radial-progress text-[#4A5F3F]" style={{ "--value": Math.round((score / quizQuestions.length) * 100), "--size": "6rem" }} role="progressbar">
              {score}/{quizQuestions.length}
            </div>
            <div className={`alert ${score === quizQuestions.length ? "alert-success" : "alert-info"} mt-4`}>
              {score === quizQuestions.length ? "Perfect score! You know Hinava well." : "Good effort! Review the sections above and try again."}
            </div>
            <button type="button" onClick={reset} className="btn btn-primary rounded-full mt-4">
              <RotateCcw className="mr-2 inline h-4 w-4" /> Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="site-container max-w-4xl">
      <div className="card bg-white shadow-xl">
        <div className="card-body">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="card-title text-[#3B4A2F]">Question {index + 1} / {quizQuestions.length}</h2>
            <progress className="progress progress-success w-32" value={progress} max="100" />
          </div>

          {feedback === "success" && (
            <div className="alert alert-success mb-4 py-2"><CheckCircle2 className="h-4 w-4" /> Correct!</div>
          )}
          {feedback === "error" && (
            <div className="alert alert-error mb-4 py-2">Not quite — the answer was: {question.correctAnswer}</div>
          )}

          <p className="text-lg">{question.question}</p>
          <div className="mt-6 space-y-3">
            {question.options.map((opt) => (
              <label
                key={opt}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                  selected === opt ? "border-[#4A5F3F] bg-[#F0F4EC]" : "hover:border-[#A8B89C]"
                }`}
              >
                <input type="radio" name="quiz-option" checked={selected === opt} onChange={() => setSelected(opt)} />
                {opt}
              </label>
            ))}
          </div>
          <button type="button" onClick={next} disabled={!selected || feedback} className="btn btn-primary rounded-full mt-6 disabled:opacity-50">
            Next <CheckCircle2 className="ml-2 inline h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default function Hinava() {
  const [activeTab, setActiveTab] = useState("about");
  const quizRef = useRef(null);

  const scrollToQuiz = () => {
    setActiveTab("quiz");
    setTimeout(() => quizRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  return (
    <PageLayout>
      <section className="site-section">
        <div className="site-container grid items-center gap-10 md:grid-cols-2">
          <div className="card bg-[#F0F4EC] shadow-sm">
            <div className="card-body">
              <div className="badge badge-outline border-[#4A5F3F] text-[#4A5F3F]">Traditional Food</div>
              <h1 className="hinava-title page-hero-title mt-2 text-5xl font-bold sm:text-6xl">Hinava</h1>
              <p className="site-subtext">
                Hinava is a tangy and refreshing dish often served during Kaamatan. Made from fresh raw tenggiri,
                mixed with chillies, ginger, shallots, grated bambangan seed, and lime or calamansi juice.
              </p>
              <div className="card-actions mt-4">
                <button type="button" onClick={scrollToQuiz} className="btn btn-primary rounded-full">
                  Start Quiz <ChevronRight className="ml-1 inline h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl shadow-2xl ring-4 ring-[#F0F4EC]">
            <img src="/hinafa.jfif" alt="Hinava, a traditional raw fish salad" className="h-[400px] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="site-section bg-white">
        <div className="site-container">
          <div role="tablist" className="tabs tabs-boxed mx-auto mb-10 w-fit bg-neutral-100 p-1">
            {[
              { id: "about", label: "About" },
              { id: "ingredients", label: "Ingredients" },
              { id: "preparation", label: "Preparation" },
              { id: "significance", label: "Significance" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                className={`tab rounded-lg px-5 ${activeTab === tab.id ? "tab-active bg-[#4A5F3F] text-white" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "about" && (
            <div className="info-content-box mx-auto max-w-3xl">
              <h2 className="text-xl">What is Hinava?</h2>
              <p className="mt-3">
                Hinava is a famous Kadazan-Dusun dish made from fresh raw fish. It is often served as a salad
                or appetizer during Kaamatan, representing the fresh flavors of Sabah&apos;s coastal communities.
              </p>
            </div>
          )}

          {activeTab === "ingredients" && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {INGREDIENTS.map((item) => (
                <div key={item.name} className="info-content-box">
                  <h3 className="text-base">{item.name}</h3>
                  <p className="mt-2">{item.detail}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === "preparation" && (
            <ul className="timeline timeline-vertical mx-auto max-w-2xl">
              {PREP_STEPS.map((item, i) => (
                <li key={item.step}>
                  {i > 0 && <hr />}
                  <div className="timeline-start text-sm font-bold text-emerald-700">Step {i + 1}</div>
                  <div className="timeline-middle">
                    <div className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-700 text-[10px] text-white">{i + 1}</div>
                  </div>
                  <div className="timeline-end timeline-box border border-neutral-200 bg-[#FFFBF5]">
                    <p className="font-bold text-[#1F2937]">{item.step}</p>
                    <p className="mt-1 text-[15px] font-medium text-[#374151]">{item.detail}</p>
                  </div>
                  {i < PREP_STEPS.length - 1 && <hr />}
                </li>
              ))}
            </ul>
          )}

          {activeTab === "significance" && (
            <div className="info-content-box mx-auto max-w-3xl">
              <h2 className="text-xl">A Dish of Celebration</h2>
              <p className="mt-3">
                Hinava represents freshness, community sharing, and the flavors of Sabah. During Kaamatan,
                families prepare dishes like Hinava to celebrate the harvest and honor Kadazan-Dusun culinary traditions.
              </p>
            </div>
          )}
        </div>
      </section>

      <section id="quiz" ref={quizRef} className="site-section pb-20">
        <div className="mb-10 text-center">
          <p className="site-eyebrow">Test your knowledge</p>
          <h2 className="site-heading mt-3">Hinava Quiz</h2>
        </div>
        <QuizSection />
      </section>
    </PageLayout>
  );
}
