import { FaKey, FaLock, FaUnlock } from "react-icons/fa";
import "./DoorLock.css";
import { useState } from "react";

function DoorLock() {
  const [showMessage, setShowMessage] = useState(false)
  const [isDoorUnlocked, setIsDoorUnlocked] = useState(false)
  const [inputPin, setInputPin] = useState("")
  const pin = "abcd123"

  const handleCheckPin = () => {
    if (inputPin === pin) {
      setIsDoorUnlocked(true)
      setShowMessage(true)
    } else {
      setIsDoorUnlocked(false)
      setShowMessage(true)
    }
  }

  // function handleCheckPin (){

  // }

  return (
    <main className="door-lock-page">
      <section className="door-lock-card" aria-labelledby="door-lock-title">
        <div className="door-lock-content">
          <div className="door-lock-badge">
            <FaLock className="door-lock-large-icon" aria-hidden="true" />
            <FaKey className="door-lock-key" aria-hidden="true" />
          </div>

          <h1 id="door-lock-title">Smart Door Lock</h1>
          <p className="door-lock-subtitle">Enter your PIN to unlock the door</p>

          <div className="door-lock-status">
            {
              isDoorUnlocked ? <FaUnlock className="door-lock-status-icon" aria-hidden="true" /> : <FaLock className="door-lock-status-icon" aria-hidden="true" />
            }


            <span>Door is {isDoorUnlocked === true ? "Unlocked" : "Locked"}</span>
          </div>

          <div className="door-lock-form">
            <label htmlFor="door-lock-pin">Enter PIN</label>
            <input
              type="text"
              placeholder="Enter pin"
              onChange={(e) => setInputPin(e.target.value)}
            />
            <input type="file" className="file-input" />
            <button type="button" onClick={() => handleCheckPin()}>
              <FaLock className="door-lock-button-icon" aria-hidden="true" />
              Unlock Door
            </button>
            <button className="btn btn-info border-2! border-amber-400!">Info</button>
          </div>
          {
            showMessage && <p className={`text-xl mt-5 ${isDoorUnlocked ? "text-green-600" : "text-red-500"}`}> {isDoorUnlocked ? "Success!! Pin number matched." : "Invalid pin number!! Please try again."} </p>
          }

        </div>

        {/* Open the modal using document.getElementById('ID').showModal() method */}
        <button className="btn" onClick={() => document.getElementById('my_modal_1').showModal()}>open modal</button>
        <dialog id="my_modal_1" className="modal">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Hello!</h3>
            <p className="py-4">Press ESC key or click the button below to close</p>
            <div className="modal-action">
              <form method="dialog">
                {/* if there is a button in form, it will close the modal */}
                <button className="btn">Close</button>
              </form>
            </div>
          </div>
        </dialog>
      </section>
    </main>
  );
}

export default DoorLock;
