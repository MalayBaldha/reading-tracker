import React, { useState, useEffect } from "react";
import { CheckCircle2, LayoutDashboard, BookOpen } from "lucide-react";

const INITIAL_DATA = {
  "Designing Data-Intensive Applications": [
    {
      id: "ddia-p1",
      num: "Part I",
      title: "Foundations of Data Systems",
      isSection: true,
    },
    {
      id: "ddia-1",
      num: "Ch 1",
      title: "Reliable, Scalable, and Maintainable Applications",
      completed: false,
    },
    {
      id: "ddia-2",
      num: "Ch 2",
      title: "Data Models and Query Languages",
      completed: false,
    },
    {
      id: "ddia-3",
      num: "Ch 3",
      title: "Storage and Retrieval",
      completed: false,
    },
    {
      id: "ddia-4",
      num: "Ch 4",
      title: "Encoding and Evolution",
      completed: false,
    },
    {
      id: "ddia-p2",
      num: "Part II",
      title: "Distributed Data",
      isSection: true,
    },
    { id: "ddia-5", num: "Ch 5", title: "Replication", completed: false },
    { id: "ddia-6", num: "Ch 6", title: "Partitioning", completed: false },
    {
      id: "ddia-10",
      num: "Ch 10",
      title: "Batch Processing",
      completed: false,
    },
    {
      id: "ddia-11",
      num: "Ch 11",
      title: "Stream Processing",
      completed: false,
    },
    {
      id: "ddia-12",
      num: "Ch 12",
      title: "The Future of Data Systems",
      completed: false,
    },
  ],
  "AI Engineering": [
    {
      id: "aie-1",
      num: "Ch 1",
      title: "Introduction to Building AI Applications with Foundation Models",
      completed: false,
    },
    {
      id: "aie-2",
      num: "Ch 2",
      title: "Understanding Foundation Models",
      completed: false,
    },
    {
      id: "aie-3",
      num: "Ch 3",
      title: "Evaluation Methodology",
      completed: false,
    },
    {
      id: "aie-4",
      num: "Ch 4",
      title: "Evaluate AI Systems",
      completed: false,
    },
    { id: "aie-5", num: "Ch 5", title: "Prompt Engineering", completed: false },
    { id: "aie-6", num: "Ch 6", title: "RAG and Agents", completed: false },
    {
      id: "aie-8",
      num: "Ch 8",
      title: "Dataset Engineering",
      completed: false,
    },
    {
      id: "aie-9",
      num: "Ch 9",
      title: "Inference Optimization",
      completed: false,
    },
    {
      id: "aie-10",
      num: "Ch 10",
      title: "AI Engineering Architecture and User Feedback",
      completed: false,
    },
  ],
  "The Pragmatic Programmer": [
    {
      id: "tpp-1",
      num: "Ch 1",
      title: "A Pragmatic Philosophy",
      completed: false,
    },
    {
      id: "tpp-2",
      num: "Ch 2",
      title: "A Pragmatic Approach",
      completed: false,
    },
    { id: "tpp-3", num: "Ch 3", title: "The Basic Tools", completed: false },
    { id: "tpp-4", num: "Ch 4", title: "Pragmatic Paranoia", completed: false },
    { id: "tpp-5", num: "Ch 5", title: "Bend, or Break", completed: false },
    {
      id: "tpp-6",
      num: "Ch 6",
      title: "While You Are Coding",
      completed: false,
    },
    { id: "tpp-7", num: "Ch 7", title: "Before The Project", completed: false },
    { id: "tpp-8", num: "Ch 8", title: "Pragmatic Projects", completed: false },
  ],
  "A Philosophy of Software Design": [
    { id: "apsd-1", num: "Ch 1", title: "Introduction", completed: false },
    {
      id: "apsd-2",
      num: "Ch 2",
      title: "The Nature of Complexity",
      completed: false,
    },
    {
      id: "apsd-3",
      num: "Ch 3",
      title: "Working Code Isn't Enough",
      completed: false,
    },
    {
      id: "apsd-5",
      num: "Ch 5",
      title: "Information Hiding",
      completed: false,
    },
    {
      id: "apsd-6",
      num: "Ch 6",
      title: "General-Purpose Modules are Deeper",
      completed: false,
    },
    {
      id: "apsd-13",
      num: "Ch 13",
      title: "Comments Should Describe Things That Aren't Obvious",
      completed: false,
    },
    { id: "apsd-14", num: "Ch 14", title: "Choosing Names", completed: false },
    {
      id: "apsd-15",
      num: "Ch 15",
      title: "Write The Comments First",
      completed: false,
    },
    { id: "apsd-17", num: "Ch 17", title: "Consistency", completed: false },
    {
      id: "apsd-18",
      num: "Ch 18",
      title: "Code Should be Obvious",
      completed: false,
    },
    {
      id: "apsd-21",
      num: "Ch 21",
      title: "Designing for Performance",
      completed: false,
    },
  ],
  "Cracking the Coding Interview": [
    {
      id: "ctci-s1",
      num: "VII",
      title: "Technical Questions",
      isSection: true,
    },
    {
      id: "ctci-7",
      num: "Ch 7",
      title: "Object-Oriented Design",
      completed: false,
    },
    {
      id: "ctci-8",
      num: "Ch 8",
      title: "Recursion and Dynamic Programming",
      completed: false,
    },
    {
      id: "ctci-9",
      num: "Ch 9",
      title: "System Design and Scalability",
      completed: false,
    },
    {
      id: "ctci-10",
      num: "Ch 10",
      title: "Sorting and Searching",
      completed: false,
    },
    { id: "ctci-11", num: "Ch 11", title: "Testing", completed: false },
    { id: "ctci-14", num: "Ch 14", title: "Databases", completed: false },
    {
      id: "ctci-15",
      num: "Ch 15",
      title: "Threads and Locks",
      completed: false,
    },
    { id: "ctci-16", num: "Ch 16", title: "Moderate", completed: false },
    { id: "ctci-17", num: "Ch 17", title: "Hard", completed: false },
  ],
  "Computer Systems: A Prog. Perspective": [
    {
      id: "csapp-1",
      num: "Ch 1",
      title: "A Tour of Computer Systems",
      completed: false,
    },
    {
      id: "csapp-2",
      num: "Ch 2",
      title: "Representing and Manipulating Information",
      completed: false,
    },
    {
      id: "csapp-3",
      num: "Ch 3",
      title: "Machine-Level Representation of Programs",
      completed: false,
    },
    {
      id: "csapp-4",
      num: "Ch 4",
      title: "Processor Architecture",
      completed: false,
    },
    {
      id: "csapp-5",
      num: "Ch 5",
      title: "Optimizing Program Performance",
      completed: false,
    },
    {
      id: "csapp-6",
      num: "Ch 6",
      title: "The Memory Hierarchy",
      completed: false,
    },
    {
      id: "csapp-12",
      num: "Ch 12",
      title: "Concurrent Programming",
      completed: false,
    },
  ],
};

