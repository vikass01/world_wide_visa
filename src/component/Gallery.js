import React, { useState } from "react";
import "./gallery.css";
import Lightbox from "react-image-lightbox";
import "react-image-lightbox/style.css";
import image1 from "../Airport_Drops/001.jpeg";
import image2 from "../Airport_Drops/002.jpeg";
import image3 from "../Airport_Drops/003.jpeg";
import image4 from "../Airport_Drops/004.jpeg";
import image5 from "../Airport_Drops/005.jpeg";
import image6 from "../Airport_Drops/006.jpeg";
import image7 from "../Airport_Drops/007.jpeg";
import image8 from "../Airport_Drops/008.jpeg";
import image9 from "../Airport_Drops/009.jpeg";
import image10 from "../Airport_Drops/0010.jpeg";
import image11 from "../Airport_Drops/0011.jpeg";
import image12 from "../Airport_Drops/0012.jpeg";
import image13 from "../Airport_Drops/0013.jpeg";
import image14 from "../Airport_Drops/0014.jpeg";
import image15 from "../Airport_Drops/0015.jpeg";
import image16 from "../Airport_Drops/0016.jpeg";
import image18 from "../Airport_Drops/0018.jpeg";
import image19 from "../Airport_Drops/0019.jpeg";
import image20 from "../Airport_Drops/0020.jpeg";
import image21 from "../Airport_Drops/0021.jpeg";
import image22 from "../Airport_Drops/0022.jpeg";
import image23 from "../Airport_Drops/0023.jpeg";
import image24 from "../Airport_Drops/0024.jpeg";
import image25 from "../Airport_Drops/0025.jpeg";
import image26 from "../Airport_Drops/0026.jpeg";
import image27 from "../Airport_Drops/0027.jpeg";

import { FiMaximize2 } from "react-icons/fi";
import PageIntro from "./PageIntro";
const photos = [
  image1,
  image7,
  image2,
  image8,
  image9,
  image10,
  image11,
  image3,
  image12,
  image4,
  image13,
  image14,
  image15,
  image16,
  image18,
  image19,
  image20,
  image5,
  image21,
  image6,
  image22,
  image23,
  image24,
  image25,
  image26,
  image27,
];
const portraits = new Set([image1, image2, image3, image4, image5, image6]);
export default function Gallery() {
  const [index, setIndex] = useState(-1);
  const count = photos.length;
  const next = (index + 1) % count,
    prev = (index + count - 1) % count;
  return (
    <main>
      <PageIntro
        label="Student gallery"
        title="Airport departures"
        description="A look at the farewells and celebrations as our students set off to study abroad."
      />
      <section className="bound photoWall rise" aria-label="Departure photos">
        {photos.map((photo, i) => (
          <button
            key={photo}
            className={portraits.has(photo) ? "portrait" : ""}
            onClick={() => setIndex(i)}
            aria-label={`Open departure photo ${i + 1} of ${count}`}
          >
            <img src={photo} alt="" loading={i < 5 ? "eager" : "lazy"} />
            <span>
              <FiMaximize2 />
            </span>
          </button>
        ))}
      </section>
      {index >= 0 && (
        <Lightbox
          mainSrc={photos[index]}
          nextSrc={photos[next]}
          prevSrc={photos[prev]}
          imageTitle={`Airport departures ? ${index + 1} / ${count}`}
          onCloseRequest={() => setIndex(-1)}
          onMovePrevRequest={() => setIndex(prev)}
          onMoveNextRequest={() => setIndex(next)}
        />
      )}
    </main>
  );
}
