import "./landing.css";

function Landing() {

  async function handlePayNow() {

    try {

      const response = await fetch(
        "http://localhost:5000/api/pesapal/create-order",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({

            amount: 5000,

            description: "Website Design",

            currency: "KES"

          })
        }
      );

      const data = await response.json();

      console.log(data);

      if (data.redirect_url) {

        window.location.href = data.redirect_url;

      } else {

        alert("Payment could not start.");

      }

    } catch (err) {

      console.log(err);

      alert("Server Offline");

    }

  }

  return (

    <div className="landing">

      <nav>

        <h2>LinkFlo</h2>

      </nav>

      <section className="hero">

        <h1>

          Beautiful Websites That Get You Paid.

        </h1>

        <p>

          Collect M-Pesa payments through Pesapal in seconds.

        </p>

        <button onClick={handlePayNow}>

          Pay Now

        </button>

      </section>

    </div>

  );

}

export default Landing;