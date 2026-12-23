import Box from "@mui/material/Box";
import React from "react";

interface TagProps {
  color?: string;
  label?: string;
  textColor?: string;
  pt?: number;
  pb?: number;
  pl?: number;
  pr?: number;
  fontSize?: number;
}

export default function Tag({
  color,
  label = "Tag",
  textColor,
  pt = 4,
  pb = 4,
  pl = 14,
  pr = 14,
  fontSize = 14,
}: TagProps) {
  return (
    <Box
      style={{
        borderRadius: 28,
        backgroundColor: color,
        color: textColor,
        width: "fit-content",
        paddingTop: pt,
        paddingBottom: pb,
        paddingLeft: pl,
        paddingRight: pr,
        fontSize: fontSize,
      }}
    >
      {label}
    </Box>
  );
}
