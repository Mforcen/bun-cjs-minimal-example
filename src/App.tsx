import { useState, useCallback } from "react";
import "./index.css";

import logo from "./logo.svg";
import reactLogo from "./react.svg";
import CodeMirror from "@uiw/react-codemirror";
import { yamlSchema } from "codemirror-json-schema/yaml";
import { json } from "@codemirror/lang-json";
import type { jsonParseLinter } from "@codemirror/lang-json";

export function App() {
  const [value, setValue] = useState("console.log('hello world!');");
  const onChange = useCallback((val: any, viewUpdate: any) => {
    console.log("val:", val);
    setValue(val);
  }, []);
  return (
    <div className="max-w-7xl mx-auto p-8 text-center relative z-10">
      <CodeMirror
        value={value}
        height="200px"
        extensions={[yamlSchema()]}
        onChange={onChange}
      />
    </div>
  );
}

export default App;
