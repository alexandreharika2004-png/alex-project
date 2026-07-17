import { useState } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import Rating from "@mui/material/Rating";
import IconButton from "@mui/material/IconButton";
import Collapse from "@mui/material/Collapse";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShareIcon from "@mui/icons-material/Share";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { styled } from "@mui/material/styles";
import { Tooltip } from "@mui/material";

const GOLD = "#E8B923";
const CATEGORIE_COLORS = {
  Dieu: "#FFD700",
  "Demi-dieu": "#9B59FF",
  Humain: "#4183c0",
  Monstre: "#FF3B30",
  Mage: "#00BFFF",
};

const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme }) => ({
  marginLeft: "auto",
  color: GOLD,
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest,
  }),
  variants: [
    { props: ({ expand }) => !expand, style: { transform: "rotate(0deg)" } },
    { props: ({ expand }) => !!expand, style: { transform: "rotate(180deg)" } },
  ],
}));

export default function CharacterCard({
  name,
  subtitle,
  image,
  description,
  rating,
  age = "Inconnu",
  categorie,
}) {
  const [expanded, setExpanded] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [hovering, setHovering] = useState(false);

  const handleExpandClick = () => setExpanded((prev) => !prev);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (py - 0.5) * -12,
      ry: (px - 0.5) * 12,
    });
  };

  const handleMouseEnter = () => setHovering(true);
  const handleMouseLeave = () => {
    setHovering(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <Box
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      sx={{
        width: "100%",
        maxWidth: 220,
        borderRadius: "16px",
        padding: "3px",
        background:
          "linear-gradient(135deg, #F6D776 0%, #8A6A10 45%, #F6D776 100%)",
        boxShadow: hovering
          ? "0 14px 28px rgba(232,185,35,0.4)"
          : "0 4px 14px rgba(0,0,0,0.55)",
        transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) ${
          hovering ? "scale(1.03)" : "scale(1)"
        }`,
        transition: "transform 0.15s ease-out, box-shadow 0.25s ease",
        transformStyle: "preserve-3d",
        "&:hover .holo-shine": {
          transform: "translateX(130%)",
        },
      }}
    >
      <Card
        sx={{
          borderRadius: "13px",
          backgroundColor: "#111111",
          overflow: "hidden",
        }}
      >
        {/* Illustration plein cadre avec badge type + nameplate incrusté en bas */}
        <Box sx={{ position: "relative" }}>
          <CardMedia
            component="img"
            image={image}
            alt={name}
            sx={{ height: 260, objectFit: "cover", display: "block" }}
          />

          {/* Badge type/subtitle en haut à gauche, sur l'image */}
          <Typography
            sx={{
              position: "absolute",
              top: 8,
              left: 8,
              color: "#111",
              backgroundColor: CATEGORIE_COLORS[categorie] || GOLD,
              fontSize: "0.58rem",
              fontWeight: 700,
              letterSpacing: "0.6px",
              textTransform: "uppercase",
              borderRadius: "999px",
              px: 0.9,
              py: 0.2,
              maxWidth: "70%",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              boxShadow: "0 2px 6px rgba(0,0,0,0.5)",
            }}
          >
            {subtitle}
          </Typography>

          {/* Dégradé de lisibilité en bas de l'image */}
          <Box
            sx={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: "55%",
              background:
                "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 45%, transparent 100%)",
              pointerEvents: "none",
            }}
          />

          {/* Nameplate : nom + étoiles, incrusté sur l'image */}
          <Box
            sx={{
              position: "absolute",
              left: 0,
              bottom: 0,
              px: 1.25,
              pb: 1,
            }}
          >
            <Typography
              sx={{
                color: "#fff",
                fontWeight: 700,
                fontSize: "1rem",
                lineHeight: 1.15,
                letterSpacing: "0.2px",
                textShadow: "0 2px 4px rgba(0,0,0,0.8)",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {name}
            </Typography>
            <Rating
              value={rating}
              readOnly
              size="small"
              sx={{
                stroke: "black",
                mt: 0.4,
                color: GOLD,
              }}
            />
          </Box>

          <Box
            className="holo-shine"
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.35) 50%, transparent 60%)",
              transform: "translateX(-130%)",
              transition: "transform 0.7s ease",
              pointerEvents: "none",
            }}
          />
        </Box>

        {/* Texte "flavor" sous l'image */}
        <CardContent sx={{ pt: 1, pb: "8px !important" }}>
          <Typography
            sx={{
              color: "rgba(255,255,255,0.85)",
              fontStyle: "italic",
              fontSize: "0.78rem",
              lineHeight: 1.4,
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {description}
          </Typography>
        </CardContent>
        <CardActions disableSpacing sx={{ px: 1, pt: 0, pb: 0.75 }}>
          <Typography
            sx={{
              color: GOLD,
              fontSize: "0.7rem",
              fontWeight: 700,
              letterSpacing: "0.5px",
              mb: 0.5,
            }}
          >
            Âge {age}
          </Typography>
          <Typography
            sx={{
              position: "absolute",
              bottom: 10,
              right: 25,
              color: GOLD,

              fontSize: "0.7rem",
              fontWeight: 700,
              letterSpacing: "0.5px",
              mb: 0.5,
            }}
          >
            {categorie}
          </Typography>
        </CardActions>
      </Card>
    </Box>
  );
}
