import React from "react";
import { Linkedin, Github, Instagram, Youtube } from "lucide-react";

const ICONS = { linkedin: Linkedin, github: Github, instagram: Instagram, youtube: Youtube };

const SocialIcon = ({ id, size = 18 }) => {
  const Icon = ICONS[id];
  return Icon ? <Icon size={size} strokeWidth={1.75} aria-hidden="true" /> : null;
};

export default SocialIcon;
