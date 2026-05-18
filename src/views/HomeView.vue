<template>
  <div class="day-planner slds-scope">
    <!-- Page header -->
    <div class="day-planner__header slds-p-around_medium">
      <nav aria-label="Breadcrumb">
        <ol class="slds-breadcrumb slds-list_horizontal slds-wrap">
          <li class="slds-breadcrumb__item">
            <a href="#">Sales app</a>
          </li>
          <li class="slds-breadcrumb__item">
            <span aria-current="page">Day Planner</span>
          </li>
        </ol>
      </nav>
      <h1 class="slds-text-heading_large slds-m-top_x-small">Day Planner</h1>
      <p class="slds-text-body_small slds-text-color_weak slds-m-top_xx-small">
        Good morning. Here's your day at a glance.
      </p>
    </div>

    <div class="day-planner__body slds-p-horizontal_medium slds-p-top_large slds-p-bottom_large">
      <!-- Row 1: Performance metrics -->
      <section class="slds-m-bottom_medium" aria-label="Performance metrics">
        <PerformanceMetrics />
      </section>

      <!-- Row 2: Meetings + Prioritized Accounts -->
      <section class="slds-grid slds-gutters slds-m-bottom_medium widget-row" aria-label="Meetings and prioritized accounts">
        <div class="slds-col slds-size_1-of-1 slds-medium-size_5-of-12 widget-col">
          <TodaysMeetings class="widget-fill" />
        </div>
        <div class="slds-col slds-size_1-of-1 slds-medium-size_7-of-12 widget-col">
          <PrioritizedAccounts class="widget-fill" />
        </div>
      </section>

      <!-- Row 3: Action Items -->
      <section aria-label="Action items">
        <ActionItems />
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import PerformanceMetrics from '../components/PerformanceMetrics.vue'
import TodaysMeetings from '../components/TodaysMeetings.vue'
import PrioritizedAccounts from '../components/PrioritizedAccounts.vue'
import ActionItems from '../components/ActionItems.vue'
</script>

<style scoped>
.day-planner {
  max-width: 1440px;
  margin: 0 auto;
  min-height: calc(100vh - 2.75rem);
  background-color: #f3f2f2;
}

.day-planner__header {
  background-color: #fff;
  border-bottom: 1px solid #dddbda;
}

.slds-breadcrumb__item > span {
  display: block;
  padding-left: 0.5rem;
}

.widget-row {
  align-items: stretch;
}

.widget-col {
  display: flex;
  flex-direction: column;
}

:deep(.widget-fill) {
  flex: 1;
  display: flex;
  flex-direction: column;
}

:deep(.widget-fill .slds-card) {
  flex: 1;
}
</style>
