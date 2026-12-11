import { useLottie } from "lottie-react";

type LottieAnimationProps = {
  animationData: Record<string, unknown>;
  loop?: boolean;
  autoplay?: boolean;
};

const LottieAnimation = ({
  animationData,
  loop = true,
  autoplay = true,
}: LottieAnimationProps) => {
  const { View } = useLottie({ animationData, loop, autoplay });
  return View;
};

export default LottieAnimation;