import { useRef, useState } from "react";
import ResultModal from "./ResultModal";

export default function TimmerChalange({ title, targetTime }) {
    let timmer = useRef();
    let modal = useRef();


    const [remaningTime, setRemeningTime] = useState(targetTime * 1000);
    const timmerActive = remaningTime > 0 && remaningTime < targetTime * 1000;

    if (remaningTime <= 0) {
        clearInterval(timmer.current);

        modal.current.open();
    }

    function handleReset() {
        setRemeningTime(targetTime * 1000);
    }

    function handleStart() {

        timmer.current = setInterval(() => {
            setRemeningTime(prevRemen => prevRemen - 10);

        }, 10);


    }

    function handleStop() {
        modal.current.open();
        clearInterval(timmer.current);

    }

    return (
        <>
            <ResultModal targetTime={targetTime} timeremning={remaningTime} ref={modal} onReset={handleReset} />
            <section className="challenge">
                <h2>{title}</h2>

                <p className="challenge-time">
                    {targetTime} second{targetTime > 1 ? 's' : ''}
                </p>
                <p>
                    <button onClick={timmerActive ? handleStop : handleStart}>
                        {timmerActive ? 'stop' : 'start'} chalange
                    </button>
                </p>
                <p className={timmerActive ? 'active' : undefined}>
                    {timmerActive ? 'Timmer is running....' : 'timmer inactive'}

                </p>
            </section>
        </>
    )

}