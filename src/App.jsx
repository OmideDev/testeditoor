import { useState } from "react";
import { Editor } from "@omidtz/react-editor";

function App() {
  const [theme, setTheme] = useState("light");
  const [direction, setDirection] = useState("ltr");
  const [readOnly, setReadOnly] = useState(false);
  const [html, setHtml] = useState("");
  const [json, setJson] = useState(null);

  const handleChange = ({ html: nextHtml, json: nextJson }) => {
    setHtml(nextHtml);
    setJson(nextJson);
    console.log("onChange html:", nextHtml);
    console.log("onChange json:", nextJson);
  };

  const handleImageUpload = async (file) => {
    // Mock upload: return a local object URL
    console.log("onImageUpload:", file.name, file.size);
    await new Promise((r) => setTimeout(r, 400));
    return URL.createObjectURL(file);
  };

  const handleFileUpload = async (file) => {
    console.log("onFileUpload:", file.name, file.size);
    await new Promise((r) => setTimeout(r, 400));
    return {
      url: URL.createObjectURL(file),
      name: file.name,
      size: file.size,
    };
  };

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>@omidtz/react-editor</h1>
          <p>Local test playground · v0.2.0</p>
        </div>

        <div className="controls">
          <label>
            Theme
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
            >
              <option value="light">light</option>
              <option value="dark">dark</option>
            </select>
          </label>

          <label>
            Direction
            <select
              value={direction}
              onChange={(e) => setDirection(e.target.value)}
            >
              <option value="ltr">ltr</option>
              <option value="rtl">rtl</option>
            </select>
          </label>

          <label className="checkbox">
            <input
              type="checkbox"
              checked={readOnly}
              onChange={(e) => setReadOnly(e.target.checked)}
            />
            Read only
          </label>
        </div>
      </header>

      <main className="editor-wrap">
        <Editor
          placeholder="Start writing… try / for slash commands"
          theme={theme}
          direction={direction}
          readOnly={readOnly}
          autoSave
          onChange={handleChange}
          onImageUpload={handleImageUpload}
          onFileUpload={handleFileUpload}
        />
      </main>

      <section className="output">
        <h2>HTML Output</h2>
        <pre>{html || "(empty)"}</pre>

        <h2>JSON Output</h2>
        <pre>{json ? JSON.stringify(json, null, 2) : "(empty)"}</pre>
      </section>
    </div>
  );
}

export default App;
