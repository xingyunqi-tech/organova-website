'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/trpc/react';
import CTA from './cta';
import HeroBanner from './hero-banner';
import styles from './index.module.scss';
import OurStory from './our-story';
import TeamSection from './team-section';
import TeamMemberDialog, { type DialogMember } from './team-section/dialog';
import Timeline from './timeline';

export default function AboutView() {
  // 当前打开弹窗的成员（带分组信息）
  const [activeMember, setActiveMember] = useState<DialogMember | null>(null);

  const { data: team } = api.team.list.useQuery();

  // 任一弹窗打开时禁用 body 滚动（底层页面保持原位，关闭后滚动位置不变）
  useEffect(() => {
    if (!activeMember) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [activeMember]);

  return (
    <div className={styles.page}>
      <HeroBanner />

      <OurStory />

      <TeamSection
        onMemberClick={setActiveMember}
        organova={team?.organova ?? []}
        tricbio={team?.tricbio ?? []}
      />

      <Timeline />

      <CTA />

      {activeMember && (
        <TeamMemberDialog
          member={activeMember}
          onClose={() => setActiveMember(null)}
        />
      )}
    </div>
  );
}
