import { useState } from "react";

function CharacterCounter() {
  const [text, setText] = useState("");
  const maxLength = 100;

  return (
    <div className="container">
      <h2>Live Character Counter</h2>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your text here..."
        maxLength={maxLength}
      />

      <p className={text.length === maxLength ? "counter limit" : "counter"}>
        {text.length} / {maxLength} characters
      </p>
    </div>
  );
}

export default CharacterCounter;
