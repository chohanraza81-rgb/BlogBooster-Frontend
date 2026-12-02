import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Map, Check, ChevronDown, Sparkles, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useOutletContext } from 'react-router-dom';
import { endpoints } from '@/lib/api';
import { cn } from '@/lib/utils';
import Button from '@/components/Button';
import { Card } from '@/components/Card';
import ProgressRing from '@/components/ProgressRing';
import { Spinner } from '@/components/Spinner';

export default function Roadmap() {
  const { profile } = useOutletContext();
  const qc = useQueryClient();
  const [openMonths, setOpenMonths] = useState({ 1: true });

  // Fetch first project
  const { data: projects } = useQuery({
    queryKey: ['projects'],
    queryFn: async () => (await endpoints.getProjects()).data.projects,
  });
  const project = projects?.[0];

  const { data: roadmap, isLoading } = useQuery({
    queryKey: ['roadmap', project?.id],
    queryFn: async () => (await endpoints.getRoadmap(project.id)).data.roadmap,
    enabled: !!project?.id,
  });

  const generate = useMutation({
    mutationFn: async () => (await endpoints.generateRoadmap({
      projectId: project.id,
      niche: project.niche,
      country: project.country,
    })).data,
    onSuccess: () => {
      toast.success('Roadmap generated!');
      qc.invalidateQueries({ queryKey: ['roadmap', project.id] });
    },
    onError: (e) => toast.error(e.message),
  });

  const toggle = useMutation({
    mutationFn: async ({ taskId, isCompleted }) => (await endpoints.toggleTask(taskId, isCompleted)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['roadmap', project?.id] }),
    onError: (e) => toast.error(e.message),
  });

  const grouped = (roadmap || []).reduce((acc, task) => {
    (acc[task.month] = acc[task.month] || []).push(task);
    return acc;
  }, {});

  const totalTasks = roadmap?.length || 0;
  const doneTasks = (roadmap || []).filter((t) => t.is_completed).length;

  if (!project) {
    return (
      <Card className="p-10 text-center">
        <Map className="w-10 h-10 text-gray-400 mx-auto mb-3" />
        <h3 className="text-h3 font-semibold text-navy-900">No project yet</h3>
        <p className="text-sm text-gray-500 mt-1">Complete onboarding to start your roadmap.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Summary */}
      <Card className="p-6 flex flex-col sm:flex-row items-center gap-6">
        <ProgressRing value={doneTasks} total={totalTasks || 30} size={110} label="complete" />
        <div className="flex-1 text-center sm:text-left">
          <h2 className="text-h2 font-bold text-navy-900">{project.project_name}</h2>
          <p className="text-sm text-gray-500 mt-1">
            Your 6-month earning roadmap for a <strong>{project.niche}</strong> blog in <strong>{project.country}</strong>.
          </p>
        </div>
        {totalTasks === 0 && (
          <Button variant="primary" loading={generate.isPending} onClick={() => generate.mutate()}>
            <Sparkles className="w-4 h-4" /> Generate roadmap
          </Button>
        )}
      </Card>

      {isLoading && <Card className="py-20 flex justify-center"><Spinner size="lg" /></Card>}

      {!isLoading && totalTasks === 0 && (
        <Card className="py-16 text-center text-sm text-gray-500">
          Click "Generate roadmap" to create your month-by-month plan.
        </Card>
      )}

      {/* Months */}
      {!isLoading && Object.keys(grouped).length > 0 && (
        <div className="space-y-3">
          {[1, 2, 3, 4, 5, 6].map((m) => {
            const tasks = grouped[m] || [];
            if (tasks.length === 0) return null;
            const done = tasks.filter((t) => t.is_completed).length;
            const isOpen = openMonths[m];
            return (
              <Card key={m} className="overflow-hidden">
                <button
                  onClick={() => setOpenMonths((s) => ({ ...s, [m]: !s[m] }))}
                  className="w-full flex items-center justify-between p-5 hover:bg-gray-50 text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-semibold text-sm tnum">
                      M{m}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-navy-900">Month {m}</p>
                      <p className="text-xs text-gray-500">{done}/{tasks.length} tasks complete</p>
                    </div>
                  </div>
                  <ChevronDown className={cn('w-4 h-4 text-gray-400 transition-transform', isOpen && 'rotate-180')} />
                </button>

                {isOpen && (
                  <div className="border-t border-gray-100 p-4 space-y-1.5">
                    {tasks.map((task) => (
                      <button
                        key={task.id}
                        onClick={() => toggle.mutate({ taskId: task.id, isCompleted: !task.is_completed })}
                        className="w-full flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 text-left"
                      >
                        <div className={cn(
                          'w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors',
                          task.is_completed ? 'bg-emerald-500 border-emerald-500' : 'border-gray-300'
                        )}>
                          {task.is_completed && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={cn(
                            'text-sm font-medium',
                            task.is_completed ? 'text-gray-400 line-through' : 'text-navy-900'
                          )}>
                            {task.task_title}
                          </p>
                          {task.task_description && (
                            <p className="text-xs text-gray-500 mt-0.5">{task.task_description}</p>
                          )}
                        </div>
                        {task.is_completed && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                      </button>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
