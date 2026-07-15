import "./App.css";
import MyButton from "./component/MyButton";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import CardHeader from "@mui/material/CardHeader";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import { red } from "@mui/material/colors";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShareIcon from "@mui/icons-material/Share";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Collapse from "@mui/material/Collapse";
import { styled } from "@mui/material/styles";
import CardActions from "@mui/material/CardActions";
import { useState } from "react";
import Box from "@mui/material/Box";
import Rating from "@mui/material/Rating";
import CharacterCard from "./component/CharacterCard";

const characters = [
  {
    id: 1,
    name: "Kratos",
    subtitle: "Son of Sparta",
    image: "/SRC/assets/kratos.png",
    description: "Ancien général spartiate devenu Dieu de la Guerre...",
    rating: 5,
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
    image: "/SRC/assets/leon.png",
    description:
      "Agent de l'organisation S.T.A.R.S, spécialisé dans les situations d'urgence...",
    rating: 5,
  },
  {
    id: 4,
    name: "Kratos",
    subtitle: "Son of Sparta",
    image: "/SRC/assets/kratos.png",
    description: "Ancien général spartiate devenu Dieu de la Guerre...",
    rating: 5,
  },
  {
    id: 5,
    name: "Kratos",
    subtitle: "Son of Sparta",
    image: "/SRC/assets/kratos.png",
    description: "Ancien général spartiate devenu Dieu de la Guerre...",
    rating: 5,
  },
  {
    id: 6,
    name: "Kratos",
    subtitle: "Son of Sparta",
    image: "/SRC/assets/kratos.png",
    description: "Ancien général spartiate devenu Dieu de la Guerre...",
    rating: 5,
  },
];

export default function App() {
  return (
    <Box
      sx={{
        flexDirection: "horizontal",
        display: "flex",
        flexWrap: "wrap",
        gap: 2,
        justifyContent: "center",
        minHeight: "100vh",
      }}
    >
      <Grid
        container
        spacing={3}
        sx={{
          display: "grid",
          gridTemplateColumns: {
            lg: "repeat(5, 1fr)",
            gap: 40,
          },
        }}
      >
        {characters.map((char) => (
          <CharacterCard
            key={char.id}
            name={char.name}
            subtitle={char.subtitle}
            image={char.image}
            description={char.description}
            rating={char.rating}
          />
        ))}
      </Grid>
    </Box>
  );
}
