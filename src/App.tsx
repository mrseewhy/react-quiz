import "./App.css";
import Quiz from "./components/Quiz";

const App = () => {
  return (
    <main className="bg-gray-200 min-h-screen pt-10 pb-20">
      <div className="w-[600px] mx-auto bg-white rounded-lg shadow-sm">
        <div className="p-6">
          <h1 className="text-center text-3xl font-bold">Top Quizzes</h1>
          <Quiz />
        </div>
      </div>
    </main>
  );
};

export default App;
