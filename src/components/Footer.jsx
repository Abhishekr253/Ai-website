import React from 'react'

function Footer() {
  return (
    <div>
        <footer className="bg-gray-700 text-white py-6 ">
            <div className="mx-auto max-w-7xl px-6 text-center">
                <p className="text-sm">
                    &copy; {new Date().getFullYear()} BusinessAI. All rights reserved.
                </p>
            </div>
        </footer>

    </div>
  )
}

export default Footer