import { useState } from "react";

const App = () => {
  const anecdotes = [
    "If it hurts, do it more often.",
    "Adding manpower to a late software project makes it later!",
    "The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.",
    "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    "Premature optimization is the root of all evil.",
    "Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.",
    "Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.",
    "The only way to go fast, is to go well.",
  ];

  const [selected, setSelected] = useState(0);
  const [votes, setVotes] = useState({});

  const randomAnecdote = () => {
    const randomNumber = Math.floor(Math.random() * anecdotes.length);

    setSelected(randomNumber);
  };

  const vote = () => {
    const votesNumber = votes[selected] + 1 || 1;

    setVotes({
      ...votes,
      [selected]: votesNumber,
    });
  };

  const getAnecdoteWithMaxVotes = () => {
    let mostVotes = 0;
    let selected = 0;

    for (const [key, value] of Object.entries(votes)) {
      if (value > mostVotes) {
        mostVotes = value;
        selected = key;
      }
    }

    return selected;
  };

  return (
    <div>
      <div>
        <h1>Anecdote of the day</h1>
        <div>{anecdotes[selected]}</div>
        <div>has {votes[selected] || 0} votes</div>
        <div>
          <button onClick={vote}>vote</button>
          <button onClick={randomAnecdote}>next anecdote</button>
        </div>
      </div>
      <div>
        <h1>Anecdote with most votes</h1>
        <div>{anecdotes[getAnecdoteWithMaxVotes()]}</div>
        <div>has {votes[getAnecdoteWithMaxVotes()] || 0} votes</div>
      </div>
    </div>
  );
};

export default App;
