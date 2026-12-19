import axios from "axios";
import { useEffect, useState } from "react";

const App = () => {
  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`);

    setUserData(response.data);
    // console.log(response.data);
  };

  useEffect(function () {
    getData();
  }, [index]);
  return (
    <div className="bg-black min-h-screen text-white p-4">
      {/* <button
        onClick={getData}
        className="px-5 py-2 mb-3 rounded bg-green-600 cursor-pointer active:scale-95 hover:bg-green-400"
      >
        Get Data
      </button> */}
      <div className="flex flex-wrap gap-3 py-4">
        {userData.length > 0 ? (
          userData.map((elem) => (
            <div key={elem.id}>
              <div className="h-60 w-58 bg-white rounded-xl overflow-hidden">
                <img
                  className="h-full w-full object-cover"
                  src={elem.download_url}
                  alt={elem.author}
                />
              </div>
              <h2 className="font-bold text-lg">{elem.author}</h2>
            </div>
          ))
        ) : (
          <h3 className="flex min-h-[60vh] w-full items-center justify-center text-gray-400">
            Loading...
          </h3>
        )}
      </div>
      <div className="flex justify-center items-center gap-6 py-4">
        <button style={{opacity: index == 1 ? 0.5 : 1}}
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
              setUserData([]);
            }
          }}
          className="bg-amber-400 text-black font-semibold rounded px-4 py-2 cursor-pointer active:scale-95 text-sm"
        >
          Prev
        </button>
        <h4>page {index}</h4>
        <button
          onClick={() => {
            setUserData([]);
            setIndex(index + 1);
          }}
          className="bg-amber-400 text-black font-semibold rounded px-4 py-2 cursor-pointer active:scale-95 text-sm"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
