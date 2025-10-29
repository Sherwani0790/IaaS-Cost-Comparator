// import React, { useEffect, useState } from "react";
// import {
//   Cloud,
//   Server,
//   HardDrive,
//   Calculator,
//   MemoryStick,
//   MonitorCog,
// } from "lucide-react";
// import "./App.css";
// import { RingLoader } from "react-spinners";
// import PricingSelect from "./components/PricingSelect";
// import { FaAws } from "react-icons/fa";
// import { VscAzure } from "react-icons/vsc";
// import { SiGooglecloud } from "react-icons/si";

// const App = () => {
//   const [compute, setCompute] = useState(1);
//   const [storage, setStorage] = useState(10);
//   const [ram, setRam] = useState(2);
//   const [epiChecked, setEpiChecked] = useState(false);
//   const [billingCycle] = useState("monthly");
//   const [pricing, setPricing] = useState([]);
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [instanceCount, setInstanceCount] = useState(1);

//   // ✅ Fetch pricing with try/catch
//   const getPricing = async () => {
//     try {
//       setLoading(true);
//       const res = await fetch("http://10.169.223.35:6002/api/cmp/pricing");
//       if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
//       const result = await res.json();

//       if (result.success && Array.isArray(result.data)) {
//         setPricing(result.data);
//         setError(null);
//         setLoading(false);
//       } else {
//         setLoading(false);
//         throw new Error("Invalid response structure");
//       }
//     } catch (err) {
//       setLoading(false);
//       console.error("Error fetching pricing:", err);
//       setError("Failed to load pricing. Please try again later.");
//     }
//   };

//   useEffect(() => {
//     getPricing();
//   }, []);

//   // ✅ Helper: find price by resource name
//   const getPrice = (name) =>
//     pricing.find((p) => p.name.toLowerCase().includes(name.toLowerCase()))
//       ?.price || 0;

//   // ✅ Extract relevant API prices
//   const computePrice = getPrice("core");
//   const ramPrice = getPrice("memory");
//   const storagePrice = getPrice("storage");
//   const epiPrice = 3.0; // Example fallback if not from API

//   // ✅ Compute totals
//   const computeTotal = compute * computePrice;
//   const ramTotal = ram * ramPrice;
//   const storageTotal = storage * storagePrice;
//   const epiTotal = epiChecked ? epiPrice : 0.0;
//   // const bandwidthTotal = bandwidth * 0.09;

//   const monthlyTotal = computeTotal + ramTotal + storageTotal + epiTotal;

//   const total =
//     (billingCycle === "monthly" ? monthlyTotal * 12 * 0.85 : monthlyTotal) *
//     instanceCount;

//   return (
//     <>
//       {loading ? (
//         <>
//           <div className="sweet-loading">
//             <RingLoader color="#0e10e3" />
//           </div>
//         </>
//       ) : (
//         <div className="calculator-container">
//           <div className="calculator-wrapper">
//             <div className="header">
//               <div className="header-icon-wrapper">
//                 <Cloud className="header-icon" />
//                 <h1 className="header-title">Cloud Pricing Calculator</h1>
//               </div>
//               <p className="header-subtitle">
//                 Configure your cloud resources and get instant pricing
//               </p>
//             </div>
//             {/* <div className="custom-select">
//               <PricingSelect />
//             </div> */}
//             <div className="pre-define-card">
//               <div className="card-header">
//                 <Server className="card-icon icon-indigo" />
//                 <h2 className="card-title">Pre-Defined Plans</h2>
//               </div>
//               <div className="card">
//                 <div className="custom-select">
//                   <PricingSelect />
//                 </div>
//               </div>
//             </div>
//             <div className="card-header">
//               <div className="card-header">
//                 <Server className="card-icon icon-indigo" />
//                 <h2 className="card-title">Custom Plans</h2>
//               </div>
//             </div>
//             {/* Cards */}
//             <div className="grid-container">
//               {/* Compute */}
//               <div className="card">
//                 <div className="card-header">
//                   <Server className="card-icon icon-indigo" />
//                   <h2 className="card-title">vCPU's</h2>
//                 </div>
//                 <div className="input-group">
//                   <label className="label">vCPU's: {compute}</label>
//                   <input
//                     type="range"
//                     min="1"
//                     max="50"
//                     value={compute}
//                     onChange={(e) => setCompute(parseInt(e.target.value))}
//                     className="range-input range-indigo"
//                   />
//                   <p>
//                     Price: <strong>$ {computeTotal.toFixed(2)}</strong>
//                   </p>
//                 </div>
//               </div>

