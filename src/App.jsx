import { MdDeleteForever } from "react-icons/md";
import { MdUpdate } from "react-icons/md";
import { useEffect, useRef, useState } from "react";

export default function App() {
  //Data phones products
  const [phones, setPhones] = useState([]);

  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }

  //Checked DarkMode AND LightMode
  const [mode, setMode] = useState(false);

  function HandDarkMode() {
    setMode((prevent) => {
      localStorage.setItem("mode", !prevent);

      return !prevent;
    });
  }

  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }

  //Clear Inputs Values
  function ClearDataInputs() {
    PhoneNameInputValue1.current.value = "";
    PhonePriceInputValue1.current.value = "";
    PhoneQtsInputValue1.current.value = "";
  }

  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }

  //Adding new phone

  //change in inputs value Model(1)
  const PhoneNameInputValue1 = useRef();
  const PhonePriceInputValue1 = useRef();
  const PhoneQtsInputValue1 = useRef();

  function AddNewPhone() {
    const NewPhone = {
      name: PhoneNameInputValue1.current.value,
      price: PhonePriceInputValue1.current.value,
      qts: PhoneQtsInputValue1.current.value,
    };

    const CopyPhonesAfterAddNewPhone = [...phones, NewPhone];

    if (
      PhoneNameInputValue1.current.value !== "" &&
      PhonePriceInputValue1.current.value !== "" &&
      PhoneQtsInputValue1.current.value !== ""
    ) {
      setPhones([...phones, NewPhone]);
      localStorage.setItem(
        "phones",
        JSON.stringify(CopyPhonesAfterAddNewPhone)
      );
      ClearDataInputs();
    } else {
      alert("please insert Data Phone");
    }
  }

  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }

  //Delete phone
  function DeletePhone(SelectIndex) {
    const copyPones = [...phones];

    copyPones.splice(SelectIndex, 1);

    setPhones(copyPones);

    localStorage.setItem("phones", JSON.stringify(copyPones));
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }

  //Update Phone

  //change in inputs value Model(2)
  const PhoneNameInputValue2 = useRef();
  const PhonePriceInputValue2 = useRef();
  const PhoneQtsInputValue2 = useRef();

  const [Index, setIndex] = useState();

  //Get value
  function GetValue(SelectIndex) {
    PhoneNameInputValue2.current.value = phones[SelectIndex].name;
    PhonePriceInputValue2.current.value = phones[SelectIndex].price;
    PhoneQtsInputValue2.current.value = phones[SelectIndex].qts;

    setIndex(SelectIndex);
  }

  //Update new Phone
  function UpdatePhone(Index) {
    const NewPhoneEdit = {
      name: PhoneNameInputValue2.current.value,
      price: PhonePriceInputValue2.current.value,
      qts: PhoneQtsInputValue2.current.value,
    };

    if (
      PhoneNameInputValue2.current.value !== "" &&
      PhonePriceInputValue2.current.value !== "" &&
      PhoneQtsInputValue2.current.value !== ""
    ) {
      const copyPhones = [...phones];
      copyPhones.splice(Index, 1, NewPhoneEdit);
      setPhones(copyPhones);

      localStorage.setItem("phones", JSON.stringify(copyPhones));
    } else {
      alert("please insert Data Update Phone");
    }
  }

  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }

  //Calc Totals
  let sum = 0;
  function calcTotal() {
    phones.map((phone) => {
      const result = phone.price * phone.qts;

      sum = sum + result;
    });

    return sum;
  }

  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }
  {
    /* ///////////////////////////////////////////////////////////////// */
  }

  useEffect(() => {
    const Storage = JSON.parse(localStorage.getItem("phones"));
    const Storage2 = localStorage.getItem("mode");

    setPhones(Storage);

    setMode(Storage2 === "true");
  }, []);
  return (
    <>
      <div
        className={
          mode
            ? "container-footer-system bg-black text-white  w-full h-dvh"
            : "container-footer-system bg-white text-black w-full h-dvh"
        }
      >
        {/* Start Header */}
        <header className="flex flex-row justify-between items-center gap-3 font-bold p-7">
          <div className="logo">
            <h1 className="text-4xl text-warning shadow uppercase">
              footer system
            </h1>
          </div>

          {/* ///////////////////// */}
          {/* ///////////////////// */}

          <div className="button-AddPhone">
            <button
              className="btn btn-success shadow font-bold sm:text-xl text-black/80 capitalize hover:bg-success/75 hover:scale-110 hover:transition hover:duration-[1.5s]"
              onClick={() => document.getElementById("my_modal_2").showModal()}
            >
              add phone
            </button>
          </div>

          {/* ///////////////////// */}
          {/* ///////////////////// */}

          <div className="darkMode" onClick={HandDarkMode}>
            <button
              className={
                mode
                  ? "btn bg-white shadow text-black font-bold text-xl hover:bg-white/80 hover:scale-110 hover:transition hover:duration-[1.5s]"
                  : "btn bg-black shadow text-white font-bold text-xl hover:bg-black/80 hover:scale-110 hover:transition hover:duration-[1.5s]"
              }
            >
              {mode ? "dark" : "light"}
            </button>
          </div>
        </header>
        {/* End Header */}

        {/* ///////////////////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////////////////// */}

        {/* Start main */}
        <main className="overflow-x-auto mt-10">
          <table className="table">
            {/* head */}
            <thead className="capitalize text-[20px] sm:text-2xl font-bold bg-blue-600 text-white shadow">
              <tr className="text-center">
                <th>-</th>
                <th>name phone</th>
                <th>price phone</th>
                <th>qts phone</th>
                <th>actions</th>
              </tr>
            </thead>

            {/* ///////////////////// */}
            {/* ///////////////////// */}

            <tbody className="sm:text-xl text-[17px]">
              {/* row 1 */}
              {phones.map((phone, index) => {
                return (
                  <tr
                    className={
                      mode
                        ? "hover:bg-white/15  sm:text-center"
                        : "hover:bg-black/15  sm:text-center"
                    }
                    key={index}
                  >
                    <th className="text-green-600 text-2xl">{index + 1}</th>
                    <td>{phone.name}</td>
                    <td>{phone.price}</td>
                    <td>{phone.qts}</td>
                    <td className="flex justify-center items-center gap-2">
                      <button
                        className="btn btn-error text-white text-2xl px-2 font-bold hover:scale-110 hover:transition hover:duration-[1.5s]"
                        onClick={() => DeletePhone(index)}
                      >
                        <MdDeleteForever />
                      </button>

                      <button
                        className="btn btn-warning text-white text-2xl px-2 font-bold hover:scale-110 hover:transition hover:duration-[1.5s]"
                        onClick={() => {
                          document.getElementById("my_modal_3").showModal();
                          GetValue(index);
                        }}
                      >
                        <MdUpdate />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </main>
        {/* End main */}

        {/* ///////////////////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////////////////// */}

        {/* Start footer */}
        <footer className="bg-blue-700 text-white font-bold flex flex-row justify-center items-center gap-2 h-15">
          <h2 className="text-2xl capitalize">total:</h2>
          <h3 className="text-red-500 text-2xl">{calcTotal()}</h3>
        </footer>
        {/* End footer */}

        {/* ///////////////////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////////////////// */}

        {/* Start Show Modals*/}

        {/* Start modal (1) */}
        <dialog id="my_modal_2" className="modal text-black font-bold">
          <div className="modal-box flex flex-col gap-5">
            <input
              ref={PhoneNameInputValue1}
              type="text"
              placeholder="Inter Phone Name"
              className="w-full  rounded p-2 focus:text-xl shadow shadow-blue-800 outline-0"
            />

            <input
              ref={PhonePriceInputValue1}
              type="number"
              placeholder="Inter Phone Price"
              className="w-full  rounded p-2 focus:text-xl shadow shadow-blue-800 outline-0"
            />

            <input
              ref={PhoneQtsInputValue1}
              type="number"
              placeholder="Inter Phone Qts"
              className="w-full  rounded p-2 focus:text-xl shadow shadow-blue-800 outline-0"
            />

            <form method="dialog" className="modal-backdrop">
              <button
                className="btn btn-secondary rounded shadow capitalize text-xl font-bold py-6"
                onClick={() => AddNewPhone()}
              >
                add new phone
              </button>
            </form>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button>close</button>
          </form>
        </dialog>
        {/* End modal (1) */}

        {/* //////////////////////////////////////// */}
        {/* //////////////////////////////////////// */}

        {/* Start modal (2) */}
        <dialog id="my_modal_3" className="modal text-black font-bold">
          <div className="modal-box flex flex-col gap-5">
            <input
              ref={PhoneNameInputValue2}
              type="text"
              placeholder="Phone Name"
              className="w-full  rounded p-2 focus:text-xl shadow shadow-blue-800 outline-0"
            />

            <input
              ref={PhonePriceInputValue2}
              type="number"
              placeholder="Phone Price"
              className="w-full  rounded p-2 focus:text-xl shadow shadow-blue-800 outline-0"
            />

            <input
              ref={PhoneQtsInputValue2}
              type="number"
              placeholder="Phone Qts"
              className="w-full  rounded p-2 focus:text-xl shadow shadow-blue-800 outline-0"
            />

            <form method="dialog" className="modal-backdrop">
              <button
                className="btn btn-secondary rounded shadow capitalize text-xl font-bold py-6"
                onClick={() => UpdatePhone(Index)}
              >
                update new phone
              </button>
            </form>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button>close</button>
          </form>
        </dialog>
        {/* End modal (2) */}
        {/* End Show Modals*/}
      </div>
    </>
  );
}
