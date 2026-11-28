import { describe, expect, it } from "vitest";
import { SafeLyticRepository } from "@/lib/storage/repository";

describe("Skin Reaction Journal persistence lifecycle", () => {
  it("creates, reads, exports, deletes, and hard-clears product reaction logs", async () => {
    await SafeLyticRepository.hardDeleteAllUserData();

    const created = await SafeLyticRepository.saveReactionLog({
      productId: "prod-simple-refreshing-wash",
      productName: "Simple — Kind to Skin Refreshing Facial Wash",
      brand: "Simple",
      status: "soothing",
      dayCount: 14,
      note: "Da dịu, không căng rít sau khi rửa mặt.",
    });

    expect(created.id).toBeTruthy();
    expect(created.status).toBe("soothing");
    expect(created.dayCount).toBe(14);

    const logs = await SafeLyticRepository.getReactionLogs();
    expect(logs).toHaveLength(1);
    expect(logs[0].note).toContain("Da dịu");

    const bundle = await SafeLyticRepository.exportAllUserData();
    expect(bundle.reactionLogs).toHaveLength(1);
    expect(bundle.reactionLogs?.[0].productId).toBe(
      "prod-simple-refreshing-wash",
    );

    await SafeLyticRepository.deleteReactionLog(created.id);
    const afterDelete = await SafeLyticRepository.getReactionLogs();
    expect(afterDelete).toHaveLength(0);

    await SafeLyticRepository.saveReactionLog({
      productName: "Retinol 0.5%",
      status: "tingling",
      dayCount: 7,
      note: "Châm chích nhẹ cánh mũi",
    });
    await SafeLyticRepository.hardDeleteAllUserData();
    expect(await SafeLyticRepository.getReactionLogs()).toHaveLength(0);
  });
});
