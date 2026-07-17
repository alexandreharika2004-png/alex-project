import Box from "@mui/material/Box";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import CharacterCard from "./CharacterCard";

const characters = [
  {
    id: 1,
    name: "Kratos",
    subtitle: "Son of Sparta",
    image: "/SRC/assets/kratos.png",
    description: "Ancien général spartiate devenu Dieu de la Guerre...",
    rating: 5,
    age: 30,
    categorie: "Dieu",
  },
  {
    id: 2,
    name: "Atreus",
    subtitle: "Loki",
    image: "/SRC/assets/atreus.png",
    description: "Fils de Kratos, en quête de son identité...",
    rating: 4,
  },
  {
    id: 3,
    name: "Leon S. Kennedy",
    subtitle: "Agent of S.T.A.R.S",
    image: "/SRC/assets/Leon.jpg",
    description:
      "Agent de l'organisation S.T.A.R.S, spécialisé dans les situations d'urgence...",
    rating: 5,
    age: 22,
    categorie: "Humain",
  },
  {
    id: 4,
    name: "",
    subtitle: "",
    image: "/SRC/assets/",
    description: "Ancien général spartiate devenu Dieu de la Guerre...",
    rating: 5,
  },
  {
    id: 5,
    name: "",
    subtitle: "Son of Sparta",
    image: "/SRC/assets/",
    description: "Ancien général spartiate devenu Dieu de la Guerre...",
    rating: 5,
  },
  {
    id: 6,
    name: "",
    subtitle: "",
    image: "/",
    description: "",
    rating: 5,
  },
];

export default function MasonryImageList() {
  return (
    <Box
      sx={{
        width: "40%",
        maxHeight: "50%",
        overflowY: "auto",
        margin: "0 auto",
      }}
    >
      <ImageList variant="masonry" cols={3} gap={10}>
        {characters.map((char) => (
          <ImageListItem key={char.id}>
            <CharacterCard
              name={char.name}
              subtitle={char.subtitle}
              image={char.image}
              description={char.description}
              rating={char.rating}
              age={char.age}
              categorie={char.categorie}
            />
          </ImageListItem>
        ))}
      </ImageList>
    </Box>
  );
}
