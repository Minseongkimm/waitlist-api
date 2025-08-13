# Waitlist API Documentation

Framer에서 사용할 수 있는 웨이트리스트 API입니다.

## API 엔드포인트

**URL**: `https://your-domain.com/api/waitlist`  
**Method**: `POST`  
**Content-Type**: `application/json`

## 요청 예시

### JavaScript (Framer에서 사용)

```javascript
// Framer에서 이 코드를 사용하세요
const response = await fetch('https://your-domain.com/api/waitlist', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'user@example.com',
    referCode: 'FRIEND123' // 선택사항
  })
});

const result = await response.json();

if (response.ok) {
  console.log('성공:', result.message);
  // 성공 처리
} else {
  console.log('오류:', result.error);
  // 오류 처리
}
```

### cURL 예시

```bash
curl -X POST https://your-domain.com/api/waitlist \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "referCode": "FRIEND123"
  }'
```

## 요청 파라미터

| 파라미터 | 타입 | 필수 | 설명 |
|---------|------|------|------|
| `email` | string | ✅ | 사용자 이메일 주소 |
| `referCode` | string | ❌ | 추천 코드 (선택사항) |

## 응답 형식

### 성공 응답 (201 Created)

```json
{
  "message": "웨이트리스트에 성공적으로 등록되었습니다!",
  "data": {
    "id": "uuid-here",
    "email": "user@example.com"
  }
}
```

### 오류 응답

#### 400 Bad Request - 이메일 누락
```json
{
  "error": "이메일이 필요합니다."
}
```

#### 400 Bad Request - 잘못된 이메일 형식
```json
{
  "error": "유효한 이메일 형식이 아닙니다."
}
```

#### 409 Conflict - 중복 이메일
```json
{
  "error": "이미 등록된 이메일입니다."
}
```

#### 500 Internal Server Error
```json
{
  "error": "서버 오류가 발생했습니다."
}
```

## Framer에서 사용 방법

### 1. 폼 제출 이벤트에서 사용

```javascript
// Framer 폼 제출 이벤트 핸들러
export async function handleSubmit() {
  const email = emailInput.value;
  const referCode = referCodeInput.value || null;
  
  try {
    const response = await fetch('https://your-domain.com/api/waitlist', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, referCode })
    });
    
    const result = await response.json();
    
    if (response.ok) {
      // 성공 처리
      showSuccessMessage(result.message);
      resetForm();
    } else {
      // 오류 처리
      showErrorMessage(result.error);
    }
  } catch (error) {
    showErrorMessage('네트워크 오류가 발생했습니다.');
  }
}
```

### 2. 로딩 상태 관리

```javascript
// 로딩 상태 변수
let isLoading = false;

export async function handleSubmit() {
  if (isLoading) return;
  
  isLoading = true;
  submitButton.disabled = true;
  submitButton.text = '등록 중...';
  
  try {
    // API 호출 로직
    const response = await fetch('https://your-domain.com/api/waitlist', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email: emailInput.value })
    });
    
    const result = await response.json();
    
    if (response.ok) {
      showSuccessMessage(result.message);
    } else {
      showErrorMessage(result.error);
    }
  } catch (error) {
    showErrorMessage('오류가 발생했습니다.');
  } finally {
    isLoading = false;
    submitButton.disabled = false;
    submitButton.text = '등록하기';
  }
}
```

## 배포 시 주의사항

1. **도메인 변경**: `https://your-domain.com`을 실제 배포된 도메인으로 변경하세요.
2. **환경변수**: Supabase 환경변수가 올바르게 설정되어 있는지 확인하세요.
3. **CORS**: API는 모든 도메인에서 접근 가능하도록 설정되어 있습니다.

## 테스트

API가 정상적으로 작동하는지 테스트하려면:

1. 개발 서버 실행: `npm run dev`
2. API 엔드포인트: `http://localhost:3000/api/waitlist`
3. Postman이나 브라우저 개발자 도구로 테스트
