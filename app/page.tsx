import Image from "next/image";

export default function LoginPage() {
  return (
    <div className="flex h-screen overflow-hidden">

      {/* LEFT SIDE */}
      <div className="hidden md:flex w-[50%] bg-black relative text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-90"
          style={{ backgroundImage: "url('/background.png')" }}
        />

        <div className="absolute bottom-10 sm:bottom-16 md:bottom-20 left-6 sm:left-10 md:left-16 z-10 max-w-xl">
         <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight tracking-wide">
          <span className="block text-cyan-400 text-xl sm:text-2xl md:text-3xl lg:text-4xl tracking-wide">
             Millions of video and image templates</span>
             <span className="block text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight tracking-wide">
              for all your design needs.</span> 
              </h1>

          <p className="mt-3 text-white text-sm sm:text-base">
            Find your perfect template from millions available – designed for
            social promotions, vlogs, lifestyle showcases, and more.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex flex-1 items-center justify-center bg-white">
        
        <div className="w-full max-w-md px-4 sm:px-6 md:px-8">

         {/* Logo */}
           <div className="absolute top-6 left-310 mb-6 mt-10 flex items-center justify-center gap-2">
            <img
             src="capcut-icon_svgstack_com_30601777012235.svg"
              alt="CapCut"
              width={40}
             height={30}
            />
            <span className="text-2xl sm:text-3xl font-bold text-gray-900 font-sans">CapCut</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl text-center font-bold text-gray-900 mb-2">
            Welcome to CapCut
          </h2>

          <p className="text-gray-500 text-center mb-8 text-sm sm:text-base">
            Sign up to unlock all features
          </p>

          <div className="space-y-3">

            {/* Google */}
            <button className="w-full flex items-center justify-center gap-3 sm:gap-5 py-3 sm:py-4 border border-gray-300 rounded-md hover:bg-gray-50">
              <Image src="/img/google.png" alt="Google" width={20} height={20} />
              Continue with Google
            </button>

            {/* TikTok */}
            <button className="w-full flex items-center justify-center gap-3 sm:gap-5 py-3 sm:py-4 border border-gray-300 rounded-md hover:bg-gray-50">
              <Image src="/img/tik-tok.png" alt="TikTok" width={20} height={20} />
              Continue with TikTok
            </button>

            {/* Facebook */}
            <button className="w-full flex items-center justify-center gap-3 sm:gap-5 py-3 sm:py-4 border border-gray-300 rounded-md hover:bg-gray-50">
              <Image src="/img/facebook.png" alt="Facebook" width={20} height={20} />
              Continue with Facebook
            </button>

            {/* QR */}
            <button className="w-full flex items-center justify-center gap-3 sm:gap-5 py-3 sm:py-4 border border-gray-300 rounded-md hover:bg-gray-50">
              <Image src="/img/qr-code.png" alt="QR" width={20} height={20} />
              Continue with CapCut Mobile
            </button>
          </div>

          {/* Divider */}
          <div className="relative text-center my-6">
            <span className="px-4 bg-white text-sm text-gray-400 relative z-10">OR</span>
            <div className="absolute left-0 right-0 top-1/2 border-t border-gray-300"></div>
          </div>

          {/* Email */}
          <input
            type="email"
            placeholder="Enter email"
            className="w-full p-3 border border-gray-300 rounded-md mb-4 focus:ring-2 focus:ring-cyan-500 bg-gray-200 text-sm sm:text-base"
          />

          <button className="w-full py-3 bg-cyan-400 text-white rounded-md hover:bg-cyan-500">
            Continue
          </button>

          <p className="text-xs text-gray-500 text-center mt-6">
            By clicking Continue, you accept our{" "}
            <a href="#" className="text-cyan-500">Terms</a> and{" "}
            <a href="#" className="text-cyan-500">Privacy Policy</a>
          </p>

        </div>
      </div>
    </div>
  );
}