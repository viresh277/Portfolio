import Vireshpic from './assets/viresh_pic.jpg';

const user = {
  name: "Hey ! I am Viresh",
  age: 22,
  location: "India",
  src: Vireshpic,
  height: 400,
  width: 400,
};
function MyButton() {
  return (
    <>
      <div className='p-[5px] w-[250px] flex justify-center items-center mb-4 ' >
      </div>
     
      <div className=" flex items-center justify-between w-full h-[350px] py-8 -200 pr-8" >

        <div className="flex pl-4 h-[100px] w-[250px]  ml-20  bg-[#DCD92D] border-2 border-black rounded-lg items-center justify-center">

          <h1 className="font-bold">{user.name}</h1>
        </div>


        <img
          src={user.src}
          alt="Avatara Purusha"
          className="w-24 sm:w-32 md:w-40 lg:w-48 xl:w-56 h-auto rounded-full shadow-lg ml-auto"
        />


      </div>
     
    </>
  );
}
export default MyButton;