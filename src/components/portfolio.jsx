import React, { useState } from "react";
import { IonIcon } from "@ionic/react";
import { chevronDown, eyeOutline } from "ionicons/icons";

const categories = ["All", "Web design", "Applications", "Web development"];

const projects = [
  { title: "Finance", img: "project-1.jpg", category: "Web development" },
  { title: "Orizon", img: "project-2.png", category: "Web development" },
  { title: "Fundo", img: "project-3.jpg", category: "Web design" },
  { title: "Brawlhalla", img: "project-4.png", category: "Applications" },
  { title: "DSM.", img: "project-5.png", category: "Web design" },
  { title: "MetaSpark", img: "project-6.png", category: "Web design" },
  { title: "Summary", img: "project-7.png", category: "Web development" },
  { title: "Task Manager", img: "project-8.jpg", category: "Applications" },
  { title: "Arrival", img: "project-9.png", category: "Web development" }
];

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <article className="portfolio" data-page="portfolio">
      <header>
        <h2 className="h2 article-title">Portfolio</h2>
      </header>

      <section className="projects">
        {/* Filter Buttons */}
        <ul className="filter-list">
          {categories.map((cat) => (
            <li className="filter-item" key={cat}>
              <button
                className={selectedCategory === cat ? "active" : ""}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>

        {/* Custom Select Dropdown */}
        <div className="filter-select-box">
          <button
            className="filter-select"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <div className="select-value">{selectedCategory}</div>
            <div className="select-icon">
              <IonIcon icon={chevronDown} />
            </div>
          </button>

          {dropdownOpen && (
            <ul className="select-list">
              {categories.map((cat) => (
                <li className="select-item" key={cat}>
                  <button
                    onClick={() => {
                      setSelectedCategory(cat);
                      setDropdownOpen(false);
                    }}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Filtered Projects */}
        <ul className="project-list">
          {filteredProjects.map((project, index) => (
            <li
              className="project-item active"
              data-category={project.category.toLowerCase()}
              key={index}
            >
              <a href="#">
                <figure className="project-img">
                  <div className="project-item-icon-box">
                    <IonIcon icon={eyeOutline} />
                  </div>
                  <img
                    src={`/src/assets/images/${project.img}`}
                    alt={project.title.toLowerCase()}
                    loading="lazy"
                  />
                </figure>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-category">{project.category}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
};

export default Portfolio;
