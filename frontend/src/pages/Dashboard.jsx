import { useEffect, useRef, useState } from "react";
import { MapPin, Search, Droplets, Clock, User, Loader2 } from "lucide-react";
import Navbar from "../components/Navigation";
import axios from "axios";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import { Icon } from "leaflet";
import "../components/map-style.css";
import "leaflet/dist/leaflet.css";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const myIcon = new Icon({
  iconUrl: "/location-pin.png",
  iconSize: [32, 32], // Adjust size as needed
});

const donorIcon = new Icon({
  iconUrl: "location-pin-blue.png",
  iconSize: [32, 32],
});

const Dashboard = () => {
  const [selectedBloodType, setSelectedBloodType] = useState("");
  const [searchAddress, setSearchAddress] = useState("");
  const [donors, setDonors] = useState([]);
  const [mydata, setMydata] = useState([]);
  const [loading, setLoading] = useState(false);
  const [ws, setWs] = useState(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);
  const [markers, setMarkers] = useState([]);
  const [mapCenter, setMapCenter] = useState([27.7103145, 85.3221634]);

  useEffect(() => {
    if (
      donors.length > 0 ||
      (mydata.location && mydata.location.coordinates.length === 2)
    ) {
      const newMarkers = donors
        .filter(
          (donor) => donor.location && donor.location.coordinates.length === 2
        )
        .map((donor) => ({
          geocode: [
            donor.location.coordinates[1],
            donor.location.coordinates[0],
          ],
          popUp: `Donor: ${donor.username}, Blood Type: ${donor.bloodtype}`,
          isCustom: true,
        }));

      // Add user location marker with custom icon if available
      if (mydata.location && mydata.location.coordinates.length === 2) {
        newMarkers.push({
          geocode: [
            mydata.location.coordinates[1],
            mydata.location.coordinates[0],
          ],
          popUp: "Your Location",
          isCustom: false, // Identify this as a custom marker
        });
      }

      setMarkers(newMarkers);

      // Update map center to the average position of donors and user's location
      if (newMarkers.length > 0) {
        const avgLat =
          newMarkers.reduce((sum, m) => sum + m.geocode[0], 0) /
          newMarkers.length;
        const avgLng =
          newMarkers.reduce((sum, m) => sum + m.geocode[1], 0) /
          newMarkers.length;
        setMapCenter([avgLat, avgLng]);
      }
    }
  }, [donors, mydata]);

  // const markers = [
  //   {
  //     geocode: [48.86, 2.3522],
  //     popUp: "Hello, I am pop up 1"
  //   },
  //   {
  //     geocode: [48.85, 2.3522],
  //     popUp: "Hello, I am pop up 2"
  //   },
  //   {
  //     geocode: [48.855, 2.34],
  //     popUp: "Hello, I am pop up 3"
  //   }
  // ];

  const findDonors = async () => {
    setLoading(true);
    setDonors([]);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URI}/find-donor`,
        {
          address: searchAddress,
          bloodtype: selectedBloodType,
        },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      console.log(response.data.donors);
      setDonors(response.data.donors);

      donors.forEach(donor => {
        console.log(donor);
        console.log(donor.distance);
      })
    } catch (error) {
      console.error("Error fetching donors:", error);
    }
    setLoading(false); // Stop loading
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const ineed = await axios.get(`${import.meta.env.VITE_BASE_URI}/auth/profile`, {
          withCredentials: true, // Ensures cookies (if used) are sent with the request
        });
        setMydata(ineed.data); // Store the response data in state
      } catch (err) {
        console.error("Error fetching my data:", err);
      }
    };
    fetchData();
  }, []);

  const wsRef = useRef(null);

  useEffect(() => {
    wsRef.current = new WebSocket("ws://localhost:3001");

    wsRef.current.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data);
        setMessages((prev) => [...prev, { text: data.text, type: "received" }]);
      } catch (error) {
        console.error("Invalid message format:", error);
      }
    };

    wsRef.current.onclose = () => console.log("WebSocket disconnected");

    return () => wsRef.current?.close();
  }, []);

  const sendMessage = () => {
    if (wsRef.current && input.trim()) {
      const message = JSON.stringify({ text: input.trim() });
      wsRef.current.send(message);
      setMessages((prev) => [...prev, { text: input.trim(), type: "sent" }]);
      setInput("");
    }
  };

  // useEffect(() => {
  //   messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  // }, [messages]);

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const [details, setDetails] = useState(true);
  const handleContact = () => {};

  return (
    <>
      <Navbar isScrolled={isScrolled} currentPage={"dashboard"} />
      <div className="mt-3 flex flex-col min-[1330px]:flex-row">
        <main className=" border w-full mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">Find Blood Donors</h2>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Blood Type
                </label>
                <select
                  value={selectedBloodType}
                  onChange={(e) => setSelectedBloodType(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                >
                  <option value="">Select Blood Type</option>
                  {bloodGroups.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchAddress}
                    onChange={(e) => setSearchAddress(e.target.value)}
                    placeholder="City, State, Country"
                    className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2"
                  />
                  <MapPin className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                </div>
                <button
                  onClick={findDonors}
                  disabled={loading}
                  className={`bg-red-100 text-red-600 w-full p-2 rounded-md mt-6 cursor-pointer hover:bg-red-200 transition flex justify-center items-center ${
                    loading ? "opacity-75 cursor-not-allowed" : ""
                  }`}
                >
                  {loading ? (
                    <Loader2 className="animate-spin h-5 w-5" />
                  ) : (
                    "Search and Notify Donors"
                  )}
                </button>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-medium text-gray-700">
                  Available Donors
                </h3>
                {donors.length > 0 && (
                  <span className="text-red-500 italic text-sm mb-4">
                    * Email sent to everyone in the list
                  </span>
                )}
                {donors.length > 0 ? (
                  donors.map((donor) => (
                    <div
                      key={donor._id}
                      className="border border-gray-200 rounded-lg p-4 flex justify-center"
                    >
                      <div className="flex flex-col w-full">
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <User className="h-5 w-5 text-gray-400" />
                            <span className="ml-2 font-medium">
                              {donor.username}
                            </span>
                          </div>
                          <button
                            type="submit"
                            onClick={() => setDetails(true)}
                            className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm hover:bg-red-200 transition cursor-pointer"
                          >
                           {donor.phone ? "+91 " : ""} <span>{donor.phone ? donor.phone : "N/A"}</span>
                          </button>
                        </div>
                        <div className="mt-2 flex items-center text-sm text-gray-500">
                          <Droplets className="h-4 w-4 mr-1" />
                          <span>{donor.bloodtype}</span>
                        </div>
                        <div className="mt-1 flex items-center text-sm text-gray-500">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span>
                            {(donor.distance / 1000).toFixed(2) !== 'NaN' && (donor.distance / 1000).toFixed(2)} km away
                          </span>
                        </div>
                        <div className="mt-1 flex items-center text-sm text-gray-500">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>
                            Last donated on:{" "}
                            {donor.lastDonation ? (
                              new Date(donor.lastDonation).toLocaleDateString(
                                "en-US"
                              )
                            ) : (
                              <span className="italic"> "Not Available"</span>
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <h1 className="text-center opacity-75 text-red-600">
                    Sorry, no donor found nearby
                  </h1>
                )}
              </div>
            </div>

            {/* Map Section */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow">
              <div className="h-[calc(100vh-12rem)]">
                <MapContainer
                  center={mapCenter}
                  zoom={11}
                  key={mapCenter.join("-")}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  {markers.map((marker, index) => (
                    <Marker
                      key={index}
                      position={marker.geocode}
                      icon={marker.isCustom ? myIcon : donorIcon}
                    ></Marker>
                  ))}
                </MapContainer>
              </div>
            </div>
          </div>
        </main>
        <div className="flex flex-col items-center border w-full mx-auto px-4 py-6 sm:px-6 lg:px-8 min-[1330px]:w-150">
          <h1 className="text-xl font-bold mb-6">Chat in the Community</h1>
          <div className="w-full bg-red-100 rounded-md p-4 h-96 overflow-y-auto">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`p-2 my-1 w-fit max-w-xs break-words rounded-lg ${
                  msg.type === "sent"
                    ? "bg-red-500 text-white ml-auto"
                    : "bg-white text-black mr-auto"
                }`}
              >
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="mt-4 flex w-full gap-2 ">
            <input
              type="text"
              className="flex-1 px-4 py-2 bg-red-200 text-black border-none rounded-md outline-none"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
            />
            <button
              onClick={sendMessage}
              className="bg-red-100 text-red-600 p-2 rounded-md cursor-pointer hover:bg-red-200 transition flex justify-center items-center sm:w-2/10"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-send-horizontal"
              >
                <path d="M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z" />
                <path d="M6 12h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
