<template>
  <article class="slds-card">
    <div class="slds-card__header slds-grid">
      <header class="slds-media slds-media_center slds-has-flexi-truncate">
        <div class="slds-media__body">
          <h2 class="slds-card__header-title slds-text-heading_small">
            Prioritized accounts
          </h2>
          <p class="slds-text-body_small slds-text-color_weak slds-m-top_xx-small">
            AI-identified accounts requiring action this week. Last scored Monday.
          </p>
        </div>
      </header>
    </div>

    <div class="slds-card__body">
      <ul class="slds-has-dividers_top-space" style="list-style: none; margin: 0; padding: 0;">
        <li
          v-for="(account, index) in accounts"
          :key="account.name"
          class="slds-item"
          style="border-top: 1px solid #e5e5e5;"
        >
          <!-- Collapsed row / always-visible header -->
          <div
            class="slds-grid slds-grid_vertical-align-center slds-grid_align-spread"
            style="padding: 0.75rem 1rem; cursor: pointer;"
            @click="toggleExpanded(index)"
          >
            <!-- Left: name + badge + action -->
            <div style="flex: 1; min-width: 0;">
              <div class="slds-grid slds-grid_vertical-align-center slds-m-bottom_xx-small">
                <span
                  class="slds-text-heading_small slds-m-right_x-small"
                  style="font-weight: 700;"
                >
                  {{ account.name }}
                </span>
                <span
                  class="account-badge"
                  :class="badgeClass(account.classification)"
                >
                  {{ account.classification }}
                </span>
              </div>
              <div class="slds-grid slds-grid_vertical-align-center slds-m-bottom_xx-small">
                <span class="slds-text-body_small slds-m-right_x-small" style="font-weight: 600;">
                  {{ account.gmsRange }}
                </span>
                <span class="slds-text-body_small slds-text-color_weak">
                  {{ account.quotaGapPercent }}% of quota gap
                </span>
              </div>
              <p class="slds-text-body_small slds-text-color_weak">
                {{ account.recommendedAction }}
              </p>
            </div>

            <!-- Right: chevron -->
            <button
              class="slds-button slds-button_icon"
              :aria-expanded="expandedAccounts.has(index)"
              :aria-label="expandedAccounts.has(index) ? 'Collapse' : 'Expand'"
              style="margin-left: 1rem; flex-shrink: 0;"
              @click.stop="toggleExpanded(index)"
            >
              <span style="font-size: 1rem; line-height: 1; display: inline-block; transition: transform 0.2s;"
                :style="{ transform: expandedAccounts.has(index) ? 'rotate(180deg)' : 'rotate(0deg)' }">
                &#8964;
              </span>
            </button>
          </div>

          <!-- Expanded content -->
          <div
            v-if="expandedAccounts.has(index)"
            class="expanded-section"
            style="padding: 0 1rem 1rem 1rem;"
          >
            <div class="expanded-inner">
              <p class="slds-text-body_small slds-m-bottom_x-small" style="font-weight: 600;">
                Why this account was flagged
              </p>
              <p class="slds-text-body_small slds-text-color_weak slds-m-bottom_small">
                {{ account.reason }}
              </p>
              <ul style="list-style: none; margin: 0 0 0.75rem 0; padding: 0;">
                <li
                  v-for="signal in account.signals"
                  :key="signal.name"
                  class="slds-grid slds-grid_align-spread slds-m-bottom_xx-small"
                >
                  <span class="slds-text-body_small">{{ signal.name }}</span>
                  <span class="slds-text-body_small slds-text-color_weak">
                    {{ signal.lookback }}
                  </span>
                </li>
              </ul>
              <div class="slds-grid" style="gap: 0.5rem;">
                <button class="slds-button slds-button_neutral">Act</button>
                <button class="slds-button slds-button_neutral">Snooze</button>
                <button class="slds-button slds-button_neutral">Dismiss</button>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </div>

    <div class="slds-card__footer">
      <p class="slds-text-body_small slds-text-color_weak">
        Showing 5 of 5 prioritized accounts. Refreshes Monday.
      </p>
    </div>
  </article>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Signal {
  name: string
  lookback: string
}

