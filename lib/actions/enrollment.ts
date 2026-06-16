'use server';

import { createClient } from '../supabase/server'; 
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache'; // 1. Iingize hii hapa juu

export async function handleEnrollment(courseId: string) {
  const supabase = await createClient();

  // 1. Check Login
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    redirect(`/login?redirectTo=/courses/${courseId}`);
  }

  // 2. Fetch Course Data
  const { data: course, error: courseError } = await supabase
    .from('courses')
    .select('id, is_free, price')
    .eq('id', courseId)
    .single();

  if (courseError || !course) {
    throw new Error("Course haikupatikana kwenye database.");
  }

  // 3. Logic: Free vs Paid
  if (course.is_free) {
    const { error: enrollError } = await supabase
      .from('enrollments')
      .insert({
        user_id: user.id,
        course_id: course.id,
        completed: false
      });

    if (enrollError) {
      throw new Error(`Imeshindwa ku-enroll: ${enrollError.message}`);
    }

    // 2. Futa cache ya kurasa hizi ili zionyeshe data mpya mara moja
    revalidatePath('/dashboard');
    revalidatePath(`/courses/${courseId}`);
    
    redirect('/dashboard');
  } else {
    // Paid Course: Create Order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: user.id,
        course_id: course.id,
        total_amount: course.price,
        payment_status: 'pending'
      })
      .select('id')
      .single();

    if (orderError || !order) {
      throw new Error(`Imeshindwa kutengeneza agizo: ${orderError?.message}`);
    }
    
    // 3. Futa cache kwa ajili ya kurasa za malipo
    revalidatePath(`/checkout/${order.id}`);
    revalidatePath(`/courses/${courseId}`);
    
    redirect(`/checkout/${order.id}`);
  }
}