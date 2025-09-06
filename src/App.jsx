// import Vireshpic from './assets/viresh_pic.jpg';
// import Skills from './Skills';

// const user = {
//   name: "Hey ! I am Viresh",
//   age: 22,
//   location: "India",
//   src: Vireshpic,
//   height: 400,
//   width: 400,
// };
// function MyButton() {
//   return (
//     <>
//       <div className='p-[5px] w-[250px] flex justify-center items-center mb-4 ' >
//       </div>

//       <div className=" flex items-center justify-between w-full h-[350px] py-8 -200 pr-8" >

//         <div className="flex pl-4 h-[100px] w-[250px]  ml-8  bg-[#DCD92D] border-2 border-black rounded-lg items-center justify-center">

//           <h1 className="font-bold">{user.name}</h1>
//         </div>


//         <img
//           src={user.src}
//           alt="Avatara Purusha"
//           className="w-24 sm:w-32 md:w-40 lg:w-48 xl:w-56 h-auto rounded-full shadow-lg ml-auto"
//         />


//       </div>

//     </>
//   );
// }
// export default MyButton;

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MyButton from './MyButton.jsx'
import Skills from './Skills';

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="bg-[#050202] min-h-screen ">
      <MyButton />
      <Skills />
    </div>
  )
}

export default App