//               {/* Storage */}
//               <div className="card">
//                 <div className="card-header">
//                   <HardDrive className="card-icon icon-purple" />
//                   <h2 className="card-title">Storage</h2>
//                 </div>
//                 <div className="input-group">
//                   <label className="label">
//                     Storage Capacity: {storage} GB
//                   </label>
//                   <input
//                     type="range"
//                     min="1"
//                     max="10000"
//                     step="10"
//                     value={storage}
//                     onChange={(e) => setStorage(parseInt(e.target.value))}
//                     className="range-input range-purple"
//                   />
//                   <p>
//                     Price: <strong>$ {storageTotal}</strong>
//                   </p>
//                 </div>
//               </div>

//               {/* RAM */}
//               <div className="card">
//                 <div className="card-header">
//                   <MemoryStick className="card-icon icon-pink" />
//                   <h2 className="card-title">Memory (RAM)</h2>
//                 </div>
//                 <div className="input-group">
//                   <label className="label">RAM: {ram} GB</label>
//                   <input
//                     type="range"
//                     min="1"
//                     max="512"
//                     step="1"
//                     value={ram}
//                     onChange={(e) => setRam(parseInt(e.target.value))}
//                     className="range-input range-pink"
//                   />
//                   <p>
//                     Price: <strong>$ {ramTotal.toFixed(2)}</strong>
//                   </p>
//                 </div>
//               </div>

//               {/* EIP */}
//               <div className="card">
//                 <div className="card-header">
//                   <MonitorCog className="card-icon icon-green" />
//                   <h2 className="card-title">EIP (Elastic IP)</h2>
//                 </div>
//                 <div className="input-group">
//                   <label className="checkbox-label">
//                     <input
//                       type="checkbox"
//                       checked={epiChecked}
//                       onChange={() => setEpiChecked(!epiChecked)}
//                     />{" "}
//                     &nbsp; Enable EIP
//                   </label>
//                   {epiChecked && (
//                     <p>
//                       EIP Price: <strong>$ {epiPrice.toFixed(2)}</strong>
//                     </p>
//                   )}
//                 </div>
//               </div>
//             </div>
//             {/* Pricing Summary */}
//             <div className="summary-card">
//               <div className="card-main-dp-flex">
//                 <div className="card-header">
//                   <Calculator className="card-icon icon-indigo" />
//                   <h2 className="card-title">Pricing Summary</h2>
//                 </div>
//               </div>
//               <div className="cost-breakdown">
//                 <div className="cost-item">
//                   <span>vCPU's</span>
//                   <span>$ {computeTotal.toFixed(2)}</span>
//                 </div>
//                 <div className="cost-item">
//                   <span>Storage</span>
//                   <span>$ {storageTotal.toFixed(2)}</span>
//                 </div>
//                 <div className="cost-item">
//                   <span>RAM</span>
//                   <span>$ {ramTotal.toFixed(2)}</span>
//                 </div>
//                 <div className="cost-item">
//                   <span>EIP</span>
//                   <span>$ {epiTotal.toFixed(2)}</span>
//                 </div>
//               </div>
//               <div className="instance-counter">
//                 <label className="label">Instances</label>
//                 <div className="counter-controls">
//                   <button
//                     onClick={() =>
//                       setInstanceCount((prev) => (prev > 1 ? prev - 1 : 1))
//                     }
//                     className="counter-btn"
//                   >
//                     -
//                   </button>
//                   <span className="counter-value">{instanceCount}</span>
//                   <button
//                     onClick={() => setInstanceCount((prev) => prev + 1)}
//                     className="counter-btn"
//                   >
//                     +
//                   </button>
//                 </div>
//               </div>
//               <br />
//               <div className="total-section">
//                 <div className="total-row">
//                   <span className="total-label">
//                     {billingCycle === "monthly" ? "Monthly" : "Annual"} Total
//                   </span>
//                   <span className="total-amount">${total.toFixed(2)}</span>
//                 </div>
//               </div>
//             </div>
//             {/* Price Comparision on different plans */}
//             <div className="card-main-dp-flex">
//               <div className="card-header">
//                 <Calculator className="card-icon icon-indigo" />
//                 <h2 className="card-title">IaaS Cost Comparator</h2>
//               </div>
//             </div>
//             <div className="grid-container-comparison">
//               {/* AWS */}
//               <div className="summary-card">
//                 <div className="card-header">
//                   <FaAws className="card-icon icon-indigo" />
//                   <h2 className="card-title">AWS</h2>
//                 </div>
//                 <div className="cost-breakdown">
//                   <div className="cost-item">
//                     <span>vCPU's</span>
//                     <span>$ {computeTotal.toFixed(2)}</span>
//                   </div>
//                   <div className="cost-item">
//                     <span>Storage</span>
//                     <span>$ {storageTotal.toFixed(2)}</span>
//                   </div>
//                   <div className="cost-item">
//                     <span>RAM</span>
//                     <span>$ {ramTotal.toFixed(2)}</span>
//                   </div>
//                   <div className="cost-item">
//                     <span>EIP</span>
//                     <span>$ {epiTotal.toFixed(2)}</span>
//                   </div>
//                 </div>

