import Player from './components/Player.jsx';
import TimmerChalange from './components/TimmerChalange.jsx';

function App() {
  return (
    <>
      <Player />
      <div id="challenges">
        <TimmerChalange title="easy" targetTime={1} />
        <TimmerChalange title="not easy" targetTime={3} />
        <TimmerChalange title="getting tough" targetTime={10} />
        <TimmerChalange title="epros onlyy" targetTime={15} />
      </div>
    </>
  );
}

export default App;
