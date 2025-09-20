import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect } from "vitest";
import App from "./App";

let clickButton=async(type)=>{
  const buttonInc=screen.getByRole("button", {name:type})
  await userEvent.click(buttonInc)
}

test("check initial",
  ()=>{
    render(<App/>)
    const divElement=screen.getByText(/count 0/i)
    expect(divElement).toBeInTheDocument()
  }
)

test("check inc",
  async ()=>{
    render(<App/>)
    await clickButton("inc")
    const divElement=screen.getByText(/count 1/i)
    expect(divElement).toBeInTheDocument()
  }
)

test("check double inc",
  async ()=>{
    render(<App/>)
    for(let i=0;i<2;i++){
      await clickButton("inc")
    }
    const divElement=screen.getByText(/count 2/i)
    expect(divElement).toBeInTheDocument()
  }
)

test("check dec",async()=>{
  render(<App/>)
  await clickButton("dec")
  let divElement=screen.getByText(/count -1/i)
  expect(divElement).toBeInTheDocument()
})

test("check double inc",
  async ()=>{
    render(<App/>)
    for(let i=0;i<2;i++){
      await clickButton("dec")
    }
    const divElement=screen.getByText(/count -2/i)
    expect(divElement).toBeInTheDocument()
  }
)

test("check reset",async()=>{
  render(<App/>)
  await clickButton("dec")
  await clickButton("reset")
  let divElement2=screen.getByText(/count 0/i)
  expect(divElement2).toBeInTheDocument()
})