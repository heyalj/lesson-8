<template>
  <div class="slds-card">
    <div class="slds-card__header slds-grid">
      <header class="slds-media slds-media_center slds-has-flexi-truncate">
        <div class="slds-media__body">
          <h2 class="slds-card__header-title slds-text-heading_small">
            Today's customer meetings
          </h2>
          <div class="slds-grid slds-grid_vertical-align-center slds-m-top_xx-small">
            <p class="slds-text-body_small slds-text-color_weak">
              Upcoming meetings synced from Outlook
            </p>
            <span class="slds-text-body_small slds-text-color_weak freshness-separator">&nbsp;·&nbsp;</span>
            <span class="slds-text-body_small freshness-indicator">Last synced 2 minutes ago</span>
          </div>
        </div>
      </header>
    </div>

    <div class="slds-card__body slds-card__body_inner">
      <template v-if="meetings.length > 0">
        <div
          v-for="meeting in meetings"
          :key="meeting.id"
          class="meeting-card slds-p-around_small slds-m-bottom_small"
        >
          <div class="slds-grid slds-grid_vertical-align-center slds-m-bottom_xx-small">
            <span class="slds-text-body_small slds-text-color_weak meeting-time">
              {{ meeting.time }}
            </span>
          </div>

          <h3 class="slds-text-heading_small meeting-title slds-m-bottom_xx-small">
            {{ meeting.title }}
          </h3>

          <div class="slds-m-bottom_xx-small">
            <a href="#" class="account-link slds-text-body_small">{{ meeting.account }}</a>
          </div>

          <div class="slds-grid slds-grid_vertical-align-center slds-m-bottom_x-small">
            <div class="slds-has-flexi-truncate">
              <span class="slds-text-body_small">{{ meeting.attendeeName }}</span>
              <span class="slds-text-body_small slds-text-color_weak">, {{ meeting.attendeeTitle }}</span>
            </div>
            <span
              class="slds-badge role-badge"
              :class="roleBadgeClass(meeting.role)"
            >
              {{ meeting.role }}
            </span>
          </div>

          <div class="slds-grid slds-grid_align-end">
            <a href="#" class="slds-text-body_small view-prep-link">View meeting preparation</a>
          </div>
        </div>
      </template>

      <div v-else class="slds-p-around_small slds-text-color_weak slds-text-body_small">
        No customer meetings today.
        <a href="#" class="slds-text-body_small">View your full calendar.</a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Meeting {
  id: number
  time: string
  title: string
  account: string
  attendeeName: string
  attendeeTitle: string
  role: 'Decision Maker' | 'Influencer' | 'Champion'
}

const meetings: Meeting[] = [
  {
    id: 1,
    time: '9:00 AM – 9:30 AM CT',
    title: 'Q2 business review',
    account: 'Northstar Retail Group',
    attendeeName: 'Sarah Chen',
    attendeeTitle: 'VP Procurement',
    role: 'Decision Maker',
  },
  {
    id: 2,
    time: '11:00 AM – 11:30 AM CT',
    title: 'Product demo: B2B marketplace',
    account: 'Whole Foods Market',
    attendeeName: 'James Rodriguez',
    attendeeTitle: 'Director of Operations',
    role: 'Influencer',
  },
  {
    id: 3,
    time: '2:30 PM – 3:00 PM CT',
    title: 'Renewal discussion',
    account: 'Meridian Supply Co.',
    attendeeName: 'Maria Kim',
    attendeeTitle: 'Chief Procurement Officer',
    role: 'Champion',
  },
]

function roleBadgeClass(role: Meeting['role']): string {
  switch (role) {
    case 'Decision Maker':
      return 'role-badge--decision-maker'
    case 'Influencer':
      return 'role-badge--influencer'
    case 'Champion':
      return 'role-badge--champion'
    default:
      return ''
  }
}
</script>

<style scoped>
.meeting-card {
  border: 1px solid #dddbda;
  border-radius: 4px;
  background-color: #ffffff;
}

.meeting-card:last-child {
  margin-bottom: 0;
}

.meeting-time {
  font-weight: 500;
}

.meeting-title {
  font-weight: 600;
  color: #080707;
}

.account-link {
  color: #0176d3;
  text-decoration: none;
  font-weight: 500;
}

.account-link:hover {
  text-decoration: underline;
}

.view-prep-link {
  color: #0176d3;
  text-decoration: none;
}

.view-prep-link:hover {
  text-decoration: underline;
}

.freshness-indicator {
  color: #2e844a;
  font-weight: 500;
}

.role-badge {
  display: inline-flex;
  align-items: center;
  padding: 0 0.5rem;
  height: 1.25rem;
  border-radius: 0.75rem;
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
}

.role-badge--decision-maker {
  background-color: #cdefc4;
  color: #2e6b1f;
}

.role-badge--influencer {
  background-color: #cfe9fe;
  color: #05428e;
}

.role-badge--champion {
  background-color: #fddcb5;
  color: #7d4800;
}
</style>
