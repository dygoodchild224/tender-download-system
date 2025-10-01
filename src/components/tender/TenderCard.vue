<template>
  <div class="card shadow-sm tender-card">
    <div class="card-body">
      <!-- Tender Header -->
      <div class="d-flex justify-content-between align-items-start mb-2">
        <h5 class="card-title mb-0">{{ tender.title }}</h5>
        <span :class="getTenderStatusClass(tender.status)">
          {{ tender.status.toUpperCase() }}
        </span>
      </div>

      <!-- Organization & Category -->
      <div class="mb-2">
        <small class="text-muted">{{ tender.organization }}</small>
        <span class="badge bg-info ms-2">{{ tender.category }}</span>
      </div>

      <!-- Description -->
      <p class="card-text text-secondary">{{ tender.description.substring(0, 100) }}...</p>

      <!-- Tender Info Grid -->
      <div class="tender-info mb-3">
        <div class="info-item">
          <small class="text-muted">Budget</small>
          <strong>{{ formatCurrency(tender.budget) }}</strong>
        </div>
        <div class="info-item">
          <small class="text-muted">Deadline</small>
          <strong>{{ formatDate(tender.deadline) }}</strong>
        </div>
        <div class="info-item">
          <small class="text-muted">Location</small>
          <strong>{{ tender.location }}</strong>
        </div>
      </div>

      <!-- Documents Section with Download -->
      <div v-if="tender.documents && tender.documents.length > 0" class="documents-section mb-3">
        <h6 class="mb-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-files" viewBox="0 0 16 16">
            <path d="M13 0H6a2 2 0 0 0-2 2 2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2 2 2 0 0 0 2-2V2a2 2 0 0 0-2-2m0 13V4a2 2 0 0 0-2-2H5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1M3 4a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>
          </svg>
          Documents ({{ tender.documents.length }})
        </h6>
        <div class="document-list">
          <div
            v-for="doc in tender.documents"
            :key="doc.id"
            class="document-item"
          >
            <div class="doc-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="bi bi-file-earmark-pdf text-danger" viewBox="0 0 16 16">
                <path d="M14 14V4.5L9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2M9.5 3A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5.5z"/>
                <path d="M4.603 14.087a.8.8 0 0 1-.438-.42c-.195-.388-.13-.776.08-1.102.198-.307.526-.568.897-.787a7.7 7.7 0 0 1 1.482-.645 20 20 0 0 0 1.062-2.227 7.3 7.3 0 0 1-.43-1.295c-.086-.4-.119-.796-.046-1.136.075-.354.274-.672.65-.823.192-.077.4-.12.602-.077a.7.7 0 0 1 .477.365c.088.164.12.356.127.538.007.188-.012.396-.047.614-.084.51-.27 1.134-.52 1.794a11 11 0 0 0 .98 1.686 5.8 5.8 0 0 1 1.334.05c.364.066.734.195.96.465.12.144.193.32.2.518.007.192-.047.382-.138.563a1.04 1.04 0 0 1-.354.416.86.86 0 0 1-.51.138c-.331-.014-.654-.196-.933-.417a5.7 5.7 0 0 1-.911-.95 11.7 11.7 0 0 0-1.997.406 11.3 11.3 0 0 1-1.02 1.51c-.292.35-.609.656-.927.787a.8.8 0 0 1-.58.029m1.379-1.901q-.25.115-.459.238c-.328.194-.541.383-.647.547-.094.145-.096.25-.04.361q.016.032.026.044l.035-.012c.137-.056.355-.235.635-.572a8 8 0 0 0 .45-.606m1.64-1.33a13 13 0 0 1 1.01-.193 12 12 0 0 1-.51-.858 21 21 0 0 1-.5 1.05zm2.446.45q.226.245.435.41c.24.19.407.253.498.256a.1.1 0 0 0 .07-.015.3.3 0 0 0 .094-.125.44.44 0 0 0 .059-.2.1.1 0 0 0-.026-.063c-.052-.062-.2-.152-.518-.209a4 4 0 0 0-.612-.053zM8.078 7.8a7 7 0 0 0 .2-.828q.046-.282.038-.465a.6.6 0 0 0-.032-.198.5.5 0 0 0-.145.04c-.087.035-.158.106-.196.283-.04.192-.03.469.046.822q.036.167.09.346z"/>
              </svg>
            </div>
            <div class="doc-info">
              <span class="doc-name">{{ doc.name }}</span>
              <span class="doc-size text-muted">{{ doc.size }}</span>
            </div>
            <button
              @click="handleDownload(doc)"
              class="btn btn-sm btn-outline-primary download-btn"
              title="Download document"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-download" viewBox="0 0 16 16">
                <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5"/>
                <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="d-flex gap-2">
        <router-link
          :to="`/tenders/${tender.id}`"
          class="btn btn-primary flex-grow-1"
        >
          View Details
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { formatDate, formatCurrency, getTenderStatusClass } from '@/utils/helpers'

defineProps({
  tender: {
    type: Object,
    required: true
  }
})

function handleDownload(doc) {
  // Create a simulated download
  // In production, this would call your actual download API
  alert(`Downloading: ${doc.name}\n\nIn production, this will download the actual file from the server.`)

  // Simulate download (for demo purposes)
  // In real app, you'd fetch the actual file from your backend
  console.log('Download requested for:', doc)
}
</script>

<style scoped>
.tender-card {
  height: 100%;
  transition: transform 0.2s, box-shadow 0.2s;
  border: 1px solid #e0e0e0;
}

.tender-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15) !important;
}

.card-title {
  color: #2c3e50;
  font-size: 1.1rem;
  font-weight: 600;
}

.tender-info {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
  padding: 0.75rem;
  background-color: #f8f9fa;
  border-radius: 0.375rem;
}

.info-item {
  display: flex;
  flex-direction: column;
}

.info-item small {
  font-size: 0.75rem;
  margin-bottom: 0.25rem;
}

.info-item strong {
  font-size: 0.9rem;
  color: #2c3e50;
}

.documents-section {
  border-top: 1px solid #e9ecef;
  padding-top: 0.75rem;
}

.documents-section h6 {
  font-size: 0.9rem;
  color: #495057;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.document-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: 200px;
  overflow-y: auto;
}

.document-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem;
  background-color: #f8f9fa;
  border-radius: 0.375rem;
  border: 1px solid #e9ecef;
  transition: all 0.2s;
}

.document-item:hover {
  background-color: #e9ecef;
  border-color: #0d6efd;
}

.doc-icon {
  flex-shrink: 0;
}

.doc-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.doc-name {
  font-size: 0.85rem;
  color: #495057;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.doc-size {
  font-size: 0.75rem;
}

.download-btn {
  flex-shrink: 0;
  padding: 0.25rem 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.download-btn:hover {
  background-color: #0d6efd;
  color: white;
  border-color: #0d6efd;
}

@media (max-width: 768px) {
  .tender-info {
    grid-template-columns: 1fr;
  }
}
</style>
