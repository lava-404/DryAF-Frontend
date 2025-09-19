import styles from "../../css-modules/Signup/SignupForm.module.css";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../services/firebase";
import { useNavigate } from "react-router-dom";

const SignupForm = () => {
  const navigate = useNavigate();

  const handleClick = async (e) => {
    e.preventDefault();

    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      console.log(user);

      const payload = {
        email: user.email,
        name: user.displayName
      }

      const response = await fetch("https://dryaf-backend.onrender.com/auth",{
        method: "POSt",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      })

      if (!response.ok){
        console.log(error)
      }

      const data = await response.json();
      localStorage.setItem("token", data.token);
      console.log("Signed in");
      navigate("/about-you");

    }
    catch (error) {
      console.log(error);
    }
  }

  return (
    <form onSubmit={handleClick} className={styles.signup}>
      <div className="image-wrapper">
        <img className={styles.img} src="/assets/signup2.png" alt="hydration-flex" />
      </div>

      <div className={styles.form}>
        <div className={styles.heading}>
          Let’s trade inbox love for hydration goals.
        </div>
        <div className={styles.subForm}>
          <input type="emaZil" placeholder="Please enter your mail" className={styles.mail} />
          <input type="password" placeholder="Please enter your password" className={styles.mail} />
          <button className={styles.button}>Signup</button>
          <button type="submit" className={styles.button}>
            Signup With Google
          </button>
        </div>
      </div>
    </form>
  );
};

export default SignupForm;
