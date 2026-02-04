import React from "react";
import { Typewriter } from "react-simple-typewriter";
import {Skills,Hero_section,Project,About,SlideToAction,Contact} from '../file_path.js'
function Home() {


  return (
  
    <div>
      {/* page 1 */}
      <Hero_section/>
      {/* page 2 */}
      <Project/>
      {/* Pgae 3 */}
      <About/>
      {/* page 4 */}
      <Skills/>
      {/* page 5 */}
      <Contact/>

      {/* <SlideToAction/> */}
    </div>
  );
}

export default Home;
