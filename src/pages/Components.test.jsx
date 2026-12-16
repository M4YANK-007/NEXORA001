import { render, screen, fireEvent } from "@testing-library/react";
import Components from "./Components.jsx";
describe("Components catalogue",()=>{it("filters components by search text",()=>{render(<Components/>);fireEvent.change(screen.getByLabelText(/search components/i),{target:{value:"Modal"}});expect(screen.getByText("Modal")).toBeInTheDocument();expect(screen.queryByText("Button")).not.toBeInTheDocument();});});
