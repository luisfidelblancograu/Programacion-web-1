import Image from "next/image";
import Colores from "@/app/components/Colores";

export default function Home() {
  return (
    <>
      <h1 className="text-3xl font-bold underline bg-red-500 text-blue-600">
        Hello World!
      </h1>

      <Colores />
    </>
  );
}
