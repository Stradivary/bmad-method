import { render, screen } from "@testing-library/react";
import Footer from "../Footer";

describe("Footer Component", () => {
	it("renders copyright text", () => {
		render(<Footer />);
		const copyright = screen.getByText(/©|copyright/i);
		expect(copyright).toBeInTheDocument();
	});

	it("renders at least one social media link", () => {
		render(<Footer />);
		const links = screen.queryAllByRole("link");
		expect(links.length).toBeGreaterThan(0);
	});

	it("renders social media icons with accessible labels", () => {
		render(<Footer />);
		const possibleSocials = ["instagram", "facebook", "twitter", "youtube", "linkedin"];
		const found = possibleSocials.some((social) =>
			screen.queryByRole("link", { name: new RegExp(social, "i") })
		);
		expect(found).toBeTruthy();
	});
});
