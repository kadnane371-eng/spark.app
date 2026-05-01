export const Calendrier = () => {
  return (
   
    <section className="bg-white p-6 rounded-2xl mt-6 shadow w-11/12 mx-auto">
      
       <p className="text-gray-500 text-sm">Série actuelle</p>
      <h2 className="text-3xl font-bold mb-4">
        🔥 5 jours
      </h2>

      
      <div className="flex justify-between text-center">

        <div>
          <div className="w-4 h-4 bg-purple-600 rounded-full mx-auto"></div>
          <p>L</p>
        </div>

        <div>
          <div className="w-4 h-4 bg-purple-600 rounded-full mx-auto"></div>
          <p>M</p>
        </div>

        <div>
          <div className="w-4 h-4 bg-purple-600 rounded-full mx-auto"></div>
          <p>M</p>
        </div>

        <div>
          <div className="w-4 h-4 bg-purple-600 rounded-full mx-auto"></div>
          <p>J</p>
        </div>

        <div>
          <div className="w-4 h-4 border rounded-full mx-auto"></div>
          <p>V</p>
        </div>

        <div>
          <div className="w-4 h-4 border rounded-full mx-auto"></div>
          <p>S</p>
        </div>

        <div>
          <div className="w-4 h-4 bg-purple-600 rounded-full mx-auto"></div>
          <p>D</p>
        </div>

      </div>

    </section>
  );
}

