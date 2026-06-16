"use client";

import { Suspense } from "react";
import { QRCodeSVG } from "qrcode.react";

function CheckoutContent() {

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
          Slot <span className="text-orange-500">Temporarily Held</span>!
        </h1>
        <p className="text-lg text-neutral-300 max-w-2xl mx-auto leading-relaxed">
          Please complete the ${process.env.NEXT_PUBLIC_DEPOSIT_AMOUNT} payment to secure your booking. Once verified, you will receive a calendar confirmation email.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Venmo Block */}
        <div className="bg-neutral-900/50 backdrop-blur-md border border-neutral-800 rounded-3xl p-8 flex flex-col items-center shadow-xl group hover:border-orange-500/50 transition-colors">
          <div className="bg-[#008CFF] text-white text-sm font-bold px-4 py-1 rounded-full mb-6">
            Venmo
          </div>
          <div className="bg-white p-4 rounded-2xl mb-6 shadow-lg transform group-hover:scale-105 transition-transform duration-300">
            <QRCodeSVG 
              value={`https://venmo.com/${process.env.NEXT_PUBLIC_VENMO_USERNAME}`} 
              size={200}
              level={"H"}
              fgColor="#008CFF"
            />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">@{process.env.NEXT_PUBLIC_VENMO_USERNAME}</h3>
          <p className="text-neutral-400 text-center text-sm mb-6">Scan the QR code to open the Venmo app and send exactly ${process.env.NEXT_PUBLIC_DEPOSIT_AMOUNT}.</p>
          <a 
            href={`https://venmo.com/${process.env.NEXT_PUBLIC_VENMO_USERNAME}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full text-center px-6 py-3 bg-[#008CFF]/10 text-[#008CFF] font-semibold rounded-xl hover:bg-[#008CFF]/20 transition-colors"
          >
            Open Venmo Link
          </a>
        </div>

        {/* Cash App Block */}
        <div className="bg-neutral-900/50 backdrop-blur-md border border-neutral-800 rounded-3xl p-8 flex flex-col items-center shadow-xl group hover:border-orange-500/50 transition-colors">
          <div className="bg-[#00D632] text-white text-sm font-bold px-4 py-1 rounded-full mb-6">
            Cash App
          </div>
          <div className="bg-white p-4 rounded-2xl mb-6 shadow-lg transform group-hover:scale-105 transition-transform duration-300">
            <QRCodeSVG 
              value={`https://cash.app/$${process.env.NEXT_PUBLIC_CASHAPP_USERNAME}/${process.env.NEXT_PUBLIC_DEPOSIT_AMOUNT}`} 
              size={200}
              level={"H"}
              fgColor="#00D632"
            />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">${process.env.NEXT_PUBLIC_CASHAPP_USERNAME}</h3>
          <p className="text-neutral-400 text-center text-sm mb-6">Scan the QR code to open Cash App and send exactly ${process.env.NEXT_PUBLIC_DEPOSIT_AMOUNT}.</p>
          <a 
            href={`https://cash.app/$${process.env.NEXT_PUBLIC_CASHAPP_USERNAME}/${process.env.NEXT_PUBLIC_DEPOSIT_AMOUNT}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full text-center px-6 py-3 bg-[#00D632]/10 text-[#00D632] font-semibold rounded-xl hover:bg-[#00D632]/20 transition-colors"
          >
            Open Cash App Link
          </a>
        </div>
      </div>

      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 text-sm text-neutral-400">
        <h4 className="text-white font-semibold mb-2">What happens next?</h4>
        <ul className="list-disc list-inside space-y-2">
          <li>Send the exact amount to either account listed above.</li>
          <li>Leave your name in the payment notes so we can match it.</li>
          <li>Once we verify the deposit manually, your calendar slot will be fully locked in.</li>
        </ul>
      </div>
    </div>
  );
}

export default function PayPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-50 font-sans selection:bg-orange-600 selection:text-white">
      <Suspense fallback={<div className="flex justify-center items-center min-h-screen">Loading secure checkout...</div>}>
        <CheckoutContent />
      </Suspense>
    </main>
  );
}