export default function App() {
  const [data, setData] = useState(INITIAL_DATA);
  const [activeTab, setActiveTab] = useState("Dashboard");

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem("readingTrackerData");
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved data", e);
      }
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem("readingTrackerData", JSON.stringify(data));
  }, [data]);

  const toggleChapter = (bookName, chapterId) => {
    setData((prev) => {
      const newData = { ...prev };
      newData[bookName] = newData[bookName].map((ch) =>
        ch.id === chapterId ? { ...ch, completed: !ch.completed } : ch,
      );
      return newData;
    });
  };

  const getBookStats = (bookData) => {
    const checkableChapters = bookData.filter((ch) => !ch.isSection);
    const total = checkableChapters.length;
    const completed = checkableChapters.filter((ch) => ch.completed).length;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, percent };
  };

  const bookNames = Object.keys(data);

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8 font-sans text-slate-800">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden border border-slate-200">
        {/* Header / App Title */}
        <div className="bg-slate-800 text-white p-6">
          <h1 className="text-2xl font-bold flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-green-400" />
            Reading Tracker Spreadsheet
          </h1>
          <p className="text-slate-300 mt-1 text-sm">
            Track your progress across 6 essential software engineering books.
          </p>
        </div>

        {/* Spreadsheet Tabs */}
        <div className="flex overflow-x-auto border-b border-slate-200 bg-slate-50 custom-scrollbar">
          <button
            onClick={() => setActiveTab("Dashboard")}
            className={`flex items-center gap-2 px-6 py-4 text-sm font-semibold whitespace-nowrap transition-colors ${
              activeTab === "Dashboard"
                ? "bg-white border-b-2 border-green-500 text-green-700"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Master Dashboard
          </button>

          {bookNames.map((book) => (
            <button
              key={book}
              onClick={() => setActiveTab(book)}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors border-l border-slate-200 ${
                activeTab === book
                  ? "bg-white border-b-2 border-blue-500 text-blue-700"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              {book}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="p-0 sm:p-6 h-[600px] overflow-y-auto">
          {/* Master Dashboard View */}
          {activeTab === "Dashboard" && (
            <div className="w-full border border-slate-200 rounded-lg overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="sticky top-0 bg-slate-100 border-b border-slate-300 p-4 font-bold text-slate-700 shadow-sm w-1/3">
                      A: Book Title
                    </th>
                    <th className="sticky top-0 bg-slate-100 border-b border-slate-300 p-4 font-bold text-slate-700 shadow-sm text-center">
                      B: Total Chapters
                    </th>
                    <th className="sticky top-0 bg-slate-100 border-b border-slate-300 p-4 font-bold text-slate-700 shadow-sm text-center">
                      C: Completed
                    </th>
                    <th className="sticky top-0 bg-slate-100 border-b border-slate-300 p-4 font-bold text-slate-700 shadow-sm text-center">
                      D: Progress (%)
                    </th>
                    <th className="sticky top-0 bg-slate-100 border-b border-slate-300 p-4 font-bold text-slate-700 shadow-sm w-1/4">
                      E: Progress Bar
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {bookNames.map((book, idx) => {
                    const stats = getBookStats(data[book]);
                    return (
                      <tr
                        key={book}
                        className="even:bg-slate-50 hover:bg-blue-50 transition-colors"
                      >
                        <td className="p-4 font-medium text-slate-800 border-r border-slate-200">
                          {book}
                        </td>
                        <td className="p-4 text-center border-r border-slate-200">
                          {stats.total}
                        </td>
                        <td className="p-4 text-center border-r border-slate-200">
                          {stats.completed}
                        </td>
                        <td className="p-4 text-center border-r border-slate-200 font-semibold text-slate-700">
                          {stats.percent}%
                        </td>
                        <td className="p-4">
                          <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden shadow-inner">
                            <div
                              className="bg-green-500 h-4 rounded-full transition-all duration-500 ease-out flex items-center justify-end px-1"
                              style={{ width: `${stats.percent}%` }}
                            >
                              {stats.percent > 15 && (
                                <span className="text-[10px] text-white font-bold">
                                  {stats.percent}%
                                </span>
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Individual Book Views */}
          {activeTab !== "Dashboard" && (
            <div className="w-full border border-slate-200 rounded-lg shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="sticky top-0 bg-slate-100 border-b border-slate-300 p-4 font-bold text-slate-700 shadow-sm w-32">
                      A: Chapter
                    </th>
                    <th className="sticky top-0 bg-slate-100 border-b border-slate-300 p-4 font-bold text-slate-700 shadow-sm">
                      B: Chapter / Topic Name
                    </th>
                    <th className="sticky top-0 bg-slate-100 border-b border-slate-300 p-4 font-bold text-slate-700 shadow-sm text-center w-24">
                      C: Done
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {data[activeTab].map((item, idx) => {
                    if (item.isSection) {
                      return (
                        <tr
                          key={item.id}
                          className="bg-slate-200 border-y-2 border-slate-300"
                        >
                          <td className="p-3 font-bold text-slate-700 border-r border-slate-300">
                            {item.num}
                          </td>
                          <td
                            className="p-3 font-bold text-slate-700 uppercase tracking-wider text-sm"
                            colSpan={2}
                          >
                            {item.title}
                          </td>
                        </tr>
                      );
                    }

                    return (
                      <tr
                        key={item.id}
                        className={`even:bg-slate-50 transition-colors hover:bg-slate-100 ${
                          item.completed
                            ? "text-slate-400 bg-slate-50/50"
                            : "text-slate-800"
                        }`}
                      >
                        <td
                          className={`p-4 border-r border-slate-200 ${item.completed ? "line-through" : ""}`}
                        >
                          {item.num}
                        </td>
                        <td
                          className={`p-4 border-r border-slate-200 ${item.completed ? "line-through" : ""}`}
                        >
                          {item.title}
                        </td>
                        <td
                          className="p-4 text-center cursor-pointer"
                          onClick={() => toggleChapter(activeTab, item.id)}
                        >
                          <div className="flex justify-center">
                            <input
                              type="checkbox"
                              checked={item.completed}
                              onChange={() => toggleChapter(activeTab, item.id)}
                              className="w-6 h-6 text-green-500 bg-white border-gray-300 rounded focus:ring-green-500 focus:ring-2 cursor-pointer transition-all"
                              onClick={(e) => e.stopPropagation()}
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Global styles for custom scrollbar hidden in normal tailwind */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .custom-scrollbar::-webkit-scrollbar { height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #f1f5f9; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
      `,
        }}
      />
    </div>
  );
}
