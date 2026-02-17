import { useImperativeHandle, useRef } from "react";

export default function ResultModal({ ref, targetTime, timeremning, onReset }) {
    const dialog = useRef();

    const userlost = timeremning <= 0;
    const formatedremaningTime = (timeremning / 1000).toFixed(2);
    useImperativeHandle(ref, () => {
        return {
            open() {
                dialog.current.showModal();
            }
        };
    })
    return (
        <dialog ref={dialog} className="result-modal" onClose={onReset}>
            {userlost && <h2>u lost</h2>}
            <p>the tirgate time was <strong>{targetTime} seconds.</strong></p>
            <p>u stopped timmer with <strong>{formatedremaningTime} seconds left.</strong></p>
            <form method="dialog" onSubmit={onReset}>
                <button>Close</button>
            </form>
        </dialog>
    );
}