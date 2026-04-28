'use client';

import Link from 'next/link';

export default function DashboardContent({ curriculum, progress }: { curriculum: any[], progress: string[] }) {
  const totalTopics = curriculum.reduce((acc, p) => acc + p.topics.length, 0);
  const completedTopics = progress.length;
  const progressPercent = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  return (
    <div className="view">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Resume your training and track your operational progress.</p>
      </div>

      <div className="progress-overview">
        <div className="stat-card">
          <span className="stat-value">{completedTopics} / {totalTopics}</span>
          <span className="stat-label">Modules Completed</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{progressPercent}%</span>
          <span className="stat-label">Total Progress</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{completedTopics * 10}</span>
          <span className="stat-label">Experience Points</span>
        </div>
      </div>

      <div className="phase-grid">
        {curriculum.map(phase => {
          const phaseTopics = phase.topics.length;
          const phaseCompleted = phase.topics.filter((t: any) => progress.includes(t.id)).length;
          const phasePercent = phaseTopics > 0 ? (phaseCompleted / phaseTopics) * 100 : 0;

          return (
            <div key={phase.id} className="phase-card">
              <div className="phase-card-header">
                <div className="phase-icon">{phase.icon || '📚'}</div>
                <div className="phase-info">
                  <h3>{phase.title}</h3>
                  <p>{phase.subtitle}</p>
                </div>
                <div className="phase-progress-bar">
                  <div className="phase-progress-fill" style={{ width: `${phasePercent}%` }}></div>
                </div>
              </div>
              
              <div className="phase-topics">
                {phase.topics.map((topic: any) => {
                  const isCompleted = progress.includes(topic.id);
                  const isLocked = !phase.available;

                  if (isLocked) {
                    return (
                      <div key={topic.id} className="topic-item locked">
                        <div className="topic-status-icon">🔒</div>
                        <div className="topic-details">
                          <h4>{topic.title}</h4>
                          <span>{topic.duration}</span>
                        </div>
                        <div className="topic-xp">10 XP</div>
                      </div>
                    );
                  }

                  return (
                    <Link key={topic.id} href={`/module/${topic.id}`} className={`topic-item ${isCompleted ? 'completed' : 'unlocked'}`} style={{textDecoration: 'none'}}>
                      <div className="topic-status-icon">{isCompleted ? '✓' : ''}</div>
                      <div className="topic-details">
                        <h4>{topic.title}</h4>
                        <span>{topic.summary || topic.duration}</span>
                      </div>
                      <div className="topic-xp">10 XP</div>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
