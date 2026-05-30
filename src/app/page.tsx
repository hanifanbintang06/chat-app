import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full h-screen flex justify-center items-center">
      <div className="w-96 rounded-xl border border-gray-600 flex flex-col py-10  items-center gap-8">
        <h1 className="text-xl font-semibold">Halo!</h1>
        <Link href={`/signin`}>Login</Link>
        <Link href={`/user/chatlist`}>Lihat Chat</Link>
      </div>
    </div>
  );
}
