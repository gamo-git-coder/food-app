function About() {
  return (
    <div className="  flex flex-col text-center bg-[#0a0a0a] text-[#bab8b8] min-h-screen items-center  px-10 text-center gap-6" >
      <h2 className="  font-bold font-w-2rem ">About Our Food App</h2>
      <p className=" text-left md:text-center">
        Our Food App allows users to explore restaurants, view food items,
        and add them to their cart. Built using React and Redux for smooth
        state management.This is a food ordering app where users can browse
         restaurants, view menu items, and add food to their cart.
      </p>
     
      <div className="grid md:grid-cols-3 gap-6 mt-8 flex flex-col justify-center">

        <div className="bg-white/10 p-5 rounded-lg">
          <h3 className="text-xl text-white">Explore Restaurants</h3>
          <p>Browse restaurants and discover delicious food near you.</p>
        </div>

        <div className="bg-white/10 p-5 rounded-lg">
          <h3 className="text-xl text-white">Add to Cart</h3>
          <p>Easily add items to your cart and manage quantities.</p>
        </div>

        <div className="bg-white/10 p-5 rounded-lg">
          <h3 className="text-xl text-white">Fast Ordering</h3>
          <p>Quick and simple ordering experience with smooth UI.</p>
        </div>

      </div>


    </div>
  );
}

export default About;
