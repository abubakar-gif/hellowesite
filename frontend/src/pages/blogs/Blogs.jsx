import React from "react";

import BlogData from "../../data/blogs.json";

function Blogs() {
  return (
    <section className="section__container Blog__container">
      <h2 className="section__header">Latest from Blog</h2>
      <p className="section__subheader ">
        Elevate Your wardrode with our freshest style tips, trends, and
        insiration on our Blog
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12">
        {
          BlogData.map((Blog,i)=>(
          <div key={i} className="Blog__card cursor-pointer hover:scale-105 transition-all duration-300">
            <img src={Blog.imageUrl} alt="Blog" />
            <div className="blog__card__content">
              <h6>{Blog.subtitle}</h6>
              <h4>{Blog.title}</h4>
              <p>{Blog.date}</p>
              
            </div>

          </div>
          ))
        }
      </div>
    </section>
  );
}

export default Blogs;
