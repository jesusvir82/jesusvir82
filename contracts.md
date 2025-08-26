# API Contracts və Backend Integration Planı

## Mock Data-dan Real Backend-ə Keçid

### 1. Database Models (MongoDB)

#### RepairService Model
```javascript
{
  _id: ObjectId,
  name: String, // "PC Təmiri", "Laptop Təmiri" 
  category: String, // "desktop", "laptop", "software"
  description: String,
  basePrice: Number,
  duration: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### ContactSubmission Model  
```javascript
{
  _id: ObjectId,
  name: String,
  phone: String,
  email: String,
  service: String,
  description: String,
  urgency: String, // "low", "normal", "high", "urgent"
  status: String, // "pending", "contacted", "completed"
  createdAt: Date,
  updatedAt: Date
}
```

#### Testimonial Model
```javascript
{
  _id: ObjectId,
  name: String,
  rating: Number, // 1-5
  comment: String,
  service: String,
  date: Date,
  approved: Boolean, // admin approval
  createdAt: Date
}
```

### 2. API Endpoints

#### Contact & Booking APIs
- `POST /api/contact` - Əlaqə formu göndərilməsi
- `GET /api/contact` - Admin üçün bütün sorğular
- `PUT /api/contact/:id` - Sorğu statusunu yenilə

#### Services APIs  
- `GET /api/services` - Bütün xidmətlər
- `POST /api/services` - Yeni xidmət əlavə et (admin)
- `PUT /api/services/:id` - Xidməti yenilə (admin)

#### Testimonials APIs
- `GET /api/testimonials` - Təsdiqlənmiş rəylər
- `POST /api/testimonials` - Yeni rəy əlavə et
- `PUT /api/testimonials/:id/approve` - Rəyi təsdiqlə (admin)

#### Pricing APIs
- `GET /api/pricing` - Qiymət cədvəli

### 3. Mock Data Integration Points

#### /app/frontend/src/mock.js - Silinəcək Hissələr:
- `contactSubmissions` array → Real API calls
- `services` array → API-dan gələcək  
- `testimonials` array → API-dan gələcək
- `pricing` array → API-dan gələcək

#### Saxlanılacaq Hissələr:
- `company` object (static info)
- `faq` array (static content)

### 4. Frontend-Backend Integration

#### Contact Form (/app/frontend/src/components/Contact.jsx)
```javascript
// Əvvəl: mockData.contactSubmissions.push(submission)
// Sonra: axios.post(`${API}/contact`, formData)
```

#### Services Page (/app/frontend/src/components/Services.jsx)  
```javascript
// Əvvəl: hardcoded services array
// Sonra: useEffect(() => { fetchServices() })
```

#### Testimonials (/app/frontend/src/components/Testimonials.jsx)
```javascript
// Əvvəl: mockData.testimonials
// Sonra: API call to GET /api/testimonials
```

### 5. Backend Implementation Order

1. **Database Models** - MongoDB schema setup
2. **Contact API** - Form submission endpoint
3. **Services API** - Xidmətlər listesi
4. **Testimonials API** - Müştəri rəyləri  
5. **Pricing API** - Qiymət məlumatları
6. **Frontend Integration** - Mock data-nı API calls ilə əvəz et

### 6. Environment Variables
```
MONGO_URL=<existing>
DB_NAME=repeon_db
PORT=8001
```

### 7. Error Handling & Validation
- Input validation (phone, email format)
- Database connection error handling  
- API response standardization
- Frontend error states (loading, error, success)

### 8. Testing Strategy
- Backend API endpoint testing
- Frontend-backend integration testing
- Form submission flow testing
- Error scenario testing

Bu plan əsasında backend development başlayacağıq və mock data-ı real API ilə əvəz edəcəyik.