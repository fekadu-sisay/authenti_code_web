import { Button } from "../ui/button";
import { useNavigate } from "react-router";

const Header = () => {
  const navigate = useNavigate();
  return (
    <header className="border-b backdrop-blur bg-background/70 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="text-xl font-bold">Authenticode</div>
        <div className="flex justify-end">
          <Button variant="ghost" onClick={() => navigate("/")}>
            Home
          </Button>
          <Button onClick={() => navigate("/job")}>Get Started</Button>{" "}
        </div>
      </div>
    </header>
  );
};

export default Header;
