import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Hero from "../Hero";

describe("Hero Component", () => {
    it("renders title and CTA", () => {
        render(<Hero />);
        expect(screen.getByText(/Peternak Muda/i)).toBeInTheDocument();
        expect(screen.getByRole("link", { name: /Daftar Sekarang/i })).toBeInTheDocument();
    });
});