import { beforeEach, describe, expect, it } from "vitest";
import { SafeLyticRepository } from "@/lib/storage/repository";

describe("Community Submission Flywheel & Bulk Catalog Repository", () => {
  beforeEach(async () => {
    await SafeLyticRepository.hardDeleteAllUserData();
  });

  it("records a pending user/OBF submission and promotes it into live communityProducts upon approval", async () => {
    const sub = await SafeLyticRepository.submitProductContribution({
      barcode: "8936142899999",
      productName: "Sen Đá Dưỡng Ẩm",
      brand: "Cocoon Vietnam",
      category: "moisturizer",
      applicationType: "leave_on",
      rawInciText:
        "Aqua, Glycerin, Pentylene Glycol, Panthenol, Centella Asiatica Extract, Allantoin, 1,2-Hexanediol",
      sourceType: "ocr_user",
      attribution: "OCR Camera bao bì (Người dùng xác nhận)",
    });

    expect(sub.status).toBe("pending");
    const pendingList = await SafeLyticRepository.getProductSubmissions();
    expect(pendingList).toHaveLength(1);

    const reviewed = await SafeLyticRepository.reviewProductSubmission(
      sub.id,
      "approved",
      "Verified against official label",
    );
    expect(reviewed?.submission.status).toBe("approved");
    expect(reviewed?.product).toBeDefined();
    expect(reviewed?.product?.barcode).toBe("8936142899999");
    expect(reviewed?.product?.originTag).toBe("community");
    expect(reviewed?.product?.ingredients.length).toBe(7);

    const communityCatalog = await SafeLyticRepository.getCommunityProducts();
    expect(communityCatalog).toHaveLength(1);
    expect(communityCatalog[0].name).toBe("Sen Đá Dưỡng Ẩm");

    const bundle = await SafeLyticRepository.exportAllUserData();
    expect(bundle.productSubmissions).toHaveLength(1);
    expect(bundle.communityProducts).toHaveLength(1);
  });
});
