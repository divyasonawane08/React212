import { render, screen } from "@testing-library/react";
import Counter from "./Counter"



test('render count val is 0',() => {
    render(<Counter/>);
    const countval=screen.getByText(/count: 0/i);
    expect(countval).toBeInTheDocument();
});