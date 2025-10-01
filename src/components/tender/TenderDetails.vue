<template>
  <div class="tender-details">
    <div class="card">
      <div class="card-header">
        <h2>{{ tender.title }}</h2>
        <span :class="getStatusClass(tender.status)">{{ tender.status }}</span>
      </div>

      <div class="card-body">
        <div class="row mb-3">
          <div class="col-md-6">
            <p><strong>Organization:</strong> {{ tender.organization }}</p>
            <p><strong>Category:</strong> {{ tender.category }}</p>
            <p><strong>Location:</strong> {{ tender.location }}</p>
          </div>
          <div class="col-md-6">
            <p><strong>Budget:</strong> {{ formatCurrency(tender.budget) }}</p>
            <p><strong>Deadline:</strong> {{ formatDate(tender.deadline) }}</p>
            <p><strong>Published:</strong> {{ formatDate(tender.publishedDate) }}</p>
          </div>
        </div>

        <div class="mb-3">
          <h4>Description</h4>
          <p>{{ tender.description }}</p>
        </div>

        <div class="mb-3" v-if="tender.requirements && tender.requirements.length">
          <h4>Requirements</h4>
          <ul>
            <li v-for="(req, index) in tender.requirements" :key="index">{{ req }}</li>
          </ul>
        </div>

        <div class="mb-4" v-if="tender.documents && tender.documents.length">
          <h4>Tender Documents</h4>
          <p class="text-muted mb-3">Click on any document to download</p>
          <div class="documents-grid">
            <div
              v-for="doc in tender.documents"
              :key="doc.id"
              class="document-card"
              @click="downloadDocument(doc)"
            >
              <div class="doc-icon-large">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" class="bi bi-file-earmark-pdf text-danger" viewBox="0 0 16 16">
                  <path d="M14 14V4.5L9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2M9.5 3A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5.5z"/>
                  <path d="M4.603 14.087a.8.8 0 0 1-.438-.42c-.195-.388-.13-.776.08-1.102.198-.307.526-.568.897-.787a7.7 7.7 0 0 1 1.482-.645 20 20 0 0 0 1.062-2.227 7.3 7.3 0 0 1-.43-1.295c-.086-.4-.119-.796-.046-1.136.075-.354.274-.672.65-.823.192-.077.4-.12.602-.077a.7.7 0 0 1 .477.365c.088.164.12.356.127.538.007.188-.012.396-.047.614-.084.51-.27 1.134-.52 1.794a11 11 0 0 0 .98 1.686 5.8 5.8 0 0 1 1.334.05c.364.066.734.195.96.465.12.144.193.32.2.518.007.192-.047.382-.138.563a1.04 1.04 0 0 1-.354.416.86.86 0 0 1-.51.138c-.331-.014-.654-.196-.933-.417a5.7 5.7 0 0 1-.911-.95 11.7 11.7 0 0 0-1.997.406 11.3 11.3 0 0 1-1.02 1.51c-.292.35-.609.656-.927.787a.8.8 0 0 1-.58.029m1.379-1.901q-.25.115-.459.238c-.328.194-.541.383-.647.547-.094.145-.096.25-.04.361q.016.032.026.044l.035-.012c.137-.056.355-.235.635-.572a8 8 0 0 0 .45-.606m1.64-1.33a13 13 0 0 1 1.01-.193 12 12 0 0 1-.51-.858 21 21 0 0 1-.5 1.05zm2.446.45q.226.245.435.41c.24.19.407.253.498.256a.1.1 0 0 0 .07-.015.3.3 0 0 0 .094-.125.44.44 0 0 0 .059-.2.1.1 0 0 0-.026-.063c-.052-.062-.2-.152-.518-.209a4 4 0 0 0-.612-.053zM8.078 7.8a7 7 0 0 0 .2-.828q.046-.282.038-.465a.6.6 0 0 0-.032-.198.5.5 0 0 0-.145.04c-.087.035-.158.106-.196.283-.04.192-.03.469.046.822q.036.167.09.346z"/>
                </svg>
              </div>
              <div class="doc-details">
                <h6>{{ doc.name }}</h6>
                <span class="badge bg-secondary">{{ doc.size }}</span>
              </div>
              <div class="download-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" class="bi bi-download" viewBox="0 0 16 16">
                  <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5"/>
                  <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div class="mb-3" v-if="tender.contactPerson">
          <h4>Contact Information</h4>
          <p><strong>Contact Person:</strong> {{ tender.contactPerson }}</p>
          <p><strong>Email:</strong> <a :href="`mailto:${tender.contactEmail}`">{{ tender.contactEmail }}</a></p>
          <p><strong>Phone:</strong> <a :href="`tel:${tender.contactPhone}`">{{ tender.contactPhone }}</a></p>
        </div>

        <div class="mt-4 action-buttons">
          <button class="btn btn-primary" @click="$emit('apply')">
            Apply for this Tender
          </button>
          <button class="btn btn-secondary ms-2" @click="$emit('back')">
            Back to Tenders
          </button>
        </div>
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

defineEmits(['apply', 'back'])

function getStatusClass(status) {
  return getTenderStatusClass(status)
}

function downloadDocument(doc) {
  // Show download notification
  alert(`Downloading: ${doc.name}\n\nSize: ${doc.size}\n\nIn production, this will download the actual file from your server.`)

  // Log for debugging
  console.log('Download requested:', doc)

  // In production, you would call your download API:
  // window.open(doc.url, '_blank')
  // or use fetch to download and save the file
}
</script>

<style scoped>
.tender-details {
  padding: 1rem;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #f8f9fa;
  padding: 1.5rem;
}

.card-header h2 {
  margin: 0;
  font-size: 1.5rem;
  color: #2c3e50;
}

.documents-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.document-card {
  border: 2px solid #e9ecef;
  border-radius: 0.5rem;
  padding: 1.5rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
  background-color: #fff;
  position: relative;
}

.document-card:hover {
  border-color: #0d6efd;
  box-shadow: 0 4px 12px rgba(13, 110, 253, 0.2);
  transform: translateY(-5px);
}

.document-card:active {
  transform: translateY(-3px);
}

.doc-icon-large {
  margin-bottom: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
}

.doc-details h6 {
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
  color: #495057;
  font-weight: 600;
  word-break: break-word;
}

.doc-details .badge {
  font-size: 0.75rem;
}

.download-icon {
  margin-top: 1rem;
  color: #0d6efd;
  transition: transform 0.2s;
}

.document-card:hover .download-icon {
  transform: translateY(3px);
}

.action-buttons {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.action-buttons .btn {
  padding: 0.75rem 1.5rem;
  font-weight: 500;
}

@media (max-width: 768px) {
  .documents-grid {
    grid-template-columns: 1fr;
  }

  .action-buttons {
    flex-direction: column;
  }

  .action-buttons .btn {
    width: 100%;
    margin: 0 !important;
  }
}
</style>
