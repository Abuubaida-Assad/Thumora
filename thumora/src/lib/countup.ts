import CU from "react-countup";

const CountUp = (CU as unknown as { default: typeof CU }).default || CU;

export default CountUp;
