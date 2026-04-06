import Card from "./card";
import Footer from "./foorter";
import Hero from "./hero";
import Nav from "./nav";
import Signin from "./signin";

export default function App() {
  return (
    <div className={`bg-blue-700  min-h-screen `}>
      <Nav></Nav>
      <Hero></Hero>
      <Card></Card>
      <Signin></Signin>
      <Footer></Footer>

    </div>
  )
}