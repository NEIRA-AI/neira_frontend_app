import { Component, lazy, Suspense, useState, type ReactNode } from "react";

import { cn } from "@/shared/lib/cn";

import botImage from "@/shared/assets/neira-bot.png";

const RobotScene = lazy(() => import("./robot-3d/robot-scene"));

const isWebGLAvailable = () => {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
};

class SceneBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function StaticRobot() {
  return (
    <img
      alt=""
      className="absolute top-1/2 left-1/2 h-[126px] w-[118px] -translate-x-1/2 -translate-y-1/2"
      draggable={false}
      src={botImage}
    />
  );
}

export function RobotIllustration({ className }: { className?: string }) {
  const [canRender3d] = useState(isWebGLAvailable);

  return (
    <div
      aria-hidden
      className={cn("relative mx-auto size-[200px] select-none", className)}
    >
      <div className="absolute inset-0 rounded-full bg-[#A670F8]/8" />
      <div className="absolute inset-[28px] rounded-full bg-[#A670F8]/14" />
      {canRender3d ? (
        <SceneBoundary fallback={<StaticRobot />}>
          <Suspense fallback={<StaticRobot />}>
            <div className="ob-animate-fade-in absolute -inset-6">
              <RobotScene />
            </div>
          </Suspense>
        </SceneBoundary>
      ) : (
        <StaticRobot />
      )}
    </div>
  );
}