//                 <br />
//                 <div className="total-section">
//                   <div className="total-row">
//                     <span className="total-label">
//                       {billingCycle === "monthly" ? "Monthly" : "Annual"} Total
//                     </span>
//                     <span className="total-amount">${total.toFixed(2)}</span>
//                   </div>
//                 </div>
//               </div>

//               {/* AZURE */}
//               <div className="summary-card">
//                 <div className="card-header">
//                   <VscAzure className="card-icon icon-indigo" />
//                   <h2 className="card-title">AZURE</h2>
//                 </div>

//                 <div className="cost-breakdown">
//                   <div className="cost-item">
//                     <span>vCPU's</span>
//                     <span>$ {computeTotal.toFixed(2)}</span>
//                   </div>
//                   <div className="cost-item">
//                     <span>Storage</span>
//                     <span>$ {storageTotal.toFixed(2)}</span>
//                   </div>
//                   <div className="cost-item">
//                     <span>RAM</span>
//                     <span>$ {ramTotal.toFixed(2)}</span>
//                   </div>
//                   <div className="cost-item">
//                     <span>EIP</span>
//                     <span>$ {epiTotal.toFixed(2)}</span>
//                   </div>
//                 </div>

//                 <br />
//                 <div className="total-section">
//                   <div className="total-row">
//                     <span className="total-label">
//                       {billingCycle === "monthly" ? "Monthly" : "Annual"} Total
//                     </span>
//                     <span className="total-amount">${total.toFixed(2)}</span>
//                   </div>
//                 </div>
//               </div>
//               {/* GCP */}
//               <div className="summary-card">
//                 <div className="card-header">
//                   <SiGooglecloud className="card-icon icon-indigo" />
//                   <h2 className="card-title">Google Cloud (GCP)</h2>
//                 </div>

//                 <div className="cost-breakdown">
//                   <div className="cost-item">
//                     <span>vCPU's</span>
//                     <span>$ {computeTotal.toFixed(2)}</span>
//                   </div>
//                   <div className="cost-item">
//                     <span>Storage</span>
//                     <span>$ {storageTotal.toFixed(2)}</span>
//                   </div>
//                   <div className="cost-item">
//                     <span>RAM</span>
//                     <span>$ {ramTotal.toFixed(2)}</span>
//                   </div>
//                   <div className="cost-item">
//                     <span>EIP</span>
//                     <span>$ {epiTotal.toFixed(2)}</span>
//                   </div>
//                 </div>

//                 <br />
//                 <div className="total-section">
//                   <div className="total-row">
//                     <span className="total-label">
//                       {billingCycle === "monthly" ? "Monthly" : "Annual"} Total
//                     </span>
//                     <span className="total-amount">${total.toFixed(2)}</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default App;
import React, { useEffect, useState } from "react";
import {
  Cloud,
  Server,
  HardDrive,
  Calculator,
  MemoryStick,
  MonitorCog,
} from "lucide-react";
import "./App.css";
import { RingLoader } from "react-spinners";
import { FaAws } from "react-icons/fa";
import { VscAzure } from "react-icons/vsc";
import { SiGooglecloud } from "react-icons/si";
import PricingSelect from "./components/PricingSelect";
import { FaCodeCompare } from "react-icons/fa6";

