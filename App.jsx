function App() {
  return (
    <div>
    <nav className="bg-gray-200 p-4">
      <div className="flex justify-between items-center">

        <img
          src="/images.png"
          alt="logo"
          className="w-12"
        />

        <ul className="flex gap-6">
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
          <li>Location</li>
        </ul>

        <button className="bg-blue-500 text-white px-4 py-1 rounded">
          Login
        </button>

      </div>
      </nav>
    <div className="">
<h1 className="text-[70px] font-bold mt-100">
  YOUR FEET
DESERVE
THE BEST
</h1>
<p className="text-[30px] mt-10">
YOUR FEET DESERVE THE BEST AND WE’RE HERE
 TO HELP YOU WITH OUR <br /> SHOES.YOUR FEET DESERVE <br /> BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.

</p>
<div>
<img src="/shoes.avif" className=" ml-auto block w-250 mt-[-550px] " alt="" />

</div>


        <button className="bg-yellow-500 text-white px-4 py-1 rounded mr-10">shop now</button>



<button className="bg-red-500 text-white px-4 py-1 rounded"> catgory</button>
    </div>
   <div className="">
    <p>Also Available On</p>
    <img src="/images.jfif" className="w-20" alt=" " />
    <img src="/images (1).jfif" className="w-20" alt="" /></div>
</div>




    
  );
}


export default App;