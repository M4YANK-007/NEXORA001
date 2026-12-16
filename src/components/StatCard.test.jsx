import { render, screen } from "@testing-library/react";
import StatCard from "./StatCard.jsx";
it("renders a metric label and value", () => { render(<StatCard label="Components" value="32" note="Library" />); expect(screen.getByText("Components")).toBeInTheDocument(); expect(screen.getByText("32")).toBeInTheDocument(); });
