import App from "@/components/App";
export const dynamic = "force-static";
export const generateStaticParams = () => [{ slug: [] }];
export default function Page() { return <App />; }
