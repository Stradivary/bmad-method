import React from "react";

export default function Footer() {
  return (
    <footer className="bg-green-700 text-white py-6 mt-12 text-center">
      <div className="mb-2">
        &copy; {new Date().getFullYear()} Peternak Muda. All rights reserved.
      </div>
      <div>
        <a
          href="https://instagram.com/peternakmuda"
          target="_blank"
          rel="noopener noreferrer"
          className="underline mx-2"
        >
          Instagram
        </a>
        <a
          href="https://facebook.com/peternakmuda"
          target="_blank"
          rel="noopener noreferrer"
          className="underline mx-2"
        >
          Facebook
        </a>
        <a
          href="mailto:info@peternakmuda.id"
          className="underline mx-2"
        >
          Email
        </a>
      </div>
    </footer>
  );
}