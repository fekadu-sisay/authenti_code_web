import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import ReactMarkdown from "react-markdown";
import { Button } from "@/components/ui/button";

const API = "http://localhost:5000/api/v1";

type Review = {
  _id: string;
  repoUrl: string;
  trustScore: number;
  signals: {
    commitConsistency: number;
    codeEvolution: number;
    documentation: number;
    styleConsistency: number;
    aiPattern: number;
    report?: string;
  };
};

const Analysis = () => {
  const { id } = useParams();
  const jobId = Array.isArray(id) ? id[0] : id;

  const [reviews, setReviews] = useState<Review[]>([]);
  const [repoUrl, setRepoUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReviews = async () => {
    if (!jobId) return;
    setLoading(true);

    try {
      const res = await fetch(`${API}/reviews/job/${jobId}`);
      const data = await res.json();
      setReviews(data.data || []);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchReviews();
  }, [jobId]);

  const isRepoUsed = () => {
    return reviews.some(
      (review) => review.repoUrl.toLowerCase() === repoUrl.toLowerCase(),
    );
  };

  return (
    <div className="max-w-6xl mx-auto p-6 flex flex-col gap-8">
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">Analyze Repository</h1>

        <Card>
          <CardContent className="p-6 space-y-4">
            <div className="text-sm text-muted-foreground">
              Enter GitHub repo URL to analyze for this job
            </div>

            <Input
              placeholder="https://github.com/user/repo"
              value={repoUrl}
              onChange={(e) => {
                setRepoUrl(e.target.value);
                setError("");
              }}
            />

            {repoUrl && isRepoUsed() && (
              <div className="text-red-500 text-sm mt-1">
                This repo has already been analyzed for this job!
              </div>
            )}

            <div className="flex justify-end mt-2">
              <Button disabled={!repoUrl || isRepoUsed()} asChild>
                <NavLink
                  to={`/analyse/${jobId}/review?repo=${encodeURIComponent(repoUrl)}&jobId=${jobId}`}
                >
                  Analyze
                </NavLink>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-2">Existing Reviews</h2>

        {loading && (
          <div className="text-muted-foreground">Loading reviews...</div>
        )}

        {!loading && reviews.length === 0 && (
          <div className="text-muted-foreground">No reviews yet</div>
        )}

        {!loading && reviews.length > 0 && (
          <div className="flex gap-4 overflow-x-auto py-2">
            {reviews.map((review) => (
              <Card key={review._id} className="min-w-[300px] flex-shrink-0">
                <CardContent className="p-4 flex flex-col">
                  <div className="text-sm break-all text-muted-foreground mb-1">
                    {review.repoUrl}
                  </div>

                  <div className="text-lg font-semibold mb-1">
                    Trust Score: {review.trustScore} / 100
                  </div>

                  <div className="grid grid-cols-2 gap-1 text-sm mb-2">
                    <div>Commits: {review.signals.commitConsistency}</div>
                    <div>Evolution: {review.signals.codeEvolution}</div>
                    <div>Docs: {review.signals.documentation}</div>
                    <div>Style: {review.signals.styleConsistency}</div>
                    <div>AI Pattern: {review.signals.aiPattern}</div>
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
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Analysis;
