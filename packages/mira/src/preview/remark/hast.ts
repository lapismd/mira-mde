import type { Root } from "mdast";
import type { Plugin } from "unified";
import { visit } from "unist-util-visit";

export interface DirectivesToHastOptions {
  /**
   * Whether a renderer is registered for `directive:<name>`. Text directives
   * without one are restored to their original source text, so prose such as
   * `09:30` or `Note:x` is not consumed as a directive.
   */
  hasComponent?: (name: string) => boolean;
}

export const remarkDirectivesToHast: Plugin<
  [DirectivesToHastOptions?],
  Root
> = (options = {}) => {
  return (tree, file) => {
    const source = String(file?.value ?? "");
    visit(tree, (node: any, index, parent: any) => {
      if (
        node.type !== "containerDirective" &&
        node.type !== "leafDirective" &&
        node.type !== "textDirective"
      ) {
        return;
      }

      const start = node.position?.start?.offset;
      const end = node.position?.end?.offset;
      if (
        node.type === "textDirective" &&
        !options.hasComponent?.(node.name) &&
        parent &&
        typeof index === "number" &&
        typeof start === "number" &&
        typeof end === "number"
      ) {
        parent.children[index] = {
          type: "text",
          value: source.slice(start, end),
          position: node.position,
        };
        return;
      }

      node.data = {
        ...(node.data ?? {}),
        hName: "directive",
        hProperties: {
          ...(node.attributes ?? {}),
          "data-directive": node.name,
        },
      };
    });
  };
};

export const remarkFrontmatterToHast: Plugin<[], Root> = () => {
  return (tree) => {
    visit(tree, (node: any) => {
      if (node.type !== "yaml" && node.type !== "toml") {
        return;
      }

      const frontmatterType = node.type;
      node.type = "frontmatter";
      node.data = {
        ...(node.data ?? {}),
        hName: "frontmatter",
        hProperties: {
          ...(node.data?.hProperties ?? {}),
          frontmatter: node.value ?? "",
          value: node.value ?? "",
          "data-frontmatter": frontmatterType,
        },
        hChildren: [],
      };
    });
  };
};

export const remarkPositionsToData: Plugin<[], Root> = () => {
  return (tree) => {
    visit(tree, (node: any) => {
      if (!node.position) {
        return;
      }
      node.data = {
        ...(node.data ?? {}),
        hProperties: {
          ...(node.data?.hProperties ?? {}),
          "data-line": node.position.start.line,
          "data-offset": node.position.start.offset,
          "data-offset-end": node.position.end.offset,
        },
      };
    });
  };
};
