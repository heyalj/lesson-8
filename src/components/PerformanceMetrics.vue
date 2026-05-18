<template>
  <div class="slds-grid slds-gutters slds-wrap metric-grid">
    <!-- Card 1: Quota attainment -->
    <div class="slds-col slds-size_1-of-4 metric-col">
      <article class="slds-card metric-card">
        <div class="slds-card__body slds-card__body_inner">
          <p class="slds-text-heading_small slds-m-bottom_x-small">Quota attainment</p>
          <p class="slds-text-heading_large slds-m-bottom_x-small">{{ quotaAttainment }}%</p>
          <p class="slds-text-body_small slds-text-color_weak slds-m-bottom_small">
            of ${{ quotaTotal }} annual quota
          </p>
          <div
            class="slds-progress-bar slds-progress-bar_circular"
            role="progressbar"
            :aria-valuenow="quotaAttainment"
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <span
              class="slds-progress-bar__value"
              :style="{ width: quotaAttainment + '%', backgroundColor: '#0176d3' }"
            ></span>
          </div>
          <p class="slds-text-body_small slds-text-color_weak slds-m-top_x-small">
            Updated daily
          </p>
        </div>
      </article>
    </div>

    <!-- Card 2: Input goals -->
    <div class="slds-col slds-size_1-of-4 metric-col">
      <article class="slds-card metric-card">
        <div class="slds-card__body slds-card__body_inner">
          <p class="slds-text-heading_small slds-m-bottom_small">Input goals</p>
          <div
            v-for="goal in inputGoals"
            :key="goal.label"
            class="slds-m-bottom_x-small"
          >
            <div class="slds-grid slds-grid_align-spread slds-m-bottom_xx-small">
              <span class="slds-text-body_small">{{ goal.label }}</span>
              <span class="slds-text-body_small slds-text-color_weak">
                {{ goal.current }} / {{ goal.target }}
              </span>
            </div>
            <div
              class="slds-progress-bar slds-progress-bar_circular"
              role="progressbar"
              :aria-valuenow="goal.percent"
              aria-valuemin="0"
              aria-valuemax="100"
              style="height: 4px;"
            >
              <span
                class="slds-progress-bar__value"
                :style="{ width: goal.percent + '%', backgroundColor: '#0176d3' }"
              ></span>
            </div>
          </div>
          <button
            class="slds-button slds-button_reset slds-m-top_x-small"
            style="color: #0176d3; cursor: pointer; background: none; border: none; padding: 0; font-size: inherit;"
          >
            Edit input goals
          </button>
        </div>
      </article>
    </div>

    <!-- Card 3: Pipeline summary -->
    <div class="slds-col slds-size_1-of-4 metric-col">
      <article class="slds-card metric-card">
        <div class="slds-card__body slds-card__body_inner">
          <p class="slds-text-heading_small slds-m-bottom_x-small">Pipeline summary</p>
          <p class="slds-text-heading_large slds-m-bottom_xx-small">
            {{ pipelineOpportunities }} opportunities
          </p>
          <p class="slds-text-body_small slds-text-color_weak slds-m-bottom_x-small">
            ${{ pipelineTotal }} total pipeline
          </p>
          <p
            class="slds-text-body_small slds-m-bottom_x-small"
            style="color: #ba0517;"
          >
            {{ pipelineTrend }} from last week
          </p>
          <a href="#" class="slds-m-bottom_x-small" style="display: block; color: #0176d3;">
            View opportunities
          </a>
          <p class="slds-text-body_small slds-text-color_weak">Updated daily</p>
        </div>
      </article>
    </div>

    <!-- Card 4: Peer standing -->
    <div class="slds-col slds-size_1-of-4 metric-col">
      <article class="slds-card metric-card">
        <div class="slds-card__body slds-card__body_inner">
          <p class="slds-text-heading_small slds-m-bottom_x-small">Peer standing</p>
          <p
            class="slds-text-heading_large slds-m-bottom_xx-small"
            style="font-weight: 700; color: #0176d3;"
          >
            {{ peerStanding }}
          </p>
          <p class="slds-text-body_small slds-text-color_weak slds-m-bottom_small">
            of your peer group
          </p>
          <label class="slds-form-element__label slds-text-body_small" for="peer-compare-select">
            Comparing:
          </label>
          <div class="slds-form-element__control">
            <div class="slds-select_container">
              <select id="peer-compare-select" class="slds-select" v-model="selectedComparison">
                <option
                  v-for="option in comparisonOptions"
                  :key="option"
                  :value="option"
                >
                  {{ option }}
                </option>
              </select>
            </div>
          </div>
          <p class="slds-text-body_small slds-text-color_weak slds-m-top_x-small">
            Updated weekly
          </p>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const quotaAttainment = 85
const quotaTotal = '2.5M'

const inputGoals = [
  { label: 'Calls', current: 12, target: 20, percent: 60 },
  { label: 'Meetings', current: 8, target: 10, percent: 80 },
  { label: 'Emails', current: 45, target: 50, percent: 90 },
]

const pipelineOpportunities = 12
const pipelineTotal = '4.2M'
const pipelineTrend = '↓ 8%'

const peerStanding = 'Top 10%'

const comparisonOptions = ['Quota attainment', 'Pipeline value', 'Call volume']
const selectedComparison = ref('Quota attainment')
</script>

<style scoped>
.metric-grid {
  align-items: stretch;
}

.metric-col {
  display: flex;
  flex-direction: column;
}

.metric-card {
  flex: 1;
}
</style>
