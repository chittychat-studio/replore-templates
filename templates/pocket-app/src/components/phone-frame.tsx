/*
  PhoneFrame: a flat phone (no 3D) holding one live HTML app screen. Used in the screens
  carousel, on the Features page and on the 404 page. The screen is a picture of the app, so
  it is inert and hidden from assistive tech; the frame carries a text description instead.
*/
import type { CSSProperties } from "react";
import type { ScreenId } from "@/config/site";
import { AppScreen, describeScreen } from "@/components/app/screens";

interface Props {
  screen: ScreenId;
  weekly?: number;
  /** Rendered width, any CSS length. Defaults to the --device-w set by the parent. */
  width?: string;
  className?: string;
}

export function PhoneFrame({ screen, weekly, width, className }: Props) {
  return (
    <div
      className={`device ${className ?? ""}`}
      role="img"
      aria-label={describeScreen(screen, weekly)}
      style={width ? ({ "--device-w": width } as CSSProperties) : undefined}
    >
      <div className="device__screen" inert>
        <AppScreen id={screen} weekly={weekly} />
      </div>
    </div>
  );
}
