import { Album } from "@/components/album";

export default function Home() {
  return (
    <div className="w-full p-4">
      <Album
        data={{
          title: "Mix",
          cover:
            "https://i.pinimg.com/736x/19/ba/55/19ba5566ee0daedb289c8a7e93366264.jpg",
          performers: ["Some", "Another One"],
        }}
      />
    </div>
  );
}
