import React, { useState } from "react";

const customDictionary = {
  teh: "the",
  wrok: "work",
  fot: "for",
  exampl: "example"
};

function App() {
  const [text, setText] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const handleChange = (e) => {
    const input = e.target.value;
    setText(input);


    if (input.trim() === "") {
      setSuggestion("");
      return;
    }


    const words = input.split(/\s+/);

    let foundSuggestion = "";
    for (let word of words) {
      let lowerWord = word.toLowerCase();
      if (customDictionary[lowerWord]) {
        foundSuggestion = `Did you mean: ${customDictionary[lowerWord]}?`;
        break; 
      }
    }

    setSuggestion(foundSuggestion);
  };

  return (
    <div style={{ margin: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h2>XSpellCheck</h2>
      <textarea
        value={text}
        onChange={handleChange}
        rows="5"
        cols="50"
        placeholder="Type something here..."
      />
      <div style={{ marginTop: "1rem", color: "blue", fontWeight: "bold" }}>
        {suggestion}
      </div>
    </div>
  );
}

export default App;
