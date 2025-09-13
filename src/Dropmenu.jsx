import { useState } from "react";

import "./App.css";
let collections = [
  { id: 1, country: "India", state: "TamilNadu", district: "Perambalur" },
  { id: 2, country: "India", state: "TamilNadu", district: "Chennai" },
  { id: 3, country: "India", state: "TamilNadu", district: "Coimbatore" },
  { id: 4, country: "India", state: "Kerala", district: "Thiruvananthapuram" },
  { id: 5, country: "India", state: "Kerala", district: "Kottayam" },
  { id: 6, country: "India", state: "Kerala", district: "Ernakulam" },
  { id: 7, country: "India", state: "Andhra", district: "Tirupati" },
  { id: 8, country: "India", state: "Andhra", district: "Kadapa" },
  { id: 9, country: "India", state: "Andhra", district: "Chittoor" },
  { id: 10, country: "Australia", state: "Victoria", district: "Evelyn" },
  { id: 11, country: "Australia", state: "Victoria", district: "Murray" },
  { id: 12, country: "Australia", state: "Victoria", district: "Maldon" },
  { id: 13, country: "Australia", state: "Queensland", district: "Mount isa" },
  { id: 14, country: "Australia", state: "Queensland", district: "Mackay" },
  { id: 15, country: "Australia", state: "Queensland", district: "Townsville" },
  { id: 16, country: "Australia", state: "Tasmania", district: "Monmouth" },
  { id: 17, country: "Australia", state: "Tasmania", district: "Cumberland" },
  { id: 18, country: "Australia", state: "Tasmania", district: "kent" },
  { id: 19, country: "Mexico", state: "San Luis", district: "Pismo beach" },
  { id: 20, country: "Mexico", state: "San Luis", district: "Cambria" },
  { id: 21, country: "Mexico", state: "San Luis", district: "California" },
  { id: 22, country: "Mexico", state: "Baja California", district: "Mexicali" },
  { id: 23, country: "Mexico", state: "Baja California", district: "Ensenada" },
  {
    id: 24,
    country: "Mexico",
    state: "Baja California",
    district: "Guerrero Nego",
  },
  { id: 25, country: "Mexico", state: "Jalisco", district: "Guadalajara" },
  { id: 26, country: "Mexico", state: "Jalisco", district: "Zapopan" },
  { id: 27, country: "Mexico", state: "Jalisco", district: "Tlaquepaque" },
];

function Dropmenu() {
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [districts, setDistricts] = useState("");
  const [cardCollections, setCardCollection] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  let contries = [];
  for (let i = 0; i < collections.length; i++) {
    contries.push(collections[i].country);
  }

  let mainCountries = [];
  let mainStates = [];
  for (let i = 0; i < contries.length; i++) {
    let isDuplicate = false;
    for (let j = 0; j < mainCountries.length; j++) {
      if (contries[i] === mainCountries[j]) {
        isDuplicate = true;
      }
    }
    if (!isDuplicate) {
      mainCountries.push(contries[i]);
    }
  }

  let statesCollection = [];
  if (country) {
    for (let i = 0; i < collections.length; i++) {
      if (country === collections[i].country) {
        statesCollection.push(collections[i].state);
      }
    }
  }
  let districtCollections = [];
  if (state) {
    for (let i = 0; i < collections.length; i++) {
      if (state === collections[i].state) {
        districtCollections.push(collections[i].district);
      }
    }
  }
  console.log(districtCollections);
  for (let i = 0; i < statesCollection.length; i++) {
    let isDuplicate = false;
    for (let j = 0; j < mainStates.length; j++) {
      if (statesCollection[i] === mainStates[j]) {
        isDuplicate = true;
      }
    }
    if (!isDuplicate) {
      mainStates.push(statesCollection[i]);
    }
  }

  const handleChange = (e) => {
    setCountry(e.target.value);
    setState("");
  };
  const handleChange1 = (e) => {
    setState(e.target.value);
  };
  const handleChange3 = (e) => {
    setDistricts(e.target.value);
  };

  const handleSubmit = () => {
    if (!country) {
      alert("Pleace Select your Country");
      return;
    }
    if (!state) {
      alert("Pleace Select your State");
      return;
    }
    if (!districts) {
      alert("Pleace Select your District");
      return;
    }
    if (editIndex !== null) {
      let update = cardCollections.map((el, index) =>
        index === editIndex ? { country, state, districts } : el
      );
      setCardCollection(update);
      setEditIndex(update);
    } else {
      setCardCollection([...cardCollections, { country, state, districts }]);
    }
    setCountry("");
    setState("");
    setDistricts("");
  };

  const handleDetele = (index) => {
    setCardCollection(cardCollections.filter((_, i) => i !== index));
    setCountry("");
    setState("");
    setDistricts("");
  };

  const handleEdit = (index) => {
    setCountry(cardCollections[index].country);
    setState(cardCollections[index].state);
    setDistricts(cardCollections[index].districts);
    setEditIndex(index);
  };
  return (
    <>
      <div
        className="main-box"
        style={{ display: "flex", gap: "30px", justifyContent: "center" }}
      >
        <div>
          <select
            name="country"
            style={{
              padding: "10px 15px",
              borderRadius: "5px",
              fontSize: "16px",
              fontWeight: "500",
            }}
            value={country}
            onChange={handleChange}
          >
            <option >---Country---</option>
            {mainCountries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>
        <div>
          <select
            name="state"
            disabled={!country}
            value={state}
            onChange={handleChange1}
            style={{
              padding: "10px 15px",
              borderRadius: "5px",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            <option>---State---</option>
            {mainStates.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>
        <div>
          <select
            name="District"
            value={districts}
            disabled={!state}
            style={{
              padding: "10px 15px",
              borderRadius: "5px",
              fontSize: "16px",
              fontWeight: "500",
            }}
            onChange={handleChange3}
          >
            <option>---District---</option>
            {districtCollections.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </div>
        <div>
          <button
            style={{
              padding: "10px 15px",
              borderRadius: "5px",
              fontSize: "16px",
              fontWeight: "500",
              cursor: "pointer",
            }}
            onClick={handleSubmit}
          >
            Submit
          </button>
        </div>
      </div>
      <div className="main-contain"
        style={{ display: "flex", margin: "50px 0px 0px", flexWrap: "wrap" }}
      >
        {cardCollections.map((el, index) => (
          <div
            style={{
              border: "1px solid black",
              padding: "20px 60px",
              margin: "10px",
              position: "relative",
              borderRadius: "20px",
              backgroundColor: "lightblue",
            }}
          >
            <p>Country :{el.country}</p>
            <p>State :{el.state}</p>
            <p>District :{el.districts}</p>
            <button
              style={{
                position: "absolute",
                outline: "none",
                top: "4px",
                right: "50px",
                border: "1px solid black",
                borderRadius: "4px",
              }}
              type="button"
              onClick={() => handleEdit(index)}
            >
              edit
            </button>
            <button
              style={{
                position: "absolute",
                // padding: "2px 4px",
                top: "4px",
                right: "10px",
                outline: "none",
                backgroundColor: "red",
                color: "white",
                border: "1px solid black",
                borderRadius: "4px",
              }}
              type="button"
              onClick={() => handleDetele(index)}
            >
              Del
            </button>
          </div>
        ))}
      </div>
      <login name={contries} />
    </>
  );
}

export default Dropmenu;
