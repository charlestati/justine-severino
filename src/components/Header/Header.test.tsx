import React from "react";
import renderer from "react-test-renderer";
import Header from "./Header";

jest.mock("@reach/router", () => ({
  useLocation: (): {
    pathname: "/";
  } => ({
    pathname: "/",
  }),
}));

describe("Header", () => {
  it("renders correctly", () => {
    const tree = renderer.create(<Header siteTitle="Site Title" />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
