"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ClipboardCheck,
  FlaskConical,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import { useT } from "@/lib/i18n/use-t";
import { SafeLyticRepository } from "@/lib/storage/repository";
import type { FeedbackReport } from "@/types/domain";

export default function AdminCurationPage() {
  const { t } = useT();
  const { feedbackReports, unknownStats } = useSafeLyticData();

  const [activeTab, setActiveTab] = useState<"feedback" | "unknown">("feedback");
  const [statusFilter, setStatusFilter] = useState<
    "all" | FeedbackReport["status"]
  >("all");

  const filteredFeedback = feedbackReports.filter((r) =>
    statusFilter === "all" ? true : r.status === statusFilter,
  );

  const handleUpdateStatus = async (
    id: string,
    status: FeedbackReport["status"],
  ) => {
    await SafeLyticRepository.updateFeedbackStatus(id, status);
  };

  return (
    <div className="space-y-6">
      <Card radius="hero">
        <CardHeader className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">
              <ClipboardCheck className="size-3.5" aria-hidden="true" />
              <span>Internal Curation & Telemetry Queue</span>
            </Badge>
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            {t("admin.title")}
          </h1>
          <CardDescription>{t("admin.subtitle")}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("feedback")}
            aria-pressed={activeTab === "feedback"}
            className={`min-h-11 rounded-2xl border px-4 py-2 text-xs font-semibold cursor-pointer ${
              activeTab === "feedback"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground"
            }`}
          >
            {t("admin.feedbackTab")} ({feedbackReports.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("unknown")}
            aria-pressed={activeTab === "unknown"}
            className={`min-h-11 rounded-2xl border px-4 py-2 text-xs font-semibold cursor-pointer ${
              activeTab === "unknown"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground"
            }`}
          >
            {t("admin.unknownTab")} ({unknownStats.length})
          </button>
        </CardContent>
      </Card>

      {activeTab === "feedback" ? (
        <Card radius="default" soft>
          <CardHeader className="space-y-3">
            <CardTitle className="text-lg">{t("admin.feedbackTab")}</CardTitle>
            <div className="flex flex-wrap gap-2">
              {(["all", "pending", "approved", "rejected"] as const).map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    aria-pressed={statusFilter === st}
                    className={`min-h-9 rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer ${
                      statusFilter === st
                        ? "border-primary bg-secondary text-secondary-foreground"
                        : "border-border bg-card text-foreground"
                    }`}
                  >
                    {st.toUpperCase()}
                  </button>
                ),
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {filteredFeedback.length > 0 ? (
              filteredFeedback.map((report) => (
                <div
                  key={report.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline">{report.issueType}</Badge>
                      <Badge
                        variant={
                          report.status === "approved"
                            ? "secondary"
                            : report.status === "rejected"
                              ? "destructive"
                              : "outline"
                        }
                      >
                        {report.status}
                      </Badge>
                    </div>
                    <p className="font-display text-sm font-bold text-foreground">
                      {report.targetLabel}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {report.note}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      onClick={() => handleUpdateStatus(report.id, "approved")}
                    >
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                      <span>{t("admin.approveCta")}</span>
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => handleUpdateStatus(report.id, "rejected")}
                    >
                      <XCircle className="size-4" aria-hidden="true" />
                      <span>{t("admin.rejectCta")}</span>
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">
                {t("admin.emptyQueue")}
              </p>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card radius="default" soft>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <FlaskConical className="size-5 text-primary" aria-hidden="true" />
              <span>{t("admin.unknownTab")}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {unknownStats.length > 0 ? (
              <div className="space-y-2">
                {unknownStats.map((stat) => (
                  <div
                    key={stat.normalizedKey}
                    className="flex items-center justify-between rounded-2xl border border-border bg-card p-3 text-sm"
                  >
                    <div>
                      <p className="font-display font-semibold text-foreground">
                        {stat.rawName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Key: {stat.normalizedKey} • Gần nhất:{" "}
                        {stat.lastSeenAt.slice(0, 10)}
                      </p>
                    </div>
                    <Badge variant="secondary">
                      {stat.count} lượt gặp
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Chưa có thành phần unknown nào được ghi nhận.
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
