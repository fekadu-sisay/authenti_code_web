import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { NavLink } from "react-router";

type Job = {
  _id: string;
  title: string;
  description?: string;
  stack: string[];
  createdAt: string;
};

const API = "http://localhost:5000/api/v1";

const JobPage = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [stackInput, setStackInput] = useState("");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchJobs = async () => {
    try {
      const res = await fetch(`${API}/jobs`);
      const data = await res.json();
      setJobs(data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const createJob = async () => {
    if (!title || !stackInput) return;

    setLoading(true);
    try {
      const res = await fetch(`${API}/jobs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          stack: stackInput.split(",").map((s) => s.trim()),
        }),
      });

      const data = await res.json();

      if (data.success) {
        setTitle("");
        setDescription("");
        setStackInput("");
        fetchJobs();
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-8">
      <Card>
        <CardContent className="p-6 space-y-4">
          <h1 className="text-2xl font-semibold">Create Job</h1>

          <Input
            placeholder="Job title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <Input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <Input
            placeholder="Stack (comma separated)"
            value={stackInput}
            onChange={(e) => setStackInput(e.target.value)}
          />

          <Button onClick={createJob} disabled={loading}>
            {loading ? "Creating..." : "Create Job"}
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Existing Jobs</h2>

        {jobs.length === 0 && (
          <p className="text-muted-foreground">No jobs yet</p>
        )}

        {jobs.map((job) => (
          <NavLink to={`/job/${job._id}`} key={job._id}>
            <Card key={job._id}>
              <CardContent className="p-4 space-y-2">
                <div className="font-medium">{job.title}</div>

                {job.description && (
                  <div className="text-sm text-muted-foreground">
                    {job.description}
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pt-2">
                  {job.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 rounded-full bg-black text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default JobPage;
