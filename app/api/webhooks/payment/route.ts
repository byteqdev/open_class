import { createClient } from '@supabase/supabase-js';

export async function POST(req: Request) {
  const body = await req.json();
  const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

  // Logic ya kupokea status kutoka kwenye payment gateway
  if (body.status === 'completed') {
    // 1. Update Order status
    await supabase.from('orders')
      .update({ status: 'completed' })
      .eq('id', body.order_id);

    // 2. Auto-Enrollment (Kama ulivyoomba kwenye Bonus)
    await supabase.from('enrollments').insert({
      user_id: body.user_id,
      course_id: body.course_id,
      status: 'active'
    });

    // 3. Send Notification
    await supabase.from('notifications').insert({
      user_id: body.user_id,
      message: `Malipo yamekamilika! Umejiunga na ${body.course_name}.`,
      is_read: false
    });
  }

  return new Response('OK', { status: 200 });
}