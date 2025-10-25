import React from 'react';
import Intro from '../../Components/Intro';
import About from '../../Components/About';
import HandsOn from '../../Components/HandsOn';
import HandsOn2 from '../../Components/HandsOn2';
import Approach from '../../Components/Approach';
import Feedbacks from '../../Components/Feedbacks';
import Investment from '../../Components/Investment';
import Opportunity from '../../Components/Opportunity';

const Home = () => {
  return (
    <section>
      <Intro />
      <About />
      <HandsOn />
      <HandsOn2 />
      <Approach />
      <Feedbacks />
      <Investment />
      <Opportunity />
    </section>
  );
};

export default Home;
