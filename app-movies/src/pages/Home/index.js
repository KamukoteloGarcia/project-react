
import Banner from "../../Components/Banner/index.js";
import Cards from "../../Components/Cards/index.js";
import Container from "../../Components/Container/index.js";
import Footer from "../../Components/Footer/index.js";
import Header from "../../Components/Header/index.js";

function Home(){
  return(
  <>
   <Header/>
    <Banner/>
    <Container>
    <h1>Hello World!</h1>
    <p>Olá mundo, estou gostando apredendo React, KJ</p>
    </Container>
    <Cards/>
    
      <Footer/>
  </>
  );
}
export default Home;