"use client";

import { useState } from "react";
import Image from "next/image";

const instagramPosts = [
  {
    image: "/instagram/post1.jpg",
    url: "https://www.instagram.com/p/DUvavctiL0R/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    alt: "Publicación 1 de Instagram",
  },
  {
    image: "/instagram/post2.jpg",
    url: "https://www.instagram.com/p/DTSqsI2DBlH/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    alt: "Publicación 2 de Instagram",
  },
  {
    image: "/instagram/post3.jpg",
    url: "https://www.instagram.com/p/DRj5uyPjMoZ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    alt: "Publicación 3 de Instagram",
  },
];

export default function InstagramCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? instagramPosts.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === instagramPosts.length - 1 ? 0 : prev + 1
    );
  };

  const currentPost = instagramPosts[currentIndex];

  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">Instagram</span>
          <h2>Últimas publicaciones</h2>
        </div>

        <div className="instagram-single-carousel">
          <button
            type="button"
            className="instagram-arrow"
            onClick={prevSlide}
            aria-label="Ver publicación anterior"
          >
            ←
          </button>

          <a
            href={currentPost.url}
            target="_blank"
            rel="noopener noreferrer"
            className="instagram-single-card"
          >
            <Image
              src={currentPost.image}
              alt={currentPost.alt}
              width={500}
              height={500}
              className="instagram-single-image"
            />
          </a>

          <button
            type="button"
            className="instagram-arrow"
            onClick={nextSlide}
            aria-label="Ver publicación siguiente"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}