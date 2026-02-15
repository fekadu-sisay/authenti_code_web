import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { Card, CardContent } from "@/components/ui/card";
import ReactMarkdown from "react-markdown";

const API = "http://localhost:5000/api/v1";

type Review = {
  _id?: string;
  repoUrl: string;
  trustScore: number;
  signals?: {
    commitConsistency?: number;
    codeEvolution?: number;
    documentation?: number;
    styleConsistency?: number;
    aiPattern?: number;
    report?: string;
  };
};

const ReviewPage = () => {
  const [searchParams] = useSearchParams();
  const repoUrl = searchParams.get("repo") || "";
  const jobId = searchParams.get("jobId") || "";

  const [review, setReview] = useState<Review | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const startAnalysis = async () => {
    if (!repoUrl || !jobId) {
      setError("Missing repo URL or job ID");
      return;
    }

    setLoading(true);
    setError("");
    setReview(null);

    try {
      const res = await fetch(`${API}/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: repoUrl,
          jobId,
          techStacks: ["React", "Node"],
        }),
      });

      const data = await res.json();

      console.log("Analysis response:", data);

      if (!data || data.error || data.success === false) {
        setError(data?.error || data?.message || "Failed to analyze repo.");
      } else {
        setReview(data);
      }
    } catch (err) {
      console.error(err);
      setError("Analysis request failed.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    startAnalysis();
  }, [repoUrl, jobId]);

  return (
    <div className="max-w-6xl mx-auto p-6 flex flex-col gap-8">
      <h1 className="text-2xl font-semibold mb-4">Repository Analysis</h1>

      {loading && (
        <div className="text-center text-gray-500">
          Analyzing repo, please wait...
        </div>
      )}

      {error && <div className="text-center text-red-500">{error}</div>}

      {!loading && !review && !error && (
        <div className="text-center text-gray-400">No analysis yet</div>
      )}

      {review && review.signals && (
        <div className="flex gap-4 overflow-x-auto py-2">
          <Card key={review._id} className="min-w-[300px] flex-shrink-0">
            <CardContent className="p-4 flex flex-col">
              <div className="text-sm break-all text-muted-foreground mb-1">
                {review.repoUrl}
              </div>

              <div className="text-lg font-semibold mb-1">
                Trust Score: {review.trustScore} / 100
              </div>

              <div className="grid grid-cols-2 gap-1 text-sm mb-2">
                <div>Commits: {review.signals.commitConsistency ?? "N/A"}</div>
                <div>Evolution: {review.signals.codeEvolution ?? "N/A"}</div>
                <div>Docs: {review.signals.documentation ?? "N/A"}</div>
                <div>Style: {review.signals.styleConsistency ?? "N/A"}</div>
                <div>AI Pattern: {review.signals.aiPattern ?? "N/A"}</div>
              </div>

              {review.signals.report && (
                <div className="flex-1 overflow-y-auto border-t border-muted/20 pt-2 mt-2">
                  <div className="text-sm font-medium text-muted-foreground mb-1">
                    Report:
                  </div>
                  <ReactMarkdown>{review.signals.report}</ReactMarkdown>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ReviewPage;
