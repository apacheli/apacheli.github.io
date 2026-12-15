import { md } from "../components/markdown.jsx";
import { Checkbox, Container, Range, Result, Row } from "../components/tool.jsx";

export const meta = {
  title: "Password Generator",
  description: "Generate cryptographically-secure passwords with the press of a button.",
  type: "tool",
  tag: "Utility",
  scripts: ["/assets/scripts/password-generator.js"],
};

export default () => (
  <>
    <Container>
      <h2>Password Generator</h2>
      <div class="markdown">
        {md("> [!tip] We recommend your passwords are `16` or more characters long.")}
        {md(
          "Generate cryptographically-secure passwords with the press of a button. Can also be used for general-purpose stuff like generating random numbers by unchecking everything except `digits`.",
        )}
      </div>
      <Result id="result" placeholder="..." />
      <div class="margin">
        <Checkbox id="lower" label="Lowercase Letters" checked />
        <Checkbox id="upper" label="Uppercase Letters" checked />
        <Checkbox id="digits" label="Digits" checked />
        <Checkbox id="symbols" label="Symbols" checked />
      </div>
      <Range id="range" min={4} max={256} value={16} />
      <Row>
        <button id="generate-password">Generate Password</button>
        <button id="clipboard">Copy Password</button>
      </Row>
    </Container>
  </>
);
