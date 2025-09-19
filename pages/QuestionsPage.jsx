import Questions from "../components/Questions/Questions"
import styles from "../css-modules/Questions/QuestionsPage.module.css"
import Header from "../components/Landing/Header"
const QuestionsPage = () => {
  return(
    <>
      <div className={styles.main}>
        <Header />
        <Questions />
      </div>
    </>
  )
}

export default QuestionsPage