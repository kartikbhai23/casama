import { describe, expect, it } from "vitest";
import { lineDiff } from "../src/diff.ts";
import { parseFrontMatter, parseSkillMd, renderSkillMd } from "../src/skill-format.ts";

describe("SKILL.md", () => {
  it("reads front matter, block scalars and the body", () => {
    const s = parseSkillMd(
      '---\nname: pdf-forms\ndescription: >\n  Fill PDF forms\n  from data.\nlicense: MIT\nmetadata:\n  version: "1"\n---\n# Steps\n\nRun fill.py\n',
    );
    expect(s).toMatchObject({
      name: "pdf-forms",
      description: "Fill PDF forms from data.",
      body: "# Steps\n\nRun fill.py",
    });
    expect(s.meta.license).toBe("MIT");
    expect(
      parseSkillMd(renderSkillMd({ name: "a-b", description: "Says: hi", body: "x" })).description,
    ).toBe("Says: hi");
  });

  it("explains what is wrong", () => {
    expect(() => parseSkillMd("no front matter")).toThrow(/front matter/);
    expect(() => parseSkillMd("---\nname: Bad Name\ndescription: x\n---\n")).toThrow(/lowercase/);
    expect(() => parseSkillMd("---\nname: ok\n---\n")).toThrow(/description/);
  });
});

describe("lineDiff", () => {
  it("shows changed lines with context", () => {
    expect(lineDiff("a\nb\nc\nd\ne\nf\ng", "a\nb\nC\nd\ne\nf\ng", { context: 1 })).toEqual([
      "  b",
      "- c",
      "+ C",
      "  d",
    ]);
    expect(lineDiff("x", "x")).toEqual([]);
  });
});

describe("parseFrontMatter", () => {
  it("parses key: value and quoted values", () => {
    const res = parseFrontMatter("name: demo\nsingle: 'it''s'\ndouble: \"a\\nb\"");
    expect(res.name).toBe("demo");
    expect(res.single).toBe("it's");
    expect(res.double).toBe("a\nb");
  });

  it("parses folded (>) and literal (|) block scalars", () => {
    const res = parseFrontMatter(
      "folded: >\n  hello\n  world\nliteral: |\n  line1\n  line2",
    );
    expect(res.folded).toBe("hello world");
    expect(res.literal).toBe("line1\nline2");
  });

  it("keeps indented lines under a key with no value as raw text", () => {
    const res = parseFrontMatter("metadata:\n  version: 1\n  author: me");
    expect(res.metadata).toContain("version: 1");
    expect(res.metadata).toContain("author: me");
  });

  it("handles Windows line endings (\\r\\n)", () => {
    const res = parseFrontMatter("a: 1\r\nb: 2\r\n");
    expect(res.a).toBe("1");
    expect(res.b).toBe("2");
  });

  it("skips lines that are not key: value", () => {
    const res = parseFrontMatter("# comment\njust text\nvalid: yes");
    expect(res).toEqual({ valid: "yes" });
  });
});
