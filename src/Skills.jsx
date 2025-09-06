function Skills() {
    return (
        <div className=' grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg-grid-cols-4 gap-16 px-16 py-10'>
            <div className="flex-col  justify-center   pt-5 h-80 bg-[#DCD92D]
        rounded-xl border border-black shadow-md">
                <h1 className="flex justify-center itmes-center text-xl font-bold text-black " >React </h1>
                <div className="grid grid-rows-1 gap-5 text-md font-semibold text-black  pl-8 pt-2">  ✓  hooks</div>
                <div className="grid grid-rows-1 gap-5 text-md font-semibold text-black  pl-8 pt-2">  ✓  useState</div>
                <div className="grid grid-rows-1 gap-5 text-md font-semibold text-black  pl-8 pt-2">  ✓  hooks</div>
                <div className="grid grid-rows-1 gap-5 text-md font-semibold text-black  pl-8 pt-2">  ✓  client side rendering</div>

                
            </div >
            <div className="flex iems-center justigy-center h-80 bg-[#DCD92D]
        rounded-xl border border-black-200 shadow-md">

            </div >
            <div className="flex iems-center justigy-center h-80 bg-[#DCD92D]
        rounded-xl border border-black-200 shadow-md">

            </div>
            <div className="flex iems-center justigy-center h-80 bg-[#DCD92D]
        rounded-xl border border-black-200 shadow-md">

            </div>
            <div className="flex iems-center justigy-center h-80 bg-[#DCD92D]
        rounded-xl border border-black-200 shadow-3xl">

            </div>
        </div>
      
    );
}

export default Skills ;