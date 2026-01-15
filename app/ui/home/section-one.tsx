'use client';

import { useState } from 'react';
import { TOTP } from 'totp-generator';

export default function SectionOne() {
  const [auth, setAuth] = useState('');
  const [authcode, setAuthcode] = useState('');

  async function SetAuthenicator() {
    const { otp } = await TOTP.generate(auth, { digits: 6 });
    setAuthcode(otp);
    setTimeout(SetAuthenicator, 15000);
  }

  return (
  <>

  <section className="flex justify-center my-8">
    <div className="p-3 grid gap-8">
      <div className="flex justify-center">
        <div>
          <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-rose-500 bg-clip-text text-transparent w-fit">TN Authenticator</h1>
          <p className="text-xl">Authenticator app for 2FA authentication.</p>
          <p className="text-xl">Automatically generate new code after 15s.</p>
          <p className="text-xl font-bold">We do not store or collect any data.</p>
        </div>
      </div>
      <div>
      <input value={auth} onChange={e => setAuth(e.target.value)}
        className="bg-white dark:bg-black rounded-lg ring-1 p-3 m-3
        focus:outline focus:outline-purple-500 p-2 ring-purple-500
        hover:shadow-xl hover:shadow-purple-500 transition-all w-2/3
        md:min-w-lg" placeholder="Insert your code here..."
      />
      <button onClick={SetAuthenicator}
        className="rounded-lg text-white p-2 h-10 to-rose-500
        hover:brightness-125 bg-gradient-to-r from-blue-500 via-purple-500
        transition-all"
      >
        Confirm
      </button>
      </div>
      <div>
      <input className="bg-white dark:bg-black rounded-lg m-3 md:min-w-lg
        p-3 hover:shadow-xl hover:shadow-purple-500 transition-all outline
        outline-purple-500" defaultValue={authcode} disabled
        placeholder="Output..."
      />
      </div>
    </div>
  </section>

  </>
  );
}
