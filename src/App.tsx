import React, { useEffect, useMemo, useState } from "react";
import { ShieldCheck, Users, GraduationCap, Play, Pause, RotateCcw, Link as LinkIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { QRCodeSVG } from "qrcode.react";

const SURVEY_URL = "https://mcmaster.bluera.com/mcmaster/";

function formatTime(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function SCESComicTimerPage() {
  const [timerName, setTimerName] = useState("Course Experience Survey Timer");
  const [durationMinutes, setDurationMinutes] = useState(10);
  const [remainingSeconds, setRemainingSeconds] = useState(10 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  const isFinished = remainingSeconds === 0;

  const timerStatus = useMemo(() => {
    if (isFinished) return "Time is up";
    if (isRunning) return "Timer running";
    return "Timer paused";
  }, [isFinished, isRunning]);

  function applyDuration() {
    const safeMinutes = Math.max(1, durationMinutes);
    setRemainingSeconds(safeMinutes * 60);
    setIsRunning(false);
  }

  function startTimer() {
    const safeMinutes = Math.max(1, durationMinutes);
    if (remainingSeconds === 0) {
      setRemainingSeconds(safeMinutes * 60);
    }
    setIsRunning(true);
  }

  function pauseTimer() {
    setIsRunning(false);
  }

  function resumeTimer() {
    if (remainingSeconds > 0) {
      setIsRunning(true);
    }
  }

  function resetTimer() {
    const safeMinutes = Math.max(1, durationMinutes);
    setRemainingSeconds(safeMinutes * 60);
    setIsRunning(false);
  }

  return (
    <div className="min-h-screen bg-[#f4f1f3] p-6 md:p-10">
      <div className="mx-auto max-w-7xl space-y-8">
        
        <div className="rounded-[28px] border-4 border-black bg-white p-6 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
            
              <div>
                <h1 className="text-3xl font-black leading-tight text-[#7a003c] md:text-4xl">
                  Student Course Experience Surveys 
                </h1>
                <p className="mt-2 text-lg font-medium text-neutral-700">
                  Thank you for sharing your feedback on your learning experience.
                  <a
                href={SURVEY_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-3 block text-xl font-black text-[#0056b3] underline"
              >
                {SURVEY_URL}
              </a>
                </p>
              </div>
            </div>

          <div className="flex items-center gap-6">
            <div className="text-right">
              
            </div>

            <div className="rounded-2xl border-4 border-black bg-white p-4">
              <QRCodeSVG value={SURVEY_URL} size={300} includeMargin />
            </div>
          </div>
            
          </div>
        </div>

        <Card className="rounded-[28px] border-4 border-black bg-white shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
          <CardContent className="p-6 md:p-8">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-black uppercase tracking-wide text-neutral-700">
                    Timer Name
                  </label>
                  <input
                    value={timerName}
                    onChange={(e) => setTimerName(e.target.value)}
                    className="w-full rounded-2xl border-4 border-black bg-white px-4 py-3 text-xl font-bold outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-black uppercase tracking-wide text-neutral-700">
                    Duration (minutes)
                  </label>
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      type="number"
                      min={1}
                      value={durationMinutes}
                      onChange={(e) => setDurationMinutes(Number(e.target.value))}
                      className="w-32 rounded-2xl border-4 border-black bg-white px-4 py-3 text-xl font-bold outline-none"
                    />
                    <Button
                      onClick={applyDuration}
                      className="rounded-2xl border-4 border-black bg-[#dcecff] px-5 py-6 text-base font-black text-black hover:bg-[#c5defa]"
                    >
                      Set Duration
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={startTimer}
                    className="rounded-2xl border-4 border-black bg-[#d8f5e4] px-5 py-6 text-base font-black text-black hover:bg-[#c7edd7]"
                  >
                    <Play className="mr-2 h-5 w-5" />
                    Start
                  </Button>

                  <Button
                    onClick={pauseTimer}
                    className="rounded-2xl border-4 border-black bg-[#ffe5b8] px-5 py-6 text-base font-black text-black hover:bg-[#f8d99d]"
                  >
                    <Pause className="mr-2 h-5 w-5" />
                    Pause
                  </Button>

                  <Button
                    onClick={resumeTimer}
                    className="rounded-2xl border-4 border-black bg-[#eadcff] px-5 py-6 text-base font-black text-black hover:bg-[#dcc7fb]"
                  >
                    <Play className="mr-2 h-5 w-5" />
                    Resume
                  </Button>

                  <Button
                    onClick={resetTimer}
                    className="rounded-2xl border-4 border-black bg-[#ffd8d8] px-5 py-6 text-base font-black text-black hover:bg-[#f5c1c1]"
                  >
                    <RotateCcw className="mr-2 h-5 w-5" />
                    Reset
                  </Button>
                </div>
              </div>

              <div className="rounded-[28px] border-4 border-black bg-[#fff8ef] p-6 text-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="text-lg font-black uppercase tracking-wide text-neutral-700">
                  {timerName || "Class Timer"}
                </div>
                <div className="mt-4 text-7xl font-black tracking-tight md:text-8xl">
                  {formatTime(remainingSeconds)}
                </div>
                <div className="mt-4 text-lg font-bold text-neutral-600">{timerStatus}</div>
                {isFinished && (
                  <div className="mt-4 rounded-2xl border-4 border-black bg-[#ffd8d8] px-4 py-3 text-xl font-black">
                    Thank you for your time!
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="rounded-[28px] border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <CardContent className="p-6">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border-4 border-black bg-[#d8f5e4] px-4 py-2 text-xl font-black">
                <ShieldCheck className="h-6 w-6" />
                Confidential
              </div>
              <p className="text-lg font-medium leading-relaxed text-neutral-700">
                Individual responses are never released to instructors or administrators. Only overall results are shared.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-[28px] border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <CardContent className="p-6">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border-4 border-black bg-[#dcecff] px-4 py-2 text-xl font-black">
                <Users className="h-6 w-6" />
                Aggregate Feedback
              </div>
              <p className="text-lg font-medium leading-relaxed text-neutral-700">
                Results are shown only in aggregate form and only when there are at least 5 responses.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-[28px] border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <CardContent className="p-6">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border-4 border-black bg-[#fff0cc] px-4 py-2 text-xl font-black">
                <GraduationCap className="h-6 w-6" />
                Helpful Feedback
              </div>
              <p className="text-lg font-medium leading-relaxed text-neutral-700">
                Fair, honest, and constructive feedback helps improve the course for future students.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
