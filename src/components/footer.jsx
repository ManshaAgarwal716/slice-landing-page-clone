import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

export default function SliceFooter() {
  return (
    <footer className="relative overflow-hidden text-white bg-gradient-to-b from-[#3A36DB] to-[#2B2BCB]">
      
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-20 grid grid-cols-1 md:grid-cols-4 gap-14 relative z-10">
        
        <div>
          <h2 className="text-4xl font-semibold mb-3 tracking-tight">
            slice
          </h2>

          <p className="text-sm opacity-90">
            slice small finance bank ltd
          </p>

          <p className="mt-5 text-sm leading-6 opacity-90">
            1st & 3rd Floor, Fortune Central,<br />
            Basisthapur, Bye lane 3, Beltola<br />
            Guwahati, Assam 781028<br />
            CIN U65100AS2016PLC017505
          </p>

          <h3 className="mt-7 font-semibold">Contact us</h3>
          <p className="text-sm mt-2">08048329999</p>
          <p className="text-sm">help@slicebank.com</p>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Legal</h3>
          <ul className="space-y-2 text-sm opacity-90">
            {[
              "Privacy",
              "Terms of service",
              "Disclaimer",
              "Safety",
              "Regulatory disclosures",
              "Customer service",
              "Banking terms",
              "Credit card terms",
              "Pricing",
              "Digital lending disclosures",
              "Policy",
            ].map((item) => (
              <li key={item} className="hover:opacity-200 cursor-pointer">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* COMPANY */}
        <div>
          <h3 className="font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm opacity-90">
            {[
              "Careers",
              "Help center",
              "Contact us",
              "Report vulnerability",
              "Report fraud",
              "Press",
              "FLW 2026",
            ].map((item) => (
              <li key={item} className="hover:opacity-200 cursor-pointer">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between">
          
          <div>
            <h3 className="font-semibold mb-4">Connect with us</h3>

            <div className="flex gap-4 text-lg">
              <FaXTwitter className="cursor-pointer hover:scale-110 transition" />
              <FaLinkedinIn className="cursor-pointer hover:scale-110 transition" />
              <FaFacebookF className="cursor-pointer hover:scale-110 transition" />
              <FaInstagram className="cursor-pointer hover:scale-110 transition" />
            </div>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-3">
              <img
                src=""
                alt="qr"
                className="w-20 h-20 object-contain"
              />
            </div>
          </div>

          <div className="mt-6 text-sm opacity-90">
            <p> slice small finance bank ltd. All Rights Reserved.</p>
            <p className="mt-2">256 Bit SSL Security</p>
          </div>
        </div>
      </div>
    </footer>
  );
}