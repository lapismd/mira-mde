import { describe, expect, it } from "vitest";
import remarkDirective from "remark-directive";
import remarkGfm from "remark-gfm";
import { createParser } from "../renderer/utils";
import { remarkDirectivesToHast } from "./hast";

const text = (node: any): string =>
  node.type === "text" ? node.value : (node.children ?? []).map(text).join("");

const parse = (registered: string[] = []) =>
  createParser([
    remarkGfm,
    remarkDirective,
    [
      remarkDirectivesToHast,
      { hasComponent: (n: string) => registered.includes(n) },
    ],
  ]);

describe("text directives without a renderer", () => {
  it("keeps colons in times, labels and table cells", () => {
    const ast = parse()(
      "Meet at 09:30. Note:x and 12:45pm\n\n| Time |\n| --- |\n| 09:30 |\n",
    );
    expect(text(ast)).toContain("Meet at 09:30. Note:x and 12:45pm");
    expect(text(ast)).toContain("09:30");
    expect(JSON.stringify(ast)).not.toContain('"directive"');
  });

  it("still renders directives that have a registered component", () => {
    const ast = parse(["note"])("Hello :note[label]{a=b} there");
    expect(JSON.stringify(ast)).toContain('"data-directive":"note"');
  });
});
