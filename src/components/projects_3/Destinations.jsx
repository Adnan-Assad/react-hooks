import axios from "axios";
import { useEffect, useState } from "react";

const Destinations = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toggleCards, setToggleCards] = useState({});

  const toggle = (id) => {
    setToggleCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const fetchData = async () => {
    const url = "http://localhost:3000/destinations";

    setLoading(true);
    try {
      const res = await axios.get(url);
      console.log(res.data);
      setData(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setTimeout(() => setLoading(false), 1000);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-3xl font-semibold text-blue-600 animate-pulse">
          Loading...
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-5">
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        Destinations
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {data.map((destination) => {
          const isToggled = toggleCards[destination.id];

          return (
            <div
              key={destination.id}
              className="bg-white shadow-lg rounded-2xl overflow-hidden transform transition hover:scale-105 hover:shadow-2xl duration-300"
            >
              <img
                src={destination.image}
                alt={destination.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-5 space-y-3">
                <h2 className="text-2xl font-semibold text-gray-800">
                  {destination.name}
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                  {isToggled
                    ? destination.description
                    : destination.description.slice(0, 100) + "..."}
                </p>
                <p className="text-blue-600 font-medium">
                  {destination.location}
                </p>
                <button
                  onClick={() => toggle(destination.id)}
                  className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  {isToggled ? "Show less" : "Show more"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Destinations;
