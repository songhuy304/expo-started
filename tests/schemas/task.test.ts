import { createTaskSchema } from "@/schemas/task";

describe("createTaskSchema", () => {
  test("accepts a non-empty title", () => {
    expect(createTaskSchema.parse({ title: "Write tests" })).toEqual({ title: "Write tests" });
  });

  test("rejects an empty title", () => {
    expect(createTaskSchema.safeParse({ title: "" }).success).toBe(false);
  });
});
