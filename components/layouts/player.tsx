"use client";

import {
  Heart,
  MonitorSpeaker,
  MoreHorizontal,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
  SquarePlus,
  TextInitial,
  Volume1,
} from "lucide-react";
import { Button } from "../ui/button";
import { Slider } from "../ui/slider";

export const Player = ({ ...props }: React.ComponentProps<"div">) => {
  return (
    <div {...props} className="bg-accent/90 w-full h-[80px] rounded-xl px-4">
      <div className="flex items-center h-full gap-5">
        <div className="flex gap-2 text-muted-foreground">
          <Button size="icon" className="rounded-full">
            <Play />
          </Button>
          <Button size="icon" variant={"ghost"}>
            <SkipBack />
          </Button>
          <Button size="icon" variant={"ghost"}>
            <SkipForward />
          </Button>
          <Button size="icon" variant={"ghost"}>
            <Shuffle />
          </Button>
          <Button size="icon" variant={"ghost"}>
            <Repeat />
          </Button>
          <div className="flex items-center">
            <span>2:34</span>
            <Slider defaultValue={[70]} max={100} className="p-1 w-96" />
            <span>3:32</span>
          </div>
          <Button size="icon" variant={"ghost"}>
            <Volume1 />
          </Button>
        </div>
        {/* Track Action */}
        <div className="flex justify-between w-full items-center">
          <div className="flex gap-2 items-center">
            <div className="w-16 h-16 bg-red-800" />
            <div className="flex flex-col">
              <span>Some title</span>
              <span className="text-muted-foreground text-sm">Author name</span>
            </div>
          </div>
          <div className="text-muted-foreground">
            <Button size="icon" variant={"ghost"}>
              <Heart />
            </Button>
            <Button size="icon" variant={"ghost"}>
              <SquarePlus />
            </Button>
            <Button size="icon" variant={"ghost"}>
              <TextInitial />
            </Button>
            <Button size="icon" variant={"ghost"}>
              <MonitorSpeaker />
            </Button>
            <Button size="icon" variant={"ghost"}>
              <MoreHorizontal />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