interface Account {
  name: string
  classification: 'At Risk' | 'Untapped Potential' | 'Grow' | 'Re-Engage'
  gmsRange: string
  quotaGapPercent: number
  recommendedAction: string
  reason: string
  signals: Signal[]
}

const accounts: Account[] = [
  {
    name: 'Rivian Automotive',
    classification: 'At Risk',
    gmsRange: '$180K–$220K',
    quotaGapPercent: 12,
    recommendedAction: 'Schedule account health review',
    reason: 'Engagement declined 28% over the last quarter.',
    signals: [
      { name: 'Declining order frequency', lookback: '90 days' },
      { name: 'Reduced spend velocity', lookback: '60 days' },
      { name: 'No active opportunity', lookback: '45 days' },
    ],
  },
  {
    name: 'Lucid Motors',
    classification: 'Untapped Potential',
    gmsRange: '$95K–$130K',
    quotaGapPercent: 7,
    recommendedAction: 'Present category expansion proposal',
    reason: 'Category expansion opportunity identified in MRO and office supplies.',
    signals: [
      { name: 'Peer cohort benchmark gap', lookback: '30 days' },
      { name: 'Category whitespace detected', lookback: '60 days' },
      { name: 'High engagement score', lookback: 'Ongoing' },
    ],
  },
  {
    name: 'Scout Motors',
    classification: 'Grow',
    gmsRange: '$60K–$80K',
    quotaGapPercent: 5,
    recommendedAction: 'Introduce expanded catalog',
    reason: 'New procurement director aligned to platform strategy.',
    signals: [
      { name: 'New stakeholder detected', lookback: '14 days' },
      { name: 'Increased order volume', lookback: '30 days' },
      { name: 'Contract renewal upcoming', lookback: '90 days' },
    ],
  },
  {
    name: 'REI Co-op',
    classification: 'Re-Engage',
    gmsRange: '$45K–$65K',
    quotaGapPercent: 4,
    recommendedAction: 'Re-engage with personalized outreach',
    reason: 'No account activity in 47 days.',
    signals: [
      { name: 'Zero login activity', lookback: '47 days' },
      { name: 'Last order over 60 days ago', lookback: '60 days' },
      { name: 'Open support case unresolved', lookback: '21 days' },
    ],
  },
  {
    name: 'Fisker Inc',
    classification: 'At Risk',
    gmsRange: '$35K–$50K',
    quotaGapPercent: 3,
    recommendedAction: 'Schedule contract renewal meeting',
    reason: 'Renewal at risk: 6 weeks to contract expiration.',
    signals: [
      { name: 'Contract expiring soon', lookback: '42 days' },
      { name: 'No renewal meeting scheduled', lookback: 'Ongoing' },
      { name: 'Declining NPS score', lookback: '30 days' },
    ],
  },
]

const expandedAccounts = ref<Set<number>>(new Set())

function toggleExpanded(index: number): void {
  const next = new Set(expandedAccounts.value)
  if (next.has(index)) {
    next.delete(index)
  } else {
    next.add(index)
  }
  expandedAccounts.value = next
}

function badgeClass(classification: Account['classification']): string {
  const map: Record<Account['classification'], string> = {
    'At Risk': 'badge--at-risk',
    'Untapped Potential': 'badge--untapped',
    'Grow': 'badge--grow',
    'Re-Engage': 'badge--reengage',
  }
  return map[classification]
}
</script>

<style scoped>
.account-badge {
  display: inline-block;
  padding: 0.125rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #ffffff;
  white-space: nowrap;
}

.badge--at-risk {
  background-color: #ba0517;
}

.badge--untapped {
  background-color: #a16b0f;
}

.badge--grow {
  background-color: #2e844a;
}

.badge--reengage {
  background-color: #0176d3;
}

.expanded-section {
  /* extra bottom spacing already handled by padding on the div */
}

.expanded-inner {
  background-color: #f3f2f2;
  border-radius: 4px;
  padding: 0.75rem 1rem;
}
</style>
