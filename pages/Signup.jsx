import SignupForm from '../components/Signup/SignupForm'
import styles from '../css-modules/Signup/Signup.module.css'
import Header from "../components/Landing/Header"

const Signup = () => {
  return(
    <>
    <Header />
    <div className= {styles.main}>
      <SignupForm />
    </div>

    </>
  )
}

export default Signup