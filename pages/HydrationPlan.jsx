import { useEffect, useState } from "react"
import styles from "../css-modules/Questions/HydrationPlan.module.css"
const HydrationPlan = () => {
  const [plan, setPlan] = useState(null)
  const token = localStorage.getItem("token");
  const [showPopup, setShowPopup] = useState(false);

  const handleClick = async () => {
    
    
    const response = await fetch("https://dryaf-backend.onrender.com/send-reminder", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
         "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ amount: plan.reminders[0].amountML })

    })


    if (response.ok) {
      setShowPopup(true); // show popup after success
    }
    const data = await response.json();
    console.log(data); 

  }

  useEffect(()=>{
   const fetchData = async () => {
    try{
      const response = await fetch('https://dryaf-backend.onrender.com/plan',{
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      })

      const data = await response.json();
      console.log("Fetched plan data:", data); // 🔍 Log the response
      // Check if hydrationPlan exists, else assume whole object is the plan
      const newPlan = data.hydrationPlan ? data.hydrationPlan : data;
      setPlan(newPlan);
     }
    catch(err){
      console.log("Error during fetching: ")
      console.log(err)
    }
   }
   fetchData();
  },[])

  if (!plan) {
    return <p>Loading your hydration plan...💧</p>;
  }

  
  return(
    <>
      <div className={styles.main}>
        <div className={styles.resultBox}>
               <div className={styles.mainDiv}>
                <h2 className={styles.heading}>💧 Your Daily Hydration Plan</h2>
                  <p><strong>Water Requirement:</strong> {plan.waterRequirementLitres} L</p>
                  <h3>Reminders:</h3>
                  <div className={styles.reminders}>
                    {plan.reminders.map((r, i) => (
                      <div key={i}>
                        {r.label}: {r.time} — {r.amountML}ml
                      </div>
                    ))}
                  </div>
                  <p className={styles.tip}><em>{plan.tip}</em></p>
                  <button className={styles.cool} onClick = {handleClick}>Send Mail!</button>
                </div>
              </div>
        </div>

              {/* Popup */}
      {showPopup && (
        <div className={styles.popup}>
          <div className={styles.popupBox}>
            <h3>✅ Email Sent!</h3>
            <p>You will be receiving on-time hydration reminders.</p>
            <button className={styles.cool} onClick={() => setShowPopup(false)}>
              Okay
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default HydrationPlan