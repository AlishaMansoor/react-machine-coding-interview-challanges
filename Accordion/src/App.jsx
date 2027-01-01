import React, { useState } from 'react'

const FAQs = [
  { id: 1, question: "What is React?", answer: "React is a JavaScript library for building user interfaces." },
  { id: 2, question: "What is JSX?", answer: "JSX is a syntax extension for JavaScript that looks similar to XML or HTML." },
  { id: 3, question: "What is a component?", answer: "A component is a reusable piece of code that returns React elements." }
]

function App() {
  const [answerId, setAnswerId] = useState(null);


  return (
    <div className="w-full  min-h-screen border border-amber-50 rounded-xl p-4 text-center flex flex-col items-center justify-start">
      <h1 className="text-2xl font-bold " >Accordion</h1>
      <div className=" w-2/3 h-auto md:w-2xl lg:w-3xl min-h-1/2 gap-0 p-2 border border-amber-50 rounded-xl flex flex-col items-start justify-start">
        {FAQs.map((curr) => (
          <div className="w-full  rounded-xl flex flex-col items-start justify-start  p-2">
            <div className='w-full flex justify-between items-center'>
              <div key={curr.id} className=''>
                {curr.question}
              </div>
              <div>
                <button
                  type="button"
                  className="border border-amber-100  px-1 py-0.5 text-sm rounded-md"
                  onClick={() => setAnswerId((prev) => (prev === curr.id ? null : curr.id))}
                  >
                  {curr.id === answerId ? "HideAns" : "ShowAns"}
                </button>
              </div>
            </div>
            <div className="w-full text-left mt-2 italic rounded-md px-1 bg-amber-50/10">
              {curr.id === answerId && (
                <>
                  {curr.answer}
                </>
              )}
            </div>
          </div>

        ))
        }

      </div>
    </div>
  )
}

export default App
