import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error('Missing Supabase environment variables');
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

// CORS 헤더 설정 함수
function setCorsHeaders(response: NextResponse) {
  response.headers.set('Access-Control-Allow-Origin', '*');
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  return response;
}

// OPTIONS 요청 처리 (CORS preflight)
export async function OPTIONS() {
  const response = new NextResponse(null, { status: 200 });
  return setCorsHeaders(response);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log('Received data from Framer:', JSON.stringify(body, null, 2)); // 더 자세한 로그
    
    // Framer 호환성을 위해 대소문자 구분 없이 처리
    const email = body.email || body.Email || body.EMAIL;
    const referCode = body.referCode || body.ReferCode || body.REFERCODE;
    
    console.log('Extracted email:', email);
    console.log('Email type:', typeof email);

    if (!email || typeof email !== 'string') {
      const response = NextResponse.json(
        { error: '이메일이 필요합니다.' },
        { status: 400 }
      );
      return setCorsHeaders(response);
    }

    // 이메일 형식 검증
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      const response = NextResponse.json(
        { error: '유효한 이메일 형식이 아닙니다.' },
        { status: 400 }
      );
      return setCorsHeaders(response);
    }

    // User-Agent 추출
    const userAgent = request.headers.get('user-agent') || '';

    const { data, error } = await supabase
      .from('waitlist')
      .insert({
        email: email.toLowerCase().trim(),
        refer_code: referCode || null,
        user_agent: userAgent,
      })
      .select()
      .single();

    if (error) {
      if (error.code === '23505') {
        const response = NextResponse.json(
          { error: '이미 등록된 이메일입니다.' },
          { status: 409 }
        );
        return setCorsHeaders(response);
      }
      
      console.error('Waitlist insert error:', error);
      const response = NextResponse.json(
        { error: '서버 오류가 발생했습니다.' },
        { status: 500 }
      );
      return setCorsHeaders(response);
    }

    const response = NextResponse.json(
      { 
        message: '웨이트리스트에 성공적으로 등록되었습니다!',
        data: { id: data.id, email: data.email }
      },
      { status: 201 }
    );
    return setCorsHeaders(response);

  } catch (error) {
    console.error('Waitlist API error:', error);
    const response = NextResponse.json(
      { error: '서버 오류가 발생했습니다.' },
      { status: 500 }
    );
    return setCorsHeaders(response);
  }
}
