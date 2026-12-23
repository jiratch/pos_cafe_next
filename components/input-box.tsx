"use client";

import React from "react";
import TextField from "@mui/material/TextField";

interface InputProps {
  type?: string;
  id: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  onChange: React.ChangeEventHandler<
    HTMLInputElement | HTMLTextAreaElement,
    Element
  >;
}
export default function InputBox({
  type,
  id,
  required,
  placeholder,
  value,
  onChange,
}: InputProps) {
  return (
    <TextField
      id={id}
      placeholder={placeholder}
      required={required}
      value={value}
      onChange={onChange}
      type={type}
      sx={{
        "& .MuiOutlinedInput-root": {
          height: 44, // ปรับความสูงกล่อง
          borderRadius: "12px",
          "& fieldset": {
            borderColor: "#F2C04F", // สีขอบปกติ
            borderWidth: "1.5px", // ความหนาขอบ
          },
          "&:hover fieldset": {
            borderColor: "#F2C04F", // สีขอบตอนเอาเมาส์ชี้
          },
          "& input:-webkit-autofill": {
            WebkitBoxShadow: "0 0 0 1000px white inset",
            WebkitTextFillColor: "#000000",
            caretColor: "#000000",
          },
          "&.Mui-focused fieldset": {
            borderColor: "#F2C04F !important",
            borderWidth: "2px !important",
            boxShadow: "0 0 0 3px #FDF1CC",
          },
        },
        // ขยับ label ให้กึ่งกลางพอดีเมื่อลด height
        "& .MuiInputLabel-root": {
          transform: "translate(14px, 11px) scale(1)",
        },
        "& .MuiInputLabel-shrink": {
          transform: "translate(14px, -9px) scale(0.75)",
        },
      }}
    ></TextField>
  );
}
