import { md } from "../components/markdown.jsx";
import { Container, Checkbox, Range, Result, Row } from "../components/tool.jsx";

export const meta = {
  title: "Passphrase Generator",
  description: "Generate cryptographically secure passphrases easily.",
  type: "tool",
  tag: "Utility",
  scripts: ["/assets/scripts/passphrase-generator.js"],
};

export default () => (
  <>
    <Container>
      <h1>Passphrase Generator</h1>
      <div class="markdown">
        {md(
          "Passphrases are easy to remember and hard for a computer to guess. Best used for your master password or for your Wi-Fi password.",
        )}
      </div>
      <Result id="result" placeholder="..." />
      <div class="margin">
        <Checkbox id="cap" label="Capitalze Words" />
        <Checkbox id="sep" label="No Separator" />
      </div>
      <Range id="range" min={1} max={16} value={4} />
      <Row>
        <button id="generate-passphrase">Generate Passphrase</button>
        <button id="clipboard">Copy Passphrase</button>
      </Row>
    </Container>
  </>
);