const App = () => {
  const [compute, setCompute] = useState(1);
  const [storage, setStorage] = useState(10);
  const [ram, setRam] = useState(2);
  const [epiChecked, setEpiChecked] = useState(false);
  // const [billingCycle] = useState("monthly");
  const [pricing, setPricing] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [instanceCount, setInstanceCount] = useState(1);

  // ✅ Fetch pricing
  const getPricing = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://10.169.223.35:6002/api/cmp/pricing");
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      const result = await res.json();

      if (result.success && Array.isArray(result.data)) {
        setPricing(result.data);
        setError(null);
      } else {
        throw new Error("Invalid response structure");
      }
    } catch (err) {
      console.error("Error fetching pricing:", err);
      setError("Failed to load pricing. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPricing();
  }, []);

  // ✅ Helper function to get provider-based prices
  const getProviderPrice = (provider, name) => {
    const found = pricing.find(
      (p) =>
        p.provider.toLowerCase() === provider.toLowerCase() &&
        p.name.toLowerCase() === name.toLowerCase()
    );
    return found ? found.price : 0;
  };

  // ✅ Compute totals per provider
  const providers = ["Huawei", "AWS", "Azure", "GCP"];

  const computeProviderTotals = (provider) => {
    const vcpuPrice = getProviderPrice(provider, "vCPU");
    const ramPrice = getProviderPrice(provider, "RAM");
    const storagePrice = getProviderPrice(provider, "Storage");
    const eipPrice = epiChecked ? 3 : 0;

    const total =
      (compute * vcpuPrice +
        ram * ramPrice +
        storage * storagePrice +
        eipPrice) *
      instanceCount;

    return {
      vcpuPrice,
      ramPrice,
      storagePrice,
      eipPrice,
      total,
    };
  };

  const huaweiTotals = computeProviderTotals("Huawei");
  const awsTotals = computeProviderTotals("AWS");
  const azureTotals = computeProviderTotals("Azure");
  const gcpTotals = computeProviderTotals("GCP");

  // ✅ Monthly total (Huawei base)
  const monthlyTotal = huaweiTotals.total;

  return (
    <>
      {loading ? (
        <div className="sweet-loading">
          <RingLoader color="#0e10e3" />
        </div>
      ) : (
        <div className="calculator-container">
          <div className="calculator-wrapper">
            <div className="header">
              <div className="header-icon-wrapper">
                <Cloud className="header-icon" />
                <h1 className="header-title">Cloud Pricing Calculator</h1>
              </div>
              <p className="header-subtitle">
                Configure your cloud resources and get instant pricing
              </p>
            </div>
            {/* Pre-Defined Plans */}
            <div className="pre-define-card">
              <div className="card-header">
                <Server className="card-icon icon-indigo" />
                <h2 className="card-title">Pre-Defined Plans</h2>
              </div>
              <div className="card">
                <div className="custom-select">
                  <PricingSelect />
                </div>
              </div>
            </div>
            {/* Custom Plans  */}
            <div className="card-header">
              <Server className="card-icon icon-indigo" />
              <h2 className="card-title">Custom Plans</h2>
            </div>

            <div className="grid-container">
              {/* vCPU */}
              <div className="card">
                <div className="card-header">
                  <Server className="card-icon icon-indigo" />
                  <h2 className="card-title">vCPU's</h2>
                </div>
                <div className="input-group">
                  <label className="label">vCPU's: {compute}</label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    step="1"
                    value={compute}
                    onChange={(e) => setCompute(parseInt(e.target.value))}
                    className="range-input"
                  />
                  <p>
                    Price:{" "}
                    <strong>
                      $ {(compute * huaweiTotals.vcpuPrice).toFixed(2)}
                    </strong>
                  </p>
                </div>
              </div>

              {/* Storage */}
              <div className="card">
                <div className="card-header">
                  <HardDrive className="card-icon icon-purple" />
                  <h2 className="card-title">Storage</h2>
                </div>
                <div className="input-group">
                  <label className="label">
                    Storage Capacity: {storage} GB
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10000"
                    step="1"
                    value={storage}
                    onChange={(e) => setStorage(parseInt(e.target.value))}
                    className="range-input "
                  />
                  <p>
                    Price:{" "}
                    <strong>
                      $ {(storage * huaweiTotals.storagePrice).toFixed(2)}
                    </strong>
                  </p>
                </div>
              </div>

              {/* RAM */}
              <div className="card">
                <div className="card-header">
                  <MemoryStick className="card-icon icon-pink" />
                  <h2 className="card-title">Memory (RAM)</h2>
                </div>
                <div className="input-group">
                  <label className="label">RAM: {ram} GB</label>
                  <input
                    type="number"
                    min="1"
                    max="512"
                    step="1"
                    value={ram}
                    onChange={(e) => setRam(parseInt(e.target.value))}
                    className="range-input"
                  />
                  <p>
                    Price:{" "}
                    <strong>
                      $ {(ram * huaweiTotals.ramPrice).toFixed(2)}
                    </strong>
                  </p>
                </div>
              </div>

              {/* EIP */}
              <div className="card">
                <div className="card-header">
                  <MonitorCog className="card-icon icon-green" />
                  <h2 className="card-title">EIP (Elastic IP)</h2>
                </div>
                <div className="input-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={epiChecked}
                      onChange={() => setEpiChecked(!epiChecked)}
                    />{" "}
                    &nbsp; Enable EIP
                  </label>
                  {epiChecked && (
                    <p>
                      EIP Price:{" "}
                      <strong>$ {huaweiTotals.eipPrice.toFixed(2)}</strong>
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="summary-card">
              <div className="card-main-dp-flex">
                <div className="card-header">
                  <Calculator className="card-icon icon-indigo" />
                  <h2 className="card-title">Pricing Summary</h2>
                </div>
              </div>

              <div className="cost-breakdown">
                <div className="cost-item">
                  <span>vCPU's</span>
                  <span>$ {(compute * huaweiTotals.vcpuPrice).toFixed(2)}</span>
                </div>
                <div className="cost-item">
                  <span>Storage</span>
                  <span>
                    $ {(storage * huaweiTotals.storagePrice).toFixed(2)}
                  </span>
                </div>
                <div className="cost-item">
                  <span>RAM</span>
                  <span>$ {(ram * huaweiTotals.ramPrice).toFixed(2)}</span>
                </div>
                <div className="cost-item">
                  <span>EIP</span>
                  <span>$ {huaweiTotals.eipPrice.toFixed(2)}</span>
                </div>
              </div>

              <div className="instance-counter">
                <label className="label">Instances</label>
                <div className="counter-controls">
                  <button
                    onClick={() =>
                      setInstanceCount((prev) => (prev > 1 ? prev - 1 : 1))
                    }
                    className="counter-btn"
                  >
                    -
                  </button>
                  <span className="counter-value">{instanceCount}</span>
                  <button
                    onClick={() => setInstanceCount((prev) => prev + 1)}
                    className="counter-btn"
                  >
                    +
                  </button>
                </div>
              </div>
              <br />

              <div className="total-section">
                <div className="total-row">
                  <span className="total-label">Monthly Total</span>
                  <span className="total-amount">
                    ${monthlyTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Provider Comparison */}
            <div className="card-main-dp-flex">
              <div className="card-header">
                <FaCodeCompare className="card-icon icon-indigo" />
                <h2 className="card-title">IaaS Cost Comparator</h2>
              </div>
            </div>

            <div className="grid-container-comparison">
              {[
                {
                  name: "AWS",
                  icon: <FaAws className="card-icon icon-indigo" />,
                  data: awsTotals,
                },
                {
                  name: "Azure",
                  icon: <VscAzure className="card-icon icon-indigo" />,
                  data: azureTotals,
                },
                {
                  name: "GCP",
                  icon: <SiGooglecloud className="card-icon icon-indigo" />,
                  data: gcpTotals,
                },
              ].map((prov) => (
                <div className="summary-card" key={prov.name}>
                  <div className="card-header">
                    {prov.icon}
                    <h2 className="card-title">{prov.name}</h2>
                  </div>

                  <div className="cost-breakdown">
                    <div className="cost-item">
                      <span>vCPU's</span>
                      <span>${(compute * prov.data.vcpuPrice).toFixed(2)}</span>
                    </div>
                    <div className="cost-item">
                      <span>Storage</span>
                      <span>
                        ${(storage * prov.data.storagePrice).toFixed(2)}
                      </span>
                    </div>
                    <div className="cost-item">
                      <span>RAM</span>
                      <span>${(ram * prov.data.ramPrice).toFixed(2)}</span>
                    </div>
                    <div className="cost-item">
                      <span>EIP</span>
                      <span>${prov.data.eipPrice.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="total-section">
                    <div className="total-row">
                      <span className="total-label">Monthly Total</span>
                      <span className="total-amount">
                        ${prov.data.total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
