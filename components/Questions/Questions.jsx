import styles from "../../css-modules/Questions/Questions.module.css"
import { useState } from "react"
import { useNavigate } from "react-router-dom";

import {marked} from "marked";

const Questions = () => {
  const navigate = useNavigate();

  const [sex, setSex ] = useState('');
  const [date, setDate] = useState('')
  const [weight, setWeight] = useState(0)
  const [wake, setWake] = useState('')
  const [sleep, setSleep] = useState('')
  const [water, setWater] = useState('')
  const [life, setLife] = useState('')
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState(null);

  
  const handleDate = (e) => {
    const newDate = e.target.value;
    setDate(newDate)

  }
  const handleSex = (e) => {
    const newSex = e.target.value;
    setSex(newSex)

  }
  const handleWeight = (e) => {
    const newWeight = e.target.value;
    setWeight(newWeight)

  }
  const handleWake = (e) => {
    const newWake = e.target.value;
    setWake(newWake)

  }
  const handleSleep = (e) => {
    const newSleep = e.target.value;
    setSleep(newSleep)

  }
  const handleLife = (e) => {
    const newLife= e.target.value;
    setLife(newLife)
  }
  const handleWater = (e) => {
    const newWater= e.target.value;
    setWater(newWater)
  }
  const handleClick = async () => {
    console.log({
      sex, date, weight, wake, sleep, water, life
    }); 

    const payload = {
      sex, date, weight, wake, sleep, water, life
    }

   try{
    setLoading(true);

    const token = localStorage.getItem("token");

    const response = await fetch('https://dryaf-backend.onrender.com/generate-plan', {
      method: "POST",
      headers: {
        
        "Content-Type": "application/json",  
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    })

   
    if (response.ok){
      const data = await response.json();
      console.log(data)
      setPlan(data.hydrationPlan)
      console.log("Success")
      navigate('/plan')

    }
   }
   catch (err) {
    console.log(err);
  } finally {
    setLoading(false);  // hide spinner
  }
  }
  return(
    <>
    <div className={styles.signup}>

   
     <div className="image-wrapper">
       <img className={styles.img} src="/assets/questions.png" alt="hydration-flex" />
     </div>

     <div className={styles.form}>
       <div className={styles.subForm}>
       <div className={styles.heading}>Your sips should match your <span className={styles.story}>story.</span>< br/> Let’s craft your sip strategy </div>
         <select className={styles.mail} onChange={handleSex} value={sex}>
          <option disabled value="" >Choose your sex</option>
          <option value="f">Female</option>
          <option value="m">Male</option>
          <option value="o">Other</option>
         </select>
         <div className={styles.time}>
          <label className={styles.timeLabel}>Please enter your birth date</label>
          <input type="date" className={styles.dateInput} onChange={handleDate}/>
        </div>
         <input type="number" className={styles.mail} placeholder="Please enter your weight in kgs" onChange={handleWeight}></input>
         <div className={styles.time}>
          <label className={styles.timeLabel}>Please enter the time you wake up at</label>
          <input type="time" className={styles.timeInput} onChange={handleWake}/>
         </div>
        <div className={styles.time}>
          <label className={styles.timeLabel}>Please enter the time you sleep at</label>
          <input type="time" className={styles.timeInput} onChange={handleSleep}/>
        </div>
         <input type="number" className={styles.mail} placeholder="Please enter average water intake" onChange={handleWater}></input>
         <select className={styles.mail} onChange={handleLife} value={life}>
         <option value="" disabled>Activity Level</option>
          <option value="1">Sedentary Lifestyle</option>
          <option value="2">Mild Exercise</option>
          <option value="3">Gym Rat</option>
         </select>
         <div className={styles.buttonFlex}>
              <button 
                type="button" 
                onClick={handleClick} 
                className={styles.button}
                disabled={loading}  // disable while loading
              >
                {loading ? "Generating..." : "Submit"}
              </button>
            </div>
              {/* Show spinner if loading */}
              {loading && (
              <div className={styles.spinner}></div>
            )}
       </div>
     </div>
    </div>
   </>
  )
}

export default Questions