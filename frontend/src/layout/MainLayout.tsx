import React from "react"
import { Outlet } from "react-router-dom"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import RightSideBar from "./RightSideBar"
import LeftSideBar from "./LeftSideBar"
import AudioPlayer from "./AudioPlayer"
import PlayBackControl from "./PlayBackControl"
const MainLayout = () => {
  const isMobile = false
  return (
    <div className="h-screen bg-black text-white flex flex-col">
      <ResizablePanelGroup
        direction="horizontal"
        className="flex-1 flex h-full overflow-hidden"
      >
        <AudioPlayer />
        <ResizablePanel
          defaultSize={20}
          minSize={isMobile ? 0 : 10}
          maxSize={30}
        >
          <LeftSideBar />
        </ResizablePanel>
        <ResizableHandle className="w-2 bg-black rounded-lg transition-colors" />
        {/* main layout */}
        <ResizablePanel defaultSize={isMobile ? 80 : 60}>
          <Outlet />
        </ResizablePanel>
        <ResizablePanel minSize={0} defaultSize={20} collapsedSize={0}>
          <RightSideBar />
        </ResizablePanel>
      </ResizablePanelGroup>
      <PlayBackControl />
    </div>
  )
}

export default MainLayout
