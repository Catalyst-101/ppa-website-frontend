import preschoolImage from "../assets/images/programs_1/1.jpeg";
import primaryImage from "../assets/images/programs_1/2.jpeg";
import middleImage from "../assets/images/hero/3.jpeg";
import highImage from "../assets/images/hero/4.jpeg";

export const homePrograms = [
  {
    title: "Pre School",
    grades: "Playgroup, Reception 1, Reception 2",
    description: "A caring early learning environment where children begin their educational journey through play, discovery, language development, creativity, and social growth.",
    image: preschoolImage,
    imageAlt: "Preschool children learning together",
    icon: "leaf",
    color: "bg-honey/15",
    href: "/academics/playgroup",
  },
  {
    title: "Primary",
    grades: "Grade 1 to Grade 6",
    description: "A strong foundation program for Grades 1 to 6, focused on core academic skills, confidence building, discipline, curiosity, and overall character development.",
    image: primaryImage,
    imageAlt: "Primary school students learning together",
    icon: "spark",
    color: "bg-flame/[.07]",
    href: "/academics/grade-1",
  },
  {
    title: "Middle",
    grades: "Grade 7 and Grade 8",
    description: "A balanced academic stage for Grades 7 and 8, helping students strengthen concepts, develop independent thinking, and prepare for higher-level studies.",
    image: middleImage,
    imageAlt: "Students outdoors at school",
    icon: "book",
    color: "bg-mist",
    href: "/academics/grade-7",
  },
  {
    title: "High",
    grades: "Grade 9 and Grade 10",
    description: "A focused program for Grades 9 and 10, designed to prepare students for board examinations while building responsibility, confidence, and future academic readiness.",
    image: highImage,
    imageAlt: "Students gathered outdoors at school",
    icon: "book",
    color: "bg-honey/15",
    href: "/academics/grade-9",
  },
];
