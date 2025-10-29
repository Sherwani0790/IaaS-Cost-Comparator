import React, { useEffect, useState } from "react";
import Select from "react-select";

const PricingSelect = () => {
  const [options, setOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchOptions = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://10.169.223.35:6002/api/cmp/plans");
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);

      const result = await res.json();

      if (result.success && Array.isArray(result.data)) {
        const opts = result.data.map((plan, index) => ({
          value: index, // or plan.id if available
          label: `${plan.planName}, ${plan.cores} Cores, ${plan.memoryGB} GB RAM, ${plan.storageGB} GB Storage, ${plan.price}`,
        }));
        setOptions(opts);
        setSelectedOption(opts[0]);
      } else {
        setLoading(false);
        throw new Error("Invalid response");
      }
    } catch (err) {
      console.error("Error fetching options:", err);
    } finally {
      setLoading(false);
    }
  };
  // console.log("No Data", fetchOptions);

  useEffect(() => {
    fetchOptions();
  }, []);
  const customStyles = {
    control: (base, state) => ({
      ...base,
      borderColor: state.isFocused ? "#ddd" : "#888", // focus and normal colors
      boxShadow: state.isFocused ? "0 0 0 2px rgba(0, 128, 255, 0.75)" : "none",
      "&:hover": {
        borderColor: "#ddd", // hover color
      },
      borderRadius: "8px",
      minHeight: "40px",
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isSelected
        ? "#1E90FF"
        : state.isFocused
        ? "#e6f2ff"
        : "white",
      color: state.isSelected ? "white" : "black",
      "&:active": {
        backgroundColor: "#1E90FF",
      },
    }),
  };
  return (
    <div className="">
      <Select
        styles={customStyles}
        className=""
        isDisabled={loading}
        isLoading={loading}
        value={selectedOption}
        onChange={setSelectedOption}
        options={options}
        placeholder="Select a plan..."
      />
    </div>
  );
};

export default PricingSelect;
