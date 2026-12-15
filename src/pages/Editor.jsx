import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import CodeMirror from "@uiw/react-codemirror";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { javascript } from "@codemirror/lang-javascript";
import { oneDark } from "@codemirror/theme-one-dark";
import {
  ArrowLeft,
  Code2,
  Eye,
  Monitor,
  Smartphone,
  Save,
  MousePointer2,
} from "lucide-react";

import { templateRegistry } from "../data/templateRegistry";
import "../styles/editor.css";

function Editor() {
  const { templateId } = useParams();
  const template = templateRegistry.find(
    (item) => item.id === templateId
  );

  const [htmlCode, setHtmlCode] = useState(template?.html ?? "");
  const [cssCode, setCssCode] = useState(template?.css ?? "");
  const [jsCode, setJsCode] = useState(template?.js ?? "");

  const [activeTab, setActiveTab] = useState("html");
  const [mode, setMode] = useState("visual");
  const [device, setDevice] = useState("desktop");
  const [visualDraft, setVisualDraft] = useState("");
  const [isDirty, setIsDirty] = useState(false);

  const previewRef = useRef(null);

  useEffect(() => {
    function handleMessage(event) {
      if (event.source !== previewRef.current?.contentWindow) return;
      if (event.data?.type !== "visual-change") return;

      setVisualDraft(event.data.html);
      setIsDirty(true);
    }

    window.addEventListener("message", handleMessage);

    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const previewDocument = useMemo(() => {
    const visualScript = `
      (() => {
        const visualMode = ${mode === "visual"};

        document.body.contentEditable = visualMode;
        document.body.style.outline = visualMode
          ? "2px dashed #8b5cf6"
          : "none";

        if (visualMode) {
          document.body.addEventListener("input", () => {
            parent.postMessage({
              type: "visual-change",
              html: (() => {
                const clone = document.body.cloneNode(true);
                clone.querySelectorAll("script").forEach(script => script.remove());
                return clone.innerHTML;
                })()
            }, "*");
          });
        }
      })();
    `;

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>${cssCode}</style>
        </head>
        <body>
          ${htmlCode}
          <script>${visualScript}<\/script>
          <script>${jsCode}<\/script>
        </body>
      </html>
    `;
  }, [htmlCode, cssCode, jsCode, mode]);

  const activeCode = {
    html: htmlCode,
    css: cssCode,
    javascript: jsCode,
  }[activeTab];

  const extensions = {
    html: html(),
    css: css(),
    javascript: javascript(),
  };

  function updateCode(value) {
    if (activeTab === "html") setHtmlCode(value);
    if (activeTab === "css") setCssCode(value);
    if (activeTab === "javascript") setJsCode(value);
  }

  function saveVisualChanges() {
    if (!visualDraft) return;

    setHtmlCode(visualDraft);
    setVisualDraft("");
    setIsDirty(false);
  }

  if (!template) {
    return (
      <div className="editor-not-found">
        <h2>Template not found</h2>
        <Link to="/templates">Back to templates</Link>
      </div>
    );
  }

  return (
    <main className="editor-workspace">
      <header className="editor-toolbar">
        <Link to="/templates" className="editor-back">
          <ArrowLeft size={18} />
          <span>Back</span>
        </Link>

        <div className="editor-project-name">
          <strong>{template.name}</strong>
          <span>{isDirty ? "Unsaved changes" : "All changes saved"}</span>
        </div>

        <div className="editor-toolbar-actions">
          <button
            className={mode === "visual" ? "active" : ""}
            onClick={() => setMode("visual")}
          >
            <MousePointer2 size={16} />
            Visual
          </button>

          <button
            className={mode === "code" ? "active" : ""}
            onClick={() => setMode("code")}
          >
            <Code2 size={16} />
            Code
          </button>

          {mode === "visual" && (
            <button
              className="editor-save"
              onClick={saveVisualChanges}
              disabled={!isDirty}
            >
              <Save size={16} />
              Save
            </button>
          )}
        </div>
      </header>

      <div className="editor-content">
        <section className="editor-main">
          {mode === "code" && (
            <div className="code-toolbar">
              {[
                ["html", "HTML"],
                ["css", "CSS"],
                ["javascript", "JavaScript"],
              ].map(([key, label]) => (
                <button
                  key={key}
                  className={activeTab === key ? "selected" : ""}
                  onClick={() => setActiveTab(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {mode === "code" ? (
            <div className="code-editor">
              <CodeMirror
                value={activeCode}
                height="calc(100vh - 145px)"
                theme={oneDark}
                extensions={[extensions[activeTab]]}
                onChange={updateCode}
                basicSetup={{
                  lineNumbers: true,
                  foldGutter: true,
                  autocompletion: true,
                  bracketMatching: true,
                }}
              />
            </div>
          ) : (
            <div className="visual-workspace">
              <div className="preview-toolbar">
                <span>Live Preview</span>

                <div>
                  <button
                    className={device === "desktop" ? "selected" : ""}
                    onClick={() => setDevice("desktop")}
                    aria-label="Desktop preview"
                  >
                    <Monitor size={17} />
                  </button>

                  <button
                    className={device === "mobile" ? "selected" : ""}
                    onClick={() => setDevice("mobile")}
                    aria-label="Mobile preview"
                  >
                    <Smartphone size={17} />
                  </button>
                </div>
              </div>

              <div className="preview-stage">
                <iframe
                  ref={previewRef}
                  title="Website preview"
                  sandbox="allow-scripts"
                  srcDoc={previewDocument}
                  className={`website-preview ${device}`}
                />
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Editor;
