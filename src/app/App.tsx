import { RouterProvider } from "react-router";
import { router } from "./routes";
import { GradientProvider } from "./components/GradientProvider";
import "../styles/fonts.css";

export default function App() {
  return (
    <>
      <GradientProvider />
      <RouterProvider router={router} />
    </>
  );
}
