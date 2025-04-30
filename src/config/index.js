const BASE_URL =
  process.env.NEXT_PUBLIC_ENVIROMENT === "dev"
    ? "http://localhost:3000/api"
    : process.env.NEXT_PUBLIC_BASE_URL;

const NEXT_PUBLIC_STRIPE_KEY = process.env.NEXT_PUBLIC_STRIPE_KEY;

export { BASE_URL, NEXT_PUBLIC_STRIPE_KEY };