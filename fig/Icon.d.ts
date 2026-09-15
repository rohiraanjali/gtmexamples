import * as React from 'react';
export type IconName =
  | "HeadBun2"
  | "HeadShaved3"
  | "PushPinProperty1Black"
  | "PushPinProperty1Blue"
  | "PushPinProperty1Grey"
  | "PushPinProperty1Orange"
  | "PushPinProperty1Red"
  | "PushPinProperty1Variant8"
  | "PushPinProperty1Violet"
  | "PushPinProperty1Yellow";
export interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number | string;
}
export declare const Icon: React.FC<IconProps>;
export default Icon;
