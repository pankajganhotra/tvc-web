import assert from "node:assert/strict";
import { test } from "node:test";
import { groupOf, needsOwner, plain, summarize, type Issue, progressOf, STAGES } from "./tracker";

const mk = (o: Partial<Issue>): Issue => ({ identifier: "TVC-1", title: "x", status: "done", assignee: null, blocked_on: null, blocked_action: null, last_comment: null, parent_identifier: null, issue_updated_at: "2026-12-16T00:00:00Z", ...o });

test("groups by title keywords", () => {
  assert.equal(groupOf({ title: "Template 2: food ordering" }).key, "templates");
  assert.equal(groupOf({ title: "Reelfarm: fix every thumbnail" }).key, "reelfarm");
  assert.equal(groupOf({ title: "Site Rescue #1: perfecthomes.co.in" }).key, "freelance");
  assert.equal(groupOf({ title: "Client CMS: v1 for Divine Leaf, then paid plans" }).key, "sitekeeper");
  assert.equal(groupOf({ title: "Hisaab v2: build the Flutter app" }).key, "apps");
  assert.equal(groupOf({ title: "Party games product: phone-as-buzzer quiz" }).key, "games");
  assert.equal(groupOf({ title: "Something odd" }).key, "other");
});
test("plain strips ticket numbers", () => assert.equal(plain("TVC-39 spike: notch-pill (due 2026-12-17)"), "spike: notch-pill"));
test("summarize counts and needsOwner", () => {
  const list = [mk({ title: "Template 1", status: "done" }), mk({ identifier: "TVC-2", title: "Template 2", status: "blocked", blocked_on: "OWNER" }), mk({ identifier: "TVC-3", title: "Template 3", status: "blocked", blocked_on: "Builder" })];
  const s = summarize(list);
  assert.equal(s[0].done, 1); assert.equal(s[0].total, 3); assert.equal(s[0].blocked.length, 2);
  assert.deepEqual(needsOwner(list).map((i) => i.identifier), ["TVC-2"]);
});

test("progressOf maps status to a stage and counts sub-tasks", () => {
  const base = { title: "x", assignee: null, blocked_on: null, blocked_action: null, last_comment: null, issue_updated_at: "2026-12-20T00:00:00Z" };
  const parent = { ...base, identifier: "TVC-1", status: "blocked", parent_identifier: null };
  const all = [
    parent,
    { ...base, identifier: "TVC-2", status: "done", parent_identifier: "TVC-1" },
    { ...base, identifier: "TVC-3", status: "in_progress", parent_identifier: "TVC-1" },
    { ...base, identifier: "TVC-4", status: "cancelled", parent_identifier: "TVC-1" },
  ];
  assert.deepEqual(progressOf(parent, all), { stage: 1, stuck: true, subDone: 1, subTotal: 2 });
  assert.equal(progressOf({ ...parent, status: "in_review" }, []).stage, 2);
  assert.equal(progressOf({ ...parent, status: "todo" }, []).stage, 0);
  assert.equal(STAGES[progressOf({ ...parent, status: "done" }, []).stage], "Done");
});
