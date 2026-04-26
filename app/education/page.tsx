import type { Metadata } from "next";
import EducationClient from "./EducationClient";

export const metadata: Metadata = {
  title: "Education",
  description: "Educational background and training of Bathiya Nethsara.",
};

export default function EducationPage() {
  return <EducationClient />;
}
