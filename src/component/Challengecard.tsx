export function ChallengeCard() {
  return (
    <div className="w-full bg-white p-5 rounded-2xl shadow-md">
      
      <h2 className="text-center text-shadow-black font-bold ">
        One Challenge a day
      </h2>

      <div className="mt-4 border rounded-2xl p-4">
      
        <span className="bg-violet-300 text-violet-700 px-3 py-1 rounded-full text-xs font-medium">
         🎨 Créatif
        </span>

        <h3 className="mt-3 text-xl font-semibold">
          Écris une histoire
           
        </h3>
        <h4 className="mt- text-xl  text-violet-700 font-semibold"> 
            en 6 mots
        </h4>

        <p className="text-shadow-black text-sm mt-2">
        laisse libre cours à ton imagination 
        </p>
        < p className="text-shadow-black text-sm mt-2">
         et condense ton idée en seulement six mot.
        </p>
        


        <button className="mt-5 w-full bg-orange-400 hover:bg-orange-500 text-white py-2 rounded-xl flex items-center justify-center gap-2">
          ✔ Marquer comme fait
        </button>
      </div>
    </div>
  );
}