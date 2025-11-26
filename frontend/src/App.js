import './App.css';
import Header from './layout/Header';
import Player from './layout/Player';
import Music from './layout/Music';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Player />
        <Music />
      </main>
    </div>
  );
}

export default App;
