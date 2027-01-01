/*
 * Adds "Not installed yet? How to install git" above the first command on a page that needs a
 * program. It works on every page of the documentation, so no page has to remember to do it.
 *
 * The links lead to docs/start/install-tools.mdx. A program added here needs a section there.
 */

const PAGE = "/docs/start/install-tools";

/** The word a command starts with → the section of the page, and the name to show. */
const PROGRAMS = {
  "./minichris.sh": ["docker", "Docker"],
  apptainer: ["apptainer", "Apptainer"],
  brew: ["homebrew", "Homebrew"],
  chell: ["chell", "chell"],
  ci_setup: ["gh", "gh"],
  curl: ["curl", "curl"],
  docker: ["docker", "Docker"],
  "docker-compose": ["docker", "Docker"],
  gh: ["gh", "gh"],
  git: ["git", "git"],
  helm: ["helm", "Helm"],
  helmfile: ["helmfile", "Helmfile"],
  jq: ["jq", "jq"],
  kubectl: ["kubectl", "kubectl"],
  node: ["node", "Node.js"],
  npm: ["node", "npm"],
  npx: ["node", "npx"],
  oc: ["oc", "oc"],
  pip: ["python", "Python"],
  pip3: ["python", "Python"],
  podman: ["podman", "Podman"],
  python: ["python", "Python"],
  python3: ["python", "Python"],
  ssh: ["ssh", "ssh"],
  uv: ["uv", "uv"],
  uvx: ["uv", "uv"],
};

const SHELLS = new Set(["shell", "bash", "sh", "console"]);

/** The programs that a block of shell commands starts, in order. */
export function programsOf(code) {
  const found = [];
  const lines = code.replace(/\\\n/g, " ").split("\n");
  for (const line of lines) {
    const command = line.replace(/(^|\s)#.*$/, "").replace(/'[^']*'/g, "''");
    for (const part of command.split(/\|\|?|&&|;|\$\(/)) {
      const words = part.trim().replace(/^\$ /, "").split(/\s+/);
      // miniChRIS takes the name of the engine in a variable.
      if (words[0] === "CONTAINER_ENGINE=podman") found.push("podman");
      while (/^(sudo|env|time|[A-Za-z_]\w*=\S*)$/.test(words[0] ?? ""))
        words.shift();
      if (Object.hasOwn(PROGRAMS, words[0] ?? "")) found.push(words[0]);
    }
  }
  return found;
}

const text = (value) => ({ type: "text", value });
const textOf = (node) =>
  node.value ?? (node.children ?? []).map(textOf).join("");

function helpFor(programs) {
  const children = [
    text(programs.length > 0 ? "Not installed yet? How to install " : ""),
  ];
  programs.forEach(([section, name], index) => {
    if (index > 0)
      children.push(text(index === programs.length - 1 ? " and " : ", "));
    children.push({
      type: "link",
      url: `${PAGE}#${section}`,
      children: [text(name)],
    });
  });
  children.push(text("."));
  return {
    type: "paragraph",
    data: { hProperties: { className: ["install-help"] } },
    children,
  };
}

export default function installHelp() {
  return (tree, file) => {
    if (/[\\/]start[\\/]install-tools\.mdx$/.test(file.path ?? "")) return;

    // A program that the page itself installs, in a section such as "Install uv" or with npm.
    const seen = new Set();
    for (const node of tree.children) {
      const own =
        node.type === "heading" && textOf(node).match(/^Install (\S+)/);
      if (own) seen.add(own[1].toLowerCase());
    }
    if (/npm install (-g|--global) @fnndsc\/chell/.test(String(file)))
      seen.add("chell");

    const visit = (parent) => {
      for (let index = 0; index < (parent.children?.length ?? 0); index++) {
        const node = parent.children[index];
        if (node.type !== "code") {
          visit(node);
          continue;
        }
        if (!SHELLS.has(node.lang ?? "")) continue;
        const missing = [];
        for (const program of programsOf(node.value)) {
          const entry = PROGRAMS[program];
          if (seen.has(entry[0])) continue;
          seen.add(entry[0]);
          missing.push(entry);
        }
        if (missing.length > 0) {
          parent.children.splice(index, 0, helpFor(missing));
          index++;
        }
      }
    };
    visit(tree);
  };
}
