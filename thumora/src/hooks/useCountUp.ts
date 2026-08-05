import { useInView } from "react-intersection-observer";

export function useCountUpTrigger() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return { ref, inView };
}
