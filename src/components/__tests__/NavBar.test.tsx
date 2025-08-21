import { describe, it, expect } from "vitest";

const getBadgeContent = (allNotifications: any[] | undefined): number | undefined => {
  return allNotifications ? allNotifications.length : undefined;
};

describe("NotificationBadge Logic", () => {
  it("should return 0 when notifications array is empty", () => {
    const result = getBadgeContent([]);
    expect(result).toBe(0);
  });

  it("should return undefined when notifications is undefined", () => {
    const result = getBadgeContent(undefined);
    expect(result).toBeUndefined();
  });

  it("should return undefined when notifications is null", () => {
    const result = getBadgeContent(null as any);
    expect(result).toBeUndefined();
  });

  it("should return count when notifications exist", () => {
    const mockNotifications = [
      { id: "1", type: "payment" },
      { id: "2", type: "like" },
      { id: "3", type: "comment" },
    ];
    const result = getBadgeContent(mockNotifications);
    expect(result).toBe(3);
  });

  it("should return 1 when single notification exists", () => {
    const mockNotifications = [{ id: "1", type: "payment" }];
    const result = getBadgeContent(mockNotifications);
    expect(result).toBe(1);
  });
});
