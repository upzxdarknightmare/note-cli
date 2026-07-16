import { jest } from "@jest/globals";

const sampleDb = () => ({
  notes: [
    { id: 1, content: "read a book", tags: ["study"] },
    { id: 2, content: "buy steam game", tags: ["relax"] },
  ],
});

const saveDb = jest.fn(async () => {});
jest.unstable_mockModule("../repository.js", () => ({
  getDb: jest.fn(async () => sampleDb()),
  saveDb,
  insertDB: jest.fn(async () => {}),
}));

const note = await import("../src/notes.js");

test("findByID เจอ note ที่ id ตรง", async () => {
  const found = await note.findByID(1);
  expect(found.content).toBe("read a book");
});

test("findByID รับ id เป็น string ก็เจอ (Number coercion)", async () => {
  const found = await note.findByID("2");
  expect(found.content).toBe("buy steam game");
});

test("findByID ไม่เจอ คืน undefined", async () => {
  expect(await note.findByID(999)).toBeUndefined();
});

test("findByNote ค้นจากเนื้อหา (case-insensitive)", async () => {
  const result = await note.findByNote("MILK");
  expect(result).toHaveLength(1);
  expect(result[0].id).toBe(2);
});

test("deleteByID ลบสำเร็จ คืน id + เรียก saveDb", async () => {
  const removed = await note.deleteByID(1);
  expect(removed).toBe(1);
  expect(saveDb).toHaveBeenCalled();
});

test("deleteByID ไม่เจอ คืน null", async () => {
  expect(await note.deleteByID(999)).toBeNull();
});
