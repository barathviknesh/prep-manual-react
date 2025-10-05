import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import React, { Suspense } from "react";
// Import the SimpleApp component for our Outlet example
import SimpleApp from './SimpleApp';
import CounterCmp from './counterCmp';
import ToggleSwitch from './toggleSwitch';
import ToDoList from './ToDoList';
import FetchData from './fetchData';
import SearchBarCmp from './searchBarcmp';
import TabCmp from './tabCmp';
import CarsouelCmp from './carsouel';
import StarRatingCmp from './starRating';
import FormCmp from './formCmp';
import UseRefHooks from './useRefHooks';
import UseMemoHook from './useMemoHook';
import UseCallbackHook from './useCallBackHook';
import UseContextHook from './useContexthook';
import UseReducerHook from './useReducerHook';
import LaSu from './lazyLoadingSuspense';
import ProfilePage from './ProfilePage';
// import VirtualizedList from './virtualizedList';
import CustomHookCounter from './customhooks';
import CounterComponent from './redux/CounterComponent';
import ReduxExamin from './redux-examin/redux-examin';
import InputSearchCmp from './inputSearch';
import UseRefCmp from "./useRefCmp";
import JsConceptsCmp from "./javascript-concepts/js-concepts";

function App() {


  // Remove the useNavigate hook from here!
  // It should only be used inside a component that's rendered within a Router

  return (
    <>
      {/* <SimpleApp /> */}
      <JsConceptsCmp />
      <UseRefCmp />
    </>
  )

  // return (
  //   <> 


  //     <BrowserRouter>

  //       <div>
  //         <ul style={{ display: "flex", listStyle: "none", gap: "20px", padding: "15px", backgroundColor: "#f0f0f0", borderRadius: "5px" }}>
  //           <li><Link to="/">Home</Link></li>
  //           <li><Link to="/about">About</Link></li>
  //           <li><Link to="/contact">Contact</Link></li>
  //           <li><Link to="/profile/john">John's Profile</Link></li>
  //           <li><Link to="/profile/jane">Jane's Profile</Link></li>
  //           <li><Link to="/profile/alex">Alex's Profile</Link></li>
  //           <li><strong><Link to="/outlet-example" style={{ color: 'green' }}>Outlet Example</Link></strong></li>
  //         </ul>
  //       </div>

  //       <Suspense fallback={<div>Loading...!</div>}>
  //         <Routes>
  //           <Route path="/profile/:userId" element={<ProfilePage />} />
  //           <Route path="/" element={
  //             <div className="first" style={{ display: "flex", flexDirection: "column", padding: "10px" }}>

  //               <div>
  //                 <InputSearchCmp />

  //               </div>

  //               <div style={{ marginBottom: "20px" }}>
  //                 <ReduxExamin />
  //               </div>

  //               <div style={{ marginBottom: "20px" }}>
  //                 <CounterCmp />
  //               </div>

  //               <div style={{ marginBottom: "20px" }}>
  //                 <ToggleSwitch />
  //               </div>

  //               <div style={{ marginBottom: "20px" }}>
  //                 <ToDoList />
  //               </div>

  //               <div style={{ marginBottom: "20px" }}>
  //                 <FetchData />
  //               </div>

  //               <div style={{ marginBottom: "20px" }}>
  //                 <SearchBarCmp items={['apple', 'banana', 'orange', 'grape']} />
  //               </div>

  //               <div>
  //                 <TabCmp Tabs={[
  //                   { label: 'Tab 1', content: <div>Content of Tab 1</div> },
  //                   { label: 'Tab 2', content: <div>Content of Tab 2</div> },
  //                   { label: 'Tab 3', content: <div>Content of Tab 3</div> },
  //                 ]} />
  //               </div>

  //               <div style={{ marginBottom: "20px" }}>
  //                 <CarsouelCmp
  //                   images={[
  //                     "https://aws-saaturbosit.singaporeair.com/content/dam/sia/web-assets/images/acv-highlights/EY_Tile1_WiFi-A350_B777.webp",
  //                     "https://aws-saaturbosit.singaporeair.com/content/dam/sia/web-assets/images/acv-highlights/EY_Tile2_IFE-A350_B777.webp",
  //                     "https://aws-saaturbosit.singaporeair.com/content/dam/sia/web-assets/images/acv-highlights/EY_Tile3_FandB-A350_B777.webp",
  //                   ]}
  //                 />
  //               </div>

  //               <div>
  //                 <StarRatingCmp />
  //               </div>

  //               <div>
  //                 <FormCmp />
  //               </div>

  //               <div>
  //                 <UseRefHooks />
  //               </div>

  //               <div>
  //                 <UseMemoHook />
  //               </div>

  //               <div>
  //                 <UseCallbackHook />
  //               </div>

  //               <div>
  //                 <UseContextHook />
  //               </div>

  //               <div>
  //                 <UseReducerHook />
  //               </div>

  //               <div>
  //                 <LaSu images={[
  //                   "https://aws-saaturbosit.singaporeair.com/content/dam/sia/web-assets/images/acv-highlights/EY_Tile1_WiFi-A350_B777.webp",
  //                   "https://aws-saaturbosit.singaporeair.com/content/dam/sia/web-assets/images/acv-highlights/EY_Tile2_IFE-A350_B777.webp",
  //                   "https://aws-saaturbosit.singaporeair.com/content/dam/sia/web-assets/images/acv-highlights/EY_Tile3_FandB-A350_B777.webp",
  //                 ]} />
  //               </div>

  //               <div>
  //                 {/* <VirtualizedList/> */}
  //               </div>

  //               <div>
  //                 <CustomHookCounter />
  //               </div>

  //               <div>
  //                 <CounterComponent />
  //               </div>

  //             </div>

  //           } />
  //           <Route path="/about" element={<div>about</div>} />
  //           <Route path="/contact" element={<div>contact</div>} />
  //         </Routes>
  //       </Suspense>
  //     </BrowserRouter>


  //         </>
  // )
}

export default App;



// Route Loaders and Actions (React Router 6.4+)

// Data loading with loader functions
// Form handling with action functions
// Error Handling

// Using errorElement for route-level error boundaries
// Route Guards and Protected Routes

// Implementing authentication checks
// Redirecting unauthorized users
// Route Search Parameters

// Using useSearchParams() for query string parameters
// Location State

// Passing state between routes with useLocation()
// Relative Routing

// Working with relative links and paths
