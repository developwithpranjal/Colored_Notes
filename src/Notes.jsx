import { useState } from "react";
import { GiCrossMark } from "react-icons/gi";
import { TbHandFingerDown } from "react-icons/tb";
import { TbHandFingerRight } from "react-icons/tb";
const Notes = () => {
  const [input, setInput] = useState("");
  const [Notes, setNotes] = useState([]);
  const [Color, setColor] = useState("#0648f0");
  function AddNote() {
    const obj = { id: Date.now(), inp: input, Bgcolor: Color };
    setNotes([...Notes, obj]);
    setInput("");
    console.log(obj);
  }
  function DeleteNote(NoteToDelete) {
    setNotes(
      Notes.filter((obj) => {
        return obj.id !== NoteToDelete;
      }),
    );
  }

  return (
    <>
      <div className="wrapper">
        <h1>
          You Can Store your Notes Here...{" "}
          <span>
            <TbHandFingerRight style={{ color: "#6706f0" }} />
          </span>
        </h1>
        <textarea
          name=""
          onChange={(e) => setInput(e.target.value)}
          value={input}
          placeholder="Enter Your Note Here..."
        ></textarea>
        <label htmlFor="">
          Select Color from Below{" "}
          <span>
            <TbHandFingerDown />:
          </span>{" "}
        </label>
        <input
          type="color"
          onChange={(e) => setColor(e.target.value)}
          value={Color}
        />
        <button onClick={AddNote}>Add Note</button>
      </div>
      <div className="NoteArea">
        {Notes.map((obj) => {
          return (
            <div
              key={obj.id}
              style={{
                backgroundColor: obj.Bgcolor,
                width: "200px",
                height: "200px",
              }}
            >
              {obj.inp}{" "}
              <span>
                <GiCrossMark onClick={() => DeleteNote(obj.id)} />
              </span>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Notes;
