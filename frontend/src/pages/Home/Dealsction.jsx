import React from "react";
import dealsimg from "../../assets/deals.png";

function Dealsction() {
  return <section className="section__container deals__container">
    <div className="deals__image">
        <img src={dealsimg} alt="" />
      </div>
      <div className="deals__content">
        <h5>Get UP to 20% discount</h5>
        <h4>Deals of this month</h4>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quae quos,
          repudiandae nihil officia perferendis voluptate reprehenderit totam
          voluptatem a modi.
        </p>
        <div className="deals__countdown flex-wrap">
        <div className="deals__countdown__card">
          <h4>20</h4>
          <p>Hours</p>
        </div>
        <div className="deals__countdown__card">
          <p>14</p>
          <p>Days</p>
        </div>
        <div className="deals__countdown__card">
          <p>15</p>
          <p>Minutes</p>
        </div>
        <div className="deals__countdown__card">
          <p>5</p>
          <p>seconds</p>
        </div>
      </div>
      </div>
  </section>;
}

export default Dealsction;







