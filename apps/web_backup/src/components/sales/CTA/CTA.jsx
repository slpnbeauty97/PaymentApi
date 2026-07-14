import { useNavigate } from "react-router-dom";

function CTA() {

  const navigate = useNavigate();

  function handlePayNow() {

    navigate("/invoice/demo");

  }

  return (

    <section className="bg-blue-600 text-white py-24">

      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-5xl font-black">

          Demo Product

        </h2>

        <p className="mt-6 text-3xl">

          Website Design Package

        </p>

        <p className="text-5xl mt-8 font-black">

          KES 5,000

        </p>

        <button
          onClick={handlePayNow}
          className="bg-white text-blue-700 px-12 py-5 rounded-xl mt-12 text-xl font-bold"
        >

          Pay Now

        </button>

      </div>

    </section>

  );

}

export default CTA;