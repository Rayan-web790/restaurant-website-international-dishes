"use client"

export default function RotatingCell3D() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Background cooking video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      >
        <source
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/c7c6ca29-b724-40a1-84de-87ba7fe28cd4/generated_videos/professional-chef-in-modern-restaurant-k-8c1007c5-20251127185556.mp4"
          type="video/mp4"
        />
      </video>
      
      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-white/30 to-white/50"></div>
    </div>
  )
}