import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "疲劳自测";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "fatigue",
    description: "疲劳自测：按参数返回家庭健康自检结果。",
    parameters: {"signs":{"type":"array","items":{"type":"string"},"description":"症状数组（没精神/注意力差/情绪烦躁/肌肉酸痛/睡眠解不了乏/头晕/心跳快/食欲差），默认没精神"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const signs = a.signs || ["没精神"];
  const map = { "没精神": 2, "注意力差": 1, "情绪烦躁": 1, "肌肉酸痛": 1, "睡眠解不了乏": 2, "头晕": 2, "心跳快": 2, "食欲差": 1 };
  let score = 0;
  for (const s of signs) score += map[s] || 0;
  const verdict = score >= 6 ? "明显疲劳，建议休息/就医" : score >= 3 ? "轻度疲劳，注意作息" : "状态尚可";
  return { output: { signs, score, verdict, note: "疲劳自测：多个症状叠加需重视；持续疲劳伴体重下降/发热/夜汗务必就医。" } };
})(args),
  }));
}

export { apply, inject, name };
